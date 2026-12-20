/* Синхронизация прогресса между устройствами через секретный GitHub Gist — без сервера и без подписок.
   Токен GitHub (нужно только право gist) хранится в этом браузере и никуда, кроме api.github.com, не уходит.
   Прогресс лежит одним JSON-файлом в секретном гисте; при каждой синхронизации приложение скачивает его,
   объединяет со своим (по каждой карточке побеждает более свежее состояние) и, если есть что добавить, записывает обратно.
   Этот файл одинаковый у обоих тренажёров. */
globalThis.GistSync = function (o) {
  // o: { file, desc, key, pack() → объект для гиста, merge(obj) → были ли изменения, changed(), status(kind, time) }
  const API = 'https://api.github.com', TOK = 'gh-sync-token', PAUSE = 30000;
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* хранилище недоступно */ } } };
  let cfg = {}; try { cfg = JSON.parse(ls.get(o.key)) || {}; } catch (e) { cfg = {}; }
  const keep = () => ls.set(o.key, JSON.stringify(cfg));
  const tok = () => ls.get(TOK) || '';
  let run = null, again = false, timer = 0, last = 0, state = 'off';
  const status = (k, t) => { state = k; try { o.status(k, t); } catch (e) { /* интерфейс ещё не готов */ } };

  // Одинаковые данные → одинаковый текст, иначе устройства переписывали бы гист друг за другом без причины.
  const stable = v => Array.isArray(v) ? '[' + v.map(x => x === undefined ? 'null' : stable(x)).join(',') + ']'
    : v && typeof v === 'object' ? '{' + Object.keys(v).filter(k => v[k] !== undefined && typeof v[k] !== 'function').sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}'
    : JSON.stringify(v === undefined ? null : v);

  async function gh(path, opt, t) {
    opt = opt || {};
    const h = { Authorization: 'Bearer ' + (t || tok()), Accept: 'application/vnd.github+json' };
    if (opt.body) h['Content-Type'] = 'application/json';
    const r = await fetch(API + path, { method: opt.method || 'GET', body: opt.body, headers: h, cache: 'no-store' });
    if (!r.ok) { const e = new Error('GitHub ' + r.status); e.status = r.status; throw e; }
    return r.status === 204 ? null : r.json();
  }
  // Ищет у владельца токена гист с файлом этого тренажёра; если его нет — создаёт секретный.
  async function attach(t) {
    for (let p = 1; p <= 10; p++) {
      const list = await gh('/gists?per_page=100&page=' + p, null, t);
      const g = list.find(x => x.files && x.files[o.file]);
      if (g) return g.id;
      if (list.length < 100) break;
    }
    const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: o.desc, public: false, files: { [o.file]: { content: stable(o.pack()) } } }) }, t);
    return g.id;
  }
  async function once() {
    const t = tok();
    if (!t) { status('off'); return; }
    status('busy');
    try {
      if (!cfg.gid) { cfg.gid = await attach(t); keep(); }
      let g;
      try { g = await gh('/gists/' + cfg.gid); }
      catch (e) { if (e.status !== 404) throw e; cfg.gid = await attach(t); keep(); g = await gh('/gists/' + cfg.gid); }
      const f = g.files && g.files[o.file];
      let text = '';
      if (f) text = f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : (f.content || '');
      let remote = null; try { remote = text ? JSON.parse(text) : null; } catch (e) { remote = null; }
      if (remote && o.merge(remote)) o.changed();
      const mine = stable(o.pack());
      if (mine !== text) await gh('/gists/' + cfg.gid, { method: 'PATCH', body: JSON.stringify({ files: { [o.file]: { content: mine } } }) });
      last = Date.now(); cfg.at = last; cfg.pend = false; keep();
      status('ok', last);
    } catch (e) {
      const s = e && e.status, k = s === 401 ? 'bad' : s === 403 || s === 404 || s === 422 ? 'scope' : s === 429 ? 'limit' : 'net';
      status(k);
      // Нет сети или GitHub просит подождать — несохранённое уйдёт через пару минут (и при каждом открытии).
      if ((k === 'net' || k === 'limit') && cfg.pend && !timer) timer = setTimeout(sync, 120000);
    }
  }
  // Одна синхронизация за раз; запрос во время работы повторяет её ещё раз после окончания.
  function sync() {
    if (run) { again = true; return run; }
    clearTimeout(timer); timer = 0;
    run = once().finally(() => { run = null; if (again) { again = false; sync(); } });
    return run;
  }
  // Изменения копятся и уходят не чаще раза в 30 секунд, плюс сразу при сворачивании приложения.
  function dirty() {
    if (!tok()) return;
    if (!cfg.pend) { cfg.pend = true; keep(); }
    if (!timer && !run) timer = setTimeout(sync, Math.max(3000, PAUSE - (Date.now() - last)));
    else if (run) again = true;
  }
  async function connect(t) {
    t = String(t || '').trim().replace(/^token\s+/i, '');
    if (!/^[A-Za-z0-9_]{20,255}$/.test(t)) { const e = new Error('format'); e.status = 'format'; throw e; }
    const u = await gh('/user', null, t);
    const gid = await attach(t);
    ls.set(TOK, t); cfg = { gid, login: u.login, pend: true }; keep();
    await sync();
    return u.login;
  }
  function disconnect() { clearTimeout(timer); timer = 0; ls.set(TOK, null); cfg = {}; keep(); status('off'); }

  document.addEventListener('visibilitychange', () => {
    if (!tok()) return;
    if (document.visibilityState === 'hidden') { if (cfg.pend) sync(); }
    else if (Date.now() - last > 20000) sync();
  });
  addEventListener('online', () => { if (tok()) sync(); });

  if (tok()) sync(); else status('off');
  return { sync, dirty, connect, disconnect, on: () => !!tok(), login: () => cfg.login || '', token: tok, at: () => cfg.at || 0, state: () => state };
};
