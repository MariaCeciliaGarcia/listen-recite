'use strict';

// ---------- 小工具 ----------
const $ = (s, r = document) => r.querySelector(s);
const ICON = {
  play: '<path d="M8 4.8v14.4l11-7.2z"/>',
  pause: '<rect x="6.5" y="5" width="3.8" height="14" rx="1"/><rect x="13.7" y="5" width="3.8" height="14" rx="1"/>',
  prev: '<path d="M18 19.5 8.5 12 18 4.5z"/><path d="M5.5 5v14"/>',
  next: '<path d="M6 4.5 15.5 12 6 19.5z"/><path d="M18.5 5v14"/>',
  repeat: '<path d="M17 2.5l4 4-4 4"/><path d="M3 11.5v-1.2a3.8 3.8 0 0 1 3.8-3.8H21"/><path d="M7 21.5l-4-4 4-4"/><path d="M21 12.5v1.2a3.8 3.8 0 0 1-3.8 3.8H3"/>',
  repeat1: '<path d="M17 2.5l4 4-4 4"/><path d="M3 11.5v-1.2a3.8 3.8 0 0 1 3.8-3.8H21"/><path d="M7 21.5l-4-4 4-4"/><path d="M21 12.5v1.2a3.8 3.8 0 0 1-3.8 3.8H3"/><path d="M11 9.8l1.3-.8v6"/>',
  once: '<path d="M4 12h14"/><path d="M13 6l6 6-6 6"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.9 12.5h9.2L17.5 7M10 11v5.5M14 11v5.5"/>',
  folder: '<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  refresh: '<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1L20.5 8.5"/><path d="M20.5 3.5v5h-5"/>',
  note: '<path d="M9 18V5.5l11-2V16"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  lock: '<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  edit: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 7.5l3 3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  upload: '<path d="M12 16V5"/><path d="M7.5 9.5 12 5l4.5 4.5"/><path d="M4.5 15v3.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15"/>',
  film: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M10 9.2v5.6l4.6-2.8z"/>',
  flag: '<path d="M6 21V4.5"/><path d="M6 4.5h11.5l-2.4 4.2 2.4 4.3H6"/>',
  mic: '<rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/>',
  stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2.5"/>',
  sliders: '<path d="M4 7h9M18.5 7H20M4 17h3.5M12.5 17H20"/><circle cx="15.8" cy="7" r="2.3"/><circle cx="10" cy="17" r="2.3"/>',
  ear: '<path d="M7 9.5a5 5 0 0 1 10 0c0 3-2.5 3.8-3.3 6.2-.6 1.8-1.8 3.3-3.7 3.3a3 3 0 0 1-3-3"/><path d="M10 9.8a2 2 0 0 1 4 0c0 1.2-1 1.6-1.5 2.4"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  book: '<path d="M4.5 5.5A2 2 0 0 1 6.5 3.5H19v15H6.5a2 2 0 0 0-2 2z"/><path d="M4.5 20.5v-15"/><path d="M8.5 8h6.5M8.5 11.5h4.5"/>',
  speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  detail: '<path d="M5 5.5h14M5 10h14M5 14.5h9M5 19h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><path d="M12 17.2v.3"/>',
};
const FILLED = new Set(['play', 'pause', 'prev', 'next', 'stop']);
const icon = (name) => `<svg class="jg-icon${FILLED.has(name) ? ' fill' : ''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (sec) => { sec = Math.max(0, Math.round(sec || 0)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// 声音清单在 voices.js（桌面应用主进程共用）；window.VOICES 是它的接口
const LANG_UI = { en: '英语', ja: '日语' };        // 入口、弹窗标题用
const LANG_TEXT = { en: '英文', ja: '日文' };       // “将朗读 N 句日文”
const itemLang = (it) => (it && it.lang === 'ja' ? 'ja' : 'en');
function voiceLabel(id) {
  const v = VOICES.findVoice(id);
  if (!v) return '语音';
  const g = VOICES.GENDER[v.gender];
  if (v.engine === 'local') return `${v.region} ${g}`;
  return `${v.name}（${v.region === '日语' ? '' : v.region}${g}）· Google`;
}
const sourceLabel = (it) => (it.source === 'import' ? '导入的音频' : voiceLabel(it.voice));
const SPEEDS = [0.5, 0.6, 0.75, 0.9, 1, 1.25, 1.5];
const LOOPS = {
  all: { label: '整篇循环', icon: 'repeat' },
  one: { label: '单句循环', icon: 'repeat1' },
  none: { label: '顺序播放', icon: 'once' },
};

// ---------- 状态 ----------
const audio = $('#audio');
// 在 Mac 应用里有 window.api；在手机网页里没有，改为读取同目录的 index.json（只能收听）
const IS_APP = !!window.api;
document.body.classList.toggle('web', !IS_APP);
// 手机网页版：内容是加密的（LR1 格式，见 lib/crypto.js），输入口令后在浏览器里解密。
const WEB = {
  key: null,
  salt: null,
  async derive(pass, salt) {
    const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  },
  async decrypt(buf, key) {
    const u = new Uint8Array(buf);
    if (String.fromCharCode(u[0], u[1], u[2]) !== 'LR1') throw new Error('bad format');
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(19, 31) }, key || this.key, u.slice(31));
  },
  async fetchIndex() {
    const r = await fetch('index.enc?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return null; // 还没同步过任何内容
    return r.arrayBuffer();
  },
  // 返回 items；口令缺失或不对时抛出 'LOCKED'
  async list(pass) {
    const buf = await this.fetchIndex();
    if (!buf) return [];
    const salt = new Uint8Array(buf).slice(3, 19);
    pass = pass || localStorage.getItem('lr.pass');
    if (!pass) throw new Error('LOCKED');
    try {
      const key = await this.derive(pass, salt);
      const json = JSON.parse(new TextDecoder().decode(await this.decrypt(buf, key)));
      this.key = key;
      localStorage.setItem('lr.pass', pass);
      return json.items || [];
    } catch { localStorage.removeItem('lr.pass'); throw new Error('LOCKED'); }
  },
  blobs: new Map(),
  async audioSrc(it) {
    if (this.blobs.has(it.id)) return this.blobs.get(it.id);
    const r = await fetch(it.audioUrl);
    if (!r.ok) throw new Error('音频下载失败');
    const plain = await this.decrypt(await r.arrayBuffer());
    const url = URL.createObjectURL(new Blob([plain], { type: 'audio/mp4' }));
    this.blobs.set(it.id, url);
    return url;
  },
};
const backend = window.api || {
  list: (pass) => WEB.list(pass),
  audioSrc: (it) => WEB.audioSrc(it),
  onUpdate() {}, onPhone() {}, retry() {}, reveal() {}, remove: async () => false,
  add: async () => ({ error: '手机版只能收听' }), preview: async () => 0, settingsState: async () => ({}),
};
let items = [];
let curLang = localStorage.getItem('lr.lang') === 'ja' ? 'ja' : 'en'; // 首页当前停在哪个语言库
let cur = null;     // 正在播放的条目
let idx = 0;        // 当前高亮的句子
let lock = 0;       // 单句循环时锁定的句子
let seeking = false;
let userScrollUntil = 0;
let scrollBackTimer = null;
const MASKS = { off: '不遮挡', follow: '读到才显示', cloze: '随机挖空' };
const PAUSES = [0, 1, 1.5, 2];   // 跟读停顿：这句时长的几倍
const REPEATS = [1, 2, 3, 5];    // 每句放几遍再往下
const settings = Object.assign({ loop: 'all', rate: 1, mask: 'off', pause: 0, repeat: 1, onlyHard: false }, JSON.parse(localStorage.getItem('lr.settings') || '{}'));
if (!LOOPS[settings.loop]) settings.loop = 'all';
if (!SPEEDS.includes(settings.rate)) settings.rate = 1;
if (!MASKS[settings.mask]) settings.mask = 'off';
if (!PAUSES.includes(settings.pause)) settings.pause = 0;
if (!REPEATS.includes(settings.repeat)) settings.repeat = 1;
settings.onlyHard = settings.onlyHard === true;
const saveSettings = () => localStorage.setItem('lr.settings', JSON.stringify(settings));

// ---------- 首页 ----------
function coverStyle(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const hue = 200 + (h % 70);
  return `background:linear-gradient(150deg,hsl(${hue} 78% 72%),hsl(${(hue + 28) % 360} 70% 58%))`;
}

function dateLabel(d) {
  const t = todayStr();
  if (d === t) return '今天';
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  if (d === ys) return '昨天';
  const [Y, M, D] = d.split('-').map(Number);
  return (String(Y) === t.slice(0, 4) ? '' : Y + '年') + M + '月' + D + '日';
}

// 语言切换条：按钮只建一次，之后只更新选中状态和条数（不重建，键盘焦点不会丢）
function renderLangBar() {
  const seg = $('#langSeg');
  if (!seg.children.length) {
    seg.innerHTML = Object.entries(LANG_UI).map(([k, l]) => `<button class="jg-button" type="button" data-l="${k}" aria-pressed="false">${l}<span class="cnt"></span></button>`).join('');
  }
  for (const b of seg.children) {
    const l = b.dataset.l;
    b.setAttribute('aria-pressed', String(l === curLang));
    $('.cnt', b).textContent = items.filter((it) => itemLang(it) === l).length || '';
  }
}
function setLang(l) {
  if (l === curLang) return;
  curLang = l; localStorage.setItem('lr.lang', l);
  renderHome();
  $('#homeMain').scrollTop = 0;
}
$('#langSeg').addEventListener('click', (e) => { const b = e.target.closest('[data-l]'); if (b) setLang(b.dataset.l); });

function renderHome() {
  const main = $('#homeMain');
  renderLangBar();
  renderVocabBtn();
  renderHomeList(main, items.filter((it) => itemLang(it) === curLang));
}

// shown：当前语言库里的条目
function renderHomeList(main, shown) {
  if (!items.length && !IS_APP) {
    main.innerHTML = `<div class="empty">
      <div class="cover" style="${coverStyle('empty')}">${icon('note')}</div>
      <h2>还没有可听的材料</h2>
      <p>在 Mac 上的“听背”里添加材料并开启手机收听后，这里会自动出现。</p></div>`;
    return;
  }
  if (!shown.length && !IS_APP) {
    main.innerHTML = `<div class="empty">
      <div class="cover" style="${coverStyle('empty-' + curLang)}">${icon('note')}</div>
      <h2>${LANG_UI[curLang]}库里还没有材料</h2>
      <p>在 Mac 上的“听背”里添加${LANG_UI[curLang]}材料后，这里会自动出现。</p></div>`;
    return;
  }
  if (!shown.length) {
    main.innerHTML = `<div class="empty">
      <div class="cover" style="${coverStyle('empty-' + curLang)}">${icon('note')}</div>
      <h2>${LANG_UI[curLang]}库里还没有材料</h2>
      <p>${curLang === 'ja'
        ? '添加一段日语材料，它会变成逐句可循环的播放页，听着就能背下来。'
        : '添加一段英语材料，或导入一段演讲、发言的音频/视频，它会变成逐句可循环的播放页，听着就能背下来。'}</p>
      <button class="jg-button" id="emptyAdd" type="button">${icon('plus')}添加第一条${LANG_UI[curLang]}材料</button></div>`;
    $('#emptyAdd').onclick = () => openAdd();
    return;
  }
  const sorted = [...shown].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : b.createdAt - a.createdAt));
  const groups = new Map();
  for (const it of sorted) { if (!groups.has(it.date)) groups.set(it.date, []); groups.get(it.date).push(it); }
  main.innerHTML = '';
  for (const [date, list] of groups) {
    const g = document.createElement('div');
    g.className = 'group';
    g.innerHTML = `<h3>${esc(dateLabel(date))}</h3><div class="rows"></div>`;
    const rows = $('.rows', g);
    for (const it of list) rows.appendChild(rowEl(it));
    main.appendChild(g);
  }
}

function rowEl(it) {
  const el = document.createElement('div');
  el.className = 'row';
  el.dataset.status = it.status;
  let meta, extra = '', actions = '';
  if (it.status === 'generating') {
    const p = it.progress || { done: 0, total: it.sentences.length, text: '' };
    meta = p.text || `正在生成 ${p.done}/${p.total} 句`;
    if (it.source === 'import') actions = `<button class="jg-button secondary" data-act="cancel" type="button">取消导入</button>`;
    const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
    extra = `<div class="jg-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>`;
  } else if (it.status === 'error') {
    meta = `<span class="err">${it.source === 'import' ? '导入失败' : '生成失败'}：${esc(it.error || '未知错误')}</span>`;
    actions = `<button class="jg-button secondary" data-act="retry" type="button">${icon('refresh')}${it.source === 'import' ? '重新识别' : '重新生成'}</button>`;
  } else {
    meta = `${it.sentences.length} 句 · ${fmt(it.duration)} · ${sourceLabel(it)}`;
    const hardN = it.sentences.filter((s) => s.hard).length;
    if (hardN) meta += ` · 难句 ${hardN}`;
    if (it.wordsPending) meta += ` · ${esc(it.wordsPending)}`;
    if (it.trPending) meta += ' · 正在翻译…';
    else if (it.trError) meta += ` · <span class="err" title="${esc(it.trError)}">译文没有生成：${esc(it.trError.length > 60 ? it.trError.slice(0, 60) + '…' : it.trError)}</span>`;
    if (it.source === 'import' && it.match != null) {
      const pct = Math.round(it.match * 100);
      meta += pct >= 85 ? ` · 与原文吻合 ${pct}%` : ` · <span class="err">与原文只吻合 ${pct}%，个别句子的位置可能不准</span>`;
    }
  }
  if (it.status !== 'generating') {
    const noAudio = it.status === 'error' && it.source === 'import'; // 导入失败的条目还没有可编辑的文字和音频
    if (!noAudio) actions += `<button class="jg-button secondary icon" data-act="edit" type="button" aria-label="编辑材料" title="编辑材料">${icon('edit')}</button>`;
    if (!noAudio) actions += `<button class="jg-button secondary icon" data-act="reveal" type="button" aria-label="在访达中显示音频" title="在访达中显示音频">${icon('folder')}</button>`;
    actions += `<button class="jg-button secondary icon" data-act="del" type="button" aria-label="删除" title="删除">${icon('trash')}</button>`;
  }
  const playing = cur && cur.id === it.id && !audio.paused;
  el.innerHTML = `
    <span class="cover" style="${coverStyle(it.id)}">${icon(playing ? 'pause' : it.status === 'ready' ? 'play' : 'note')}</span>
    <div class="row-body"><p class="row-title">${esc(it.title)}</p><p class="row-meta">${meta}</p>${extra}</div>
    <div class="row-actions">${actions}</div>`;
  if (it.status === 'ready') { el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', '播放 ' + it.title); }
  el.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) { if (it.status === 'ready') openItem(it); return; }
    e.stopPropagation();
    const act = btn.dataset.act;
    if (act === 'retry') backend.retry(it.id);
    else if (act === 'cancel') { if (await backend.cancel(it.id)) { items = items.filter((x) => x.id !== it.id); renderHome(); } }
    else if (act === 'edit') openEdit(it);
    else if (act === 'reveal') backend.reveal(it.id);
    else if (act === 'del') {
      if (btn.dataset.armed) { await removeItem(it); return; }
      btn.dataset.armed = '1';
      btn.classList.add('danger');
      btn.innerHTML = '确认删除';
      btn.style.width = 'auto';
      btn.style.padding = '8px 16px';
      setTimeout(() => { if (btn.isConnected) renderHome(); }, 3000);
    }
  });
  el.addEventListener('keydown', (e) => { if ((e.key === 'Enter') && it.status === 'ready' && e.target === el) openItem(it); });
  return el;
}

async function removeItem(it) {
  if (cur && cur.id === it.id) { audio.pause(); audio.removeAttribute('src'); audio.load(); cur = null; updateMini(); }
  const ok = await backend.remove(it.id);
  if (ok) { items = items.filter((x) => x.id !== it.id); renderHome(); }
}

function upsert(item) {
  const i = items.findIndex((x) => x.id === item.id);
  if (i >= 0) items[i] = item; else items.unshift(item);
}

// ---------- 迷你播放条（回到首页后仍可控制） ----------
function updateMini() {
  const mini = $('#mini');
  const onHome = !$('#home').hidden;
  mini.hidden = !(cur && onHome);
  if (!cur) return;
  $('#miniTitle').textContent = cur.title;
  $('#miniSub').textContent = (settings.loop === 'one' ? '单句循环' : LOOPS[settings.loop].label) + ' · ' + settings.rate + 'x';
  $('#miniCover').setAttribute('style', coverStyle(cur.id));
  $('#miniCover').innerHTML = icon('note');
  $('#miniPlay').innerHTML = icon(isPlaying() ? 'pause' : 'play');
}

// ---------- 播放页 ----------
const lyrics = $('#lyrics');
const seekPos = (i) => Math.max(0, cur.sentences[i].start - 0.05);
const regionStart = (i) => (i === 0 ? seekPos(0) : cur.sentences[i].start);
function endOf(i) {
  const next = i + 1 < cur.sentences.length ? cur.sentences[i + 1].start : (cur.duration || audio.duration || 0);
  // 导入的演讲：句间可能隔着很长的停顿或掌声，单句循环只多留 0.5 秒，不把整段空白都循环进去
  return cur.source === 'import' ? Math.min(next, cur.sentences[i].end + 0.5) : next;
}
function indexAt(t) {
  const s = cur.sentences;
  for (let i = s.length - 1; i > 0; i--) if (t >= s[i].start - 0.06) return i;
  return 0;
}

// 英语条目逐词高亮：每个词包一层 <span class="w">，与 text 按空格切开的词一一对应（sentence.words 也是这个顺序）
const wordMode = () => !!cur && itemLang(cur) === 'en';
const tokensOf = (s) => String(s.text).split(/\s+/).filter(Boolean);
// 背诵遮挡（只对英语）：被遮住的词留出同样宽度的浅色条，读到这个词时才露出来（只在当前句里）；
// 点一下遮住的词可以偷看。“随机挖空”每句挖掉约四成的词（优先长一点的词），同一批每次打开都一样，“换一批”重新抽。
let maskSeed = (Date.now() & 0xffff) || 1;
const rand01 = (a, b, c) => (Math.imul(a ^ Math.imul(b + 1, 73856093) ^ Math.imul(c + 1, 19349663), 2654435761) >>> 0) / 4294967296;
function maskedSet(s, i) {
  if (!wordMode() || settings.mask === 'off') return new Set();
  const cand = tokensOf(s).map((t, k) => [k, t.replace(/[^\p{L}\p{N}]/gu, '')]).filter(([, w]) => w.length > 0);
  if (settings.mask === 'follow') return new Set(cand.map(([k]) => k));
  const want = Math.max(1, Math.round(cand.length * 0.4));
  const ranked = cand.map(([k, w]) => [k, rand01(maskSeed, i, k) + (w.length >= 4 ? 0.35 : 0)]).sort((a, b) => b[1] - a[1]);
  return new Set(ranked.slice(0, want).map(([k]) => k));
}
// 日语句子按词切开（浏览器自带的分词），每个词包一层 <span class="jw" data-o="在句子里的位置">，双击可以查词
const jaSeg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
function jaText(s) {
  if (!jaSeg || !IS_APP) return esc(s.text);
  let out = '';
  for (const g of jaSeg.segment(s.text)) {
    out += g.isWordLike ? `<span class="jw${vocabHas('ja', g.segment) ? ' vw' : ''}" data-o="${g.index}">${esc(g.segment)}</span>` : esc(g.segment);
  }
  return out;
}
function lineText(s, i) {
  if (!cur) return esc(s.text);
  if (itemLang(cur) === 'ja') return jaText(s);
  const m = maskedSet(s, i);
  return tokensOf(s).map((w, k) => `<span class="w${m.has(k) ? ' m' : ''}${vocabHas('en', w) ? ' vw' : ''}" data-k="${k}">${esc(w)}</span>`).join(' ');
}
function buildLyrics() {
  lyrics.lang = itemLang(cur);
  lyrics.innerHTML = cur.sentences.map((s, i) =>
    `<div class="line${s.hard ? ' hard' : ''}" data-i="${i}" role="button" tabindex="-1"><div class="en">${lineText(s, i)}</div>${s.translation ? `<div class="zh" lang="${s.trLang === 'ja' ? 'ja' : s.trLang === 'en' ? 'en' : 'zh-CN'}">${esc(s.translation)}</div>` : ''}`
    + `<button class="mark" type="button" tabindex="-1" aria-label="标记为难句" title="标记为难句（M）">${icon('flag')}</button></div>`).join('');
  estCache.clear();
  lit = { line: -1, word: -2, after: false };
}
function rebuildLyrics() {
  if (!cur) return;
  const keep = idx;
  buildLyrics();
  idx = -1;
  setActive(Math.max(keep, 0), true);
  if (practice && practice.phase === 'result') markPracticeLine();
  updateWords();
}

// 每句里每个词的 [开始, 结束]：有对齐结果就用；还没对齐好（或旧条目）时按字数在句子里估算
const estCache = new Map();
function wordsOf(i) {
  const s = cur.sentences[i];
  const n = tokensOf(s).length;
  if (Array.isArray(s.words) && s.words.length === n) return s.words;
  if (!estCache.has(i)) {
    const S = s.start, E = Math.max(s.end, S + 0.1);
    const w = tokensOf(s).map((t) => Math.max(1, t.replace(/[^\p{L}\p{N}]/gu, '').length) + 1);
    const sum = w.reduce((a, b) => a + b, 0) || 1;
    let acc = 0;
    estCache.set(i, w.map((x) => { const a = S + ((E - S) * acc) / sum; acc += x; return [a, S + ((E - S) * acc) / sum]; }));
  }
  return estCache.get(i);
}

// 当前句里：读过的词 said、正在读的词 now，其余是还没读到的
let lit = { line: -1, word: -2, after: false };
function updateWords() {
  if (!wordMode() || $('#player').hidden || idx < 0) return;
  const line = lyrics.children[idx];
  if (!line) return;
  const t = audio.currentTime;
  const ws = wordsOf(idx);
  let k = -1;
  for (let j = ws.length - 1; j >= 0; j--) if (t >= ws[j][0] - 0.03) { k = j; break; }
  const after = t > cur.sentences[idx].end + 0.2; // 这句已经读完（句间停顿里）：不再标“正在读”
  if (lit.line === idx && lit.word === k && lit.after === after) return;
  if (lit.line !== idx && lyrics.children[lit.line]) {
    for (const w of lyrics.children[lit.line].querySelectorAll('.w')) w.classList.remove('said', 'now', 'rv');
  }
  const all = practice && practice.phase === 'result' && practice.i === idx; // 跟读检查的结果：整句露出来对照
  const spans = line.querySelectorAll('.w');
  for (let j = 0; j < spans.length; j++) {
    spans[j].classList.toggle('said', j < k || (after && j === k));
    spans[j].classList.toggle('now', j === k && !after);
    spans[j].classList.toggle('rv', j <= k || all);
  }
  lit = { line: idx, word: k, after };
}
// 播放时每一帧刷新一次，词的切换不会慢半拍
(function frame() { if (!audio.paused) updateWords(); requestAnimationFrame(frame); })();

function setActive(i, instant) {
  if (i === idx && !instant) return;
  if (practice && practice.phase === 'result' && i !== practice.i) clearPractice();
  idx = i;
  updateMarkBtn();
  const lines = lyrics.children;
  for (let j = 0; j < lines.length; j++) {
    const d = Math.abs(j - i);
    lines[j].classList.toggle('active', j === i);
    if (d === 0) delete lines[j].dataset.d; else lines[j].dataset.d = Math.min(d, 3);
    lines[j].setAttribute('aria-current', j === i ? 'true' : 'false');
  }
  if (Date.now() > userScrollUntil) centerActive(instant);
}

function centerActive(instant) {
  const el = lyrics.children[idx];
  if (!el) return;
  const top = el.offsetTop - lyrics.clientHeight / 2 + el.offsetHeight / 2;
  lyrics.scrollTo({ top, behavior: instant ? 'instant' : 'smooth' });
}

// iOS 要求 play() 发生在点击手势里。网页版要先下载解密，所以先用一小段静音“占住”播放权限。
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
async function openItem(it) {
  const same = cur && cur.id === it.id;
  if (!same) {
    cur = it;
    if (IS_APP) audio.src = it.audioUrl;
    else { audio.src = SILENT; audio.play().catch(() => {}); }
    audio.currentTime = 0;
    idx = -1; lock = 0;
    cancelHold(); clearPractice(); playOnce = null;
    pass = { i: -1, count: 0, armed: false };
    maskSeed = (Date.now() & 0xffff) || 1;
    buildLyrics();
    registerMediaSession();
    // 只放难句：从第一句难句开始
    if (hardOnly()) { const f = firstAllowed(); audio.currentTime = seekPos(f); lock = f; idx = f; }
  }
  $('#micBtn').hidden = !(IS_APP && wordMode());
  $('#pTitle').textContent = cur.title;
  $('#pMeta').textContent = `${dateLabel(cur.date)} · ${sourceLabel(cur)}`;
  $('#home').hidden = true;
  $('#player').hidden = false;
  applySettings();
  setActive(Math.max(idx, 0), true);
  requestAnimationFrame(() => centerActive(true));
  if (!IS_APP && !same) {
    $('#pMeta').textContent = '正在解密…';
    try { audio.src = await backend.audioSrc(it); }
    catch (e) { $('#pMeta').textContent = '加载失败：' + e.message; return; }
    $('#pMeta').textContent = `${dateLabel(cur.date)} · ${sourceLabel(cur)}`;
    applySettings();
  }
  if (!same || audio.paused) audio.play().catch(() => {});
  updateMini();
  maybeShowTips();
}

function closePlayer() {
  $('#player').hidden = true;
  $('#home').hidden = false;
  closeSpeed(); closePractice(); closeDict(false); hideTip();
  if (practice && practice.phase === 'rec') clearPractice();
  renderHome();
  updateMini();
}

function applySettings() {
  audio.preservesPitch = true;
  audio.webkitPreservesPitch = true;
  audio.playbackRate = settings.rate;
  audio.loop = settings.loop === 'all' && !ctrlOn(); // 停顿/遍数/只放难句时由 tick 自己处理循环
  const l = LOOPS[settings.loop];
  $('#loopBtn').innerHTML = `${icon(l.icon)}${l.label}`;
  $('#loopBtn').title = '点击切换：整篇循环 / 单句循环 / 顺序播放（L）';
  $('#speedBtn').innerHTML = `${settings.rate}x 语速`;
  $('#speedBtn').title = '调整播放速度（变慢不变调）';
  $('#speedMenu').innerHTML = SPEEDS.map((r) =>
    `<button class="jg-button secondary" role="menuitemradio" aria-checked="${r === settings.rate}" aria-pressed="${r === settings.rate}" data-rate="${r}" type="button"><span>${r}x</span>${r === settings.rate ? icon('check') : ''}</button>`).join('');
  const on = practiceActiveCount();
  $('#practiceBtn').innerHTML = `${icon('sliders')}练习${on ? `<span class="pcount">${on}</span>` : ''}`;
  $('#practiceBtn').title = '背诵遮挡、跟读停顿、每句遍数、只放难句';
  saveSettings();
  updateMini();
  renderStatus();
}

function cycleLoop() {
  const order = ['all', 'one', 'none'];
  settings.loop = order[(order.indexOf(settings.loop) + 1) % order.length];
  if (settings.loop === 'one' && cur) lock = idx;
  applySettings();
  if (!$('#practiceMenu').hidden) renderPracticeMenu();
}

// 用户的跳转（拖进度条、点句子、上一句/下一句）：结束停顿、跟读检查，遍数从头算
function seekTo(t, play) {
  if (!cur) return;
  cancelHold(); clearPractice(); playOnce = null;
  pass = { i: -1, count: 0, armed: false };
  const dur = cur.duration || audio.duration || 0;
  t = Math.min(Math.max(0, t), Math.max(0, dur - 0.05));
  audio.currentTime = t;
  const i = indexAt(t);
  lock = i;
  setActive(i);
  updateWords();
  if (play && audio.paused) audio.play().catch(() => {});
  refreshProgress();
}
const seekSentence = (i, play) => seekTo(seekPos(i), play);

function prevSentence() {
  if (!cur) return;
  clearTimeout(clickTimer);
  const i = settings.loop === 'one' ? lock : idx;
  if (audio.currentTime - regionStart(i) > 1.2) return seekSentence(i, true);
  const j = hardOnly() ? prevAllowed(i) : i - 1;
  seekSentence(j < 0 ? i : j, true);
}
function nextSentence() {
  if (!cur) return;
  clearTimeout(clickTimer);
  const base = settings.loop === 'one' ? lock : idx;
  let i = hardOnly() ? nextAllowed(base) : base + 1;
  if (i < 0 || i >= cur.sentences.length) {
    if (settings.loop === 'none') return;
    i = firstAllowed();
  }
  seekSentence(i, true);
}
// 跟读停顿里也算“在播放”：此时按暂停就是停下来，不再接着放
const isPlaying = () => !audio.paused || !!hold;
function togglePlay() {
  if (!cur) return;
  clearTimeout(clickTimer); // 刚点过句子、跳转还没执行时按了别的按钮：以按钮为准
  if (cancelHold()) return;
  if (practice && practice.phase === 'rec') return;
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
}

// ---------- 练习：跟读停顿、每句遍数、只放难句 ----------
// 打开任何一项时，由 tick 接管句与句之间的走向：每句读完（句尾）→ 停顿给你跟读 → 再放一遍 / 下一句 / 下一句难句。
let hold = null;      // 跟读停顿：{ i, ms, next, timer }
let playOnce = null;  // 跟读检查里“听原句”：只放这一句，放完就停
let pass = { i: -1, count: 0, armed: false }; // 当前句已放完几遍；armed = 这一遍还没到句尾
const hardCount = () => (cur ? cur.sentences.filter((x) => x.hard).length : 0);
const hardOnly = () => settings.onlyHard && hardCount() > 0;
const ctrlOn = () => !!cur && (settings.pause > 0 || settings.repeat > 1 || hardOnly());
const allowed = (i) => !hardOnly() || !!cur.sentences[i].hard;
function nextAllowed(i) { for (let j = i + 1; j < cur.sentences.length; j++) if (allowed(j)) return j; return -1; }
function prevAllowed(i) { for (let j = i - 1; j >= 0; j--) if (allowed(j)) return j; return -1; }
function firstAllowed() { for (let j = 0; j < cur.sentences.length; j++) if (allowed(j)) return j; return 0; }
function practiceActiveCount() {
  return (wordMode() && settings.mask !== 'off' ? 1 : 0) + (settings.pause > 0 ? 1 : 0) + (settings.repeat > 1 ? 1 : 0) + (hardOnly() ? 1 : 0);
}

// 从句首重新放第 j 句（不算用户跳转：遍数接着数）
function replay(j) {
  audio.currentTime = seekPos(j);
  lock = j;
  if (pass.i !== j) pass = { i: j, count: 0, armed: true }; else pass.armed = true;
  setActive(j);
  audio.play().catch(() => {});
  renderStatus();
}

// 第 i 句这一遍读完了：决定接下来做什么
function endPass(i) {
  pass.count++;
  let next = null; // null = 放完了，停下
  if (settings.loop === 'one' || pass.count < settings.repeat) next = () => replay(i);
  else {
    const j = nextAllowed(i);
    if (j === i + 1) next = 'go';                       // 接着往下放，句间停顿照常
    else if (j > 0) next = () => replay(j);
    else if (settings.loop === 'all') next = () => replay(firstAllowed());
  }
  if (settings.pause > 0) {
    const s = cur.sentences[i];
    const ms = Math.max(800, (settings.pause * (s.end - s.start) * 1000) / (audio.playbackRate || 1));
    audio.pause();
    const h = { i, ms, next, timer: 0 };
    h.timer = setTimeout(() => {
      if (hold !== h) return;
      hold = null;
      if (next === 'go') audio.play().catch(() => {});
      else if (next) next();
      syncPlayState(); renderStatus();
    }, ms);
    hold = h;
    syncPlayState(); renderStatus();
    return;
  }
  if (next === 'go') { renderStatus(); return; }
  if (next) next(); else { audio.pause(); renderStatus(); }
}
function cancelHold() {
  if (!hold) return false;
  clearTimeout(hold.timer);
  hold = null;
  syncPlayState(); renderStatus();
  return true;
}

// ---------- 难句标记 ----------
function updateMarkBtn() {
  if (!cur || idx < 0 || !cur.sentences[idx]) return;
  const on = !!cur.sentences[idx].hard;
  $('#markBtn').setAttribute('aria-pressed', String(on));
  $('#markBtn').classList.toggle('on', on);
}
async function toggleMark(i) {
  if (!IS_APP || !cur || !cur.sentences[i]) return;
  const on = !cur.sentences[i].hard;
  for (const it of [cur, items.find((x) => x.id === cur.id)]) {
    if (!it || !it.sentences[i]) continue;
    if (on) it.sentences[i].hard = true; else delete it.sentences[i].hard;
  }
  if (lyrics.children[i]) lyrics.children[i].classList.toggle('hard', on);
  updateMarkBtn();
  applySettings(); // 难句数变了：是否“只放难句”、整篇循环交给谁，都要重新算
  if (!$('#practiceMenu').hidden) renderPracticeMenu();
  await backend.mark(cur.id, i, on);
}

function refreshProgress() {
  if (!cur) return;
  const dur = cur.duration || audio.duration || 0;
  const t = audio.currentTime;
  $('#tCur').textContent = fmt(t);
  $('#tTotal').textContent = fmt(dur);
  if (!seeking) {
    const p = dur ? (t / dur) * 1000 : 0;
    $('#seek').value = p;
    $('#seek').style.setProperty('--p', (p / 10) + '%');
  }
}

function tick() {
  if (!cur) return;
  const t = audio.currentTime;
  if (playOnce !== null) {
    setActive(playOnce);
    if (!audio.paused && t >= cur.sentences[playOnce].end + 0.08) { audio.pause(); playOnce = null; }
  } else if (ctrlOn()) {
    if (settings.loop === 'one' && !audio.paused && (t < regionStart(lock) - 0.3 || t > endOf(lock) + 0.3)) audio.currentTime = seekPos(lock);
    const i = settings.loop === 'one' ? lock : indexAt(audio.currentTime);
    const s = cur.sentences[i];
    if (pass.i !== i) { pass = { i, count: 0, armed: false }; renderStatus(); }
    if (audio.currentTime < s.end - 0.05) pass.armed = true;
    if (!audio.paused && !hold && pass.armed && audio.currentTime >= s.end + 0.02) { pass.armed = false; endPass(i); }
    setActive(i);
  } else if (settings.loop === 'one') {
    if (t >= endOf(lock) - 0.04 || t < regionStart(lock) - 0.3) audio.currentTime = seekPos(lock);
    setActive(lock);
  } else {
    setActive(indexAt(t));
  }
  updateWords();
  refreshProgress();
}
setInterval(tick, 40);
audio.addEventListener('timeupdate', tick);
audio.addEventListener('play', () => { if (hold) { clearTimeout(hold.timer); hold = null; renderStatus(); } syncPlayState(); }); // 从系统媒体键等别处开始播放：结束停顿
audio.addEventListener('pause', () => { syncPlayState(); });
audio.addEventListener('ended', () => {
  if (!cur) return;
  if (playOnce !== null) { playOnce = null; return; }
  if (ctrlOn()) {
    // 最后一句一直读到音频末尾（导入的音频常见）：在这里算这一遍结束
    if (!hold && pass.armed) { pass.armed = false; endPass(pass.i >= 0 ? pass.i : idx); }
    return;
  }
  if (settings.loop === 'one') { audio.currentTime = seekPos(lock); audio.play().catch(() => {}); }
  else { audio.currentTime = 0; setActive(0); refreshProgress(); syncPlayState(); }
});
audio.addEventListener('loadedmetadata', () => { applySettings(); refreshProgress(); });

function syncPlayState() {
  $('#playBtn').innerHTML = icon(isPlaying() ? 'pause' : 'play');
  $('#playBtn').setAttribute('aria-label', isPlaying() ? '暂停' : '播放');
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = isPlaying() ? 'playing' : 'paused';
  updateMini();
  if (!$('#home').hidden) renderHome();
}

// 系统媒体键 / 控制中心
function registerMediaSession() {
  if (!('mediaSession' in navigator) || !cur) return;
  navigator.mediaSession.metadata = new MediaMetadata({ title: cur.title, artist: '听背', album: cur.date, artwork: IS_APP ? [] : [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
  const set = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch { /* 该动作不被支持 */ } };
  set('play', () => audio.play());
  set('pause', () => audio.pause());
  set('previoustrack', prevSentence);
  set('nexttrack', nextSentence);
  set('seekto', (d) => { if (d && d.seekTime != null) seekTo(d.seekTime, false); });
}

// ---------- 速度菜单 ----------
function openSpeed() { closePractice(); $('#speedMenu').hidden = false; $('#speedBtn').setAttribute('aria-expanded', 'true'); }
function closeSpeed() { $('#speedMenu').hidden = true; $('#speedBtn').setAttribute('aria-expanded', 'false'); }

// ---------- 练习设置菜单 ----------
function renderPracticeMenu() {
  const en = wordMode();
  const seg = (key, opts, label) => `<div class="jg-segment" role="group" aria-label="${label}">${opts.map(([v, l]) =>
    `<button class="jg-button" type="button" data-set="${key}" data-v="${v}" aria-pressed="${String(settings[key]) === String(v)}">${l}</button>`).join('')}</div>`;
  const n = hardCount();
  $('#practiceMenu').innerHTML = `
    <div class="pm-row"><div class="pm-head"><span class="jg-label">背诵遮挡</span>${en && settings.mask === 'cloze' ? '<button class="jg-button secondary pm-mini" type="button" data-act="reshuffle">换一批</button>' : ''}</div>
      ${en ? seg('mask', Object.entries(MASKS), '背诵遮挡') : '<p class="jg-muted pm-note">日语暂不支持遮挡。</p>'}
      ${en ? '<p class="jg-muted pm-note">遮住的词读到时才露出来；点一下遮住的词可以偷看。</p>' : ''}</div>
    <div class="pm-row"><span class="jg-label">跟读停顿</span>${seg('pause', PAUSES.map((x) => [x, x ? x + ' 倍' : '不停']), '跟读停顿')}
      <p class="jg-muted pm-note">每句读完停一会儿，留给你跟着说；停多久按这句时长的几倍算。</p></div>
    <div class="pm-row"><span class="jg-label">每句遍数</span>${seg('repeat', REPEATS.map((x) => [x, x + ' 遍']), '每句遍数')}
      <p class="jg-muted pm-note">${settings.loop === 'one' ? '现在是单句循环：会一直重复当前句。' : '每句放够遍数再往下。'}</p></div>
    <div class="pm-row"><span class="jg-label">只放难句</span>${seg('onlyHard', [['false', '关'], ['true', '开']], '只放难句')}
      <p class="jg-muted pm-note">${n ? `这一条已标记 ${n} 句难句。` : '这一条还没有难句：点句子右边的小旗子，或按 M 标记。'}</p></div>`;
}
function openPractice() { closeSpeed(); renderPracticeMenu(); $('#practiceMenu').hidden = false; $('#practiceBtn').setAttribute('aria-expanded', 'true'); }
function closePractice() { $('#practiceMenu').hidden = true; $('#practiceBtn').setAttribute('aria-expanded', 'false'); }
$('#practiceBtn').onclick = () => ($('#practiceMenu').hidden ? openPractice() : closePractice());
$('#practiceMenu').addEventListener('click', (e) => {
  const b = e.target.closest('[data-set], [data-act]');
  if (!b) return;
  if (b.dataset.act === 'reshuffle') { maskSeed = (maskSeed * 7 + 13) & 0xffff || 1; rebuildLyrics(); return; }
  const key = b.dataset.set, v = b.dataset.v;
  const before = { mask: settings.mask, hard: hardOnly() };
  settings[key] = key === 'mask' ? v : key === 'onlyHard' ? v === 'true' : Number(v);
  if (key === 'mask' && v !== before.mask) rebuildLyrics();
  applySettings();
  renderPracticeMenu();
  // 刚打开“只放难句”而当前句不是难句：跳到下一句难句
  if (cur && hardOnly() && !before.hard && !allowed(idx)) {
    const j = nextAllowed(idx);
    seekSentence(j >= 0 ? j : firstAllowed(), isPlaying());
  }
});

// ---------- 状态条（歌词和控制条之间）：跟读停顿倒计时、第几遍、跟读检查 ----------
function renderStatus() {
  const box = $('#pStatus');
  if (!cur) { box.hidden = true; return; }
  let html = '';
  if (practice) html = practiceStatusHtml();
  else if (hold) {
    html = `<span class="ps-main">${icon('mic')}轮到你说</span><span class="ps-bar"><i style="animation-duration:${Math.round(hold.ms)}ms"></i></span>`;
  } else if (ctrlOn()) {
    const bits = [];
    if (settings.repeat > 1 && settings.loop !== 'one') bits.push(`第 ${Math.min(pass.count + 1, settings.repeat)}/${settings.repeat} 遍`);
    if (hardOnly()) bits.push(`只放难句（${hardCount()} 句）`);
    if (settings.pause > 0) bits.push(`跟读停顿 ${settings.pause} 倍`);
    html = `<span class="ps-info">${bits.map(esc).join(' · ')}</span>`;
  }
  box.hidden = !html;
  if (box.innerHTML !== html) box.innerHTML = html;
  box.classList.toggle('alert', !!hold || !!practice);
}

// ---------- 跟读检查（录音 → 本机识别 → 和原文对照） ----------
let practice = null; // { i, phase: 'wait' | 'rec' | 'check' | 'result' | 'error', ... }
let mineAudio = null;
function practiceStatusHtml() {
  const p = practice;
  if (p.phase === 'wait') return `<span class="ps-main">${icon('mic')}正在打开麦克风…</span>`;
  if (p.phase === 'rec') {
    return `<span class="ps-main rec">${icon('mic')}正在录音：说完停一下会自动结束</span><span class="ps-level"><i></i></span>
      <button class="jg-button secondary pill ps-btn" type="button" data-ps="stop">${icon('stop')}说完了</button>`;
  }
  if (p.phase === 'check') return `<span class="ps-main">${icon('refresh')}正在检查…</span>`;
  const again = `<button class="jg-button secondary pill ps-btn" type="button" data-ps="again">${icon('mic')}再说一遍</button>`;
  const done = `<button class="jg-button secondary pill ps-btn" type="button" data-ps="done">完成</button>`;
  if (p.phase === 'error') return `<span class="ps-main err">${esc(p.msg)}</span>${again}${done}`;
  const r = p.result;
  const all = r.said === r.total;
  return `<span class="ps-main ${all ? 'good' : ''}">${icon(all ? 'check' : 'mic')}说对 ${r.said}/${r.total} 个词</span>
    <span class="ps-heard" title="${esc(r.heard)}">听到：${esc(r.heard)}</span>
    <span class="ps-acts"><button class="jg-button secondary pill ps-btn" type="button" data-ps="orig">${icon('ear')}听原句</button>
    <button class="jg-button secondary pill ps-btn" type="button" data-ps="mine">${icon('user')}听我的</button>${again}${done}</span>`;
}
function setMicBtn() {
  const rec = practice && practice.phase === 'rec';
  $('#micBtn').innerHTML = icon(rec ? 'stop' : 'mic');
  $('#micBtn').setAttribute('aria-pressed', String(!!rec));
  $('#micBtn').classList.toggle('rec', !!rec);
}
function markPracticeLine() {
  const p = practice;
  const line = lyrics.children[p.i];
  if (!line || !p.result) return;
  line.querySelectorAll('.w').forEach((w, k) => {
    w.classList.toggle('ok', p.result.ok[k] === true);
    w.classList.toggle('bad', p.result.ok[k] === false);
  });
  lit.word = -2; // 让逐词高亮重新刷一遍（整句露出来）
  updateWords();
}
function clearPractice() {
  const p = practice;
  if (!p) return;
  practice = null;
  if (p.proc) p.proc.onaudioprocess = null;
  try { if (p.src) p.src.disconnect(); if (p.proc) p.proc.disconnect(); } catch { /* 已断开 */ }
  if (p.stream) p.stream.getTracks().forEach((t) => t.stop());
  if (p.ctx && p.ctx.state !== 'closed') p.ctx.close().catch(() => {});
  if (mineAudio) { mineAudio.pause(); mineAudio = null; }
  if (p.url) URL.revokeObjectURL(p.url);
  const line = lyrics.children[p.i];
  if (line) line.querySelectorAll('.w').forEach((w) => w.classList.remove('ok', 'bad'));
  lit.word = -2;
  setMicBtn(); renderStatus();
}
// 录音（任意采样率的若干段 Float32）→ 16kHz 单声道 16 位 wav
function toWav16k(chunks, rate) {
  let n = 0;
  for (const c of chunks) n += c.length;
  const all = new Float32Array(n);
  let o = 0;
  for (const c of chunks) { all.set(c, o); o += c.length; }
  const ratio = rate / 16000;
  const m = Math.floor(n / ratio);
  const pcm = new Int16Array(m);
  for (let i = 0; i < m; i++) {
    // 每个输出点取对应区间的平均值（简单的低通，避免混叠）
    const a = Math.floor(i * ratio), b = Math.min(n, Math.max(a + 1, Math.floor((i + 1) * ratio)));
    let sum = 0;
    for (let k = a; k < b; k++) sum += all[k];
    const v = Math.max(-1, Math.min(1, sum / (b - a)));
    pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  const buf = new ArrayBuffer(44 + m * 2);
  const dv = new DataView(buf);
  const str = (off, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(off + i, t.charCodeAt(i)); };
  str(0, 'RIFF'); dv.setUint32(4, 36 + m * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 16000, true);
  dv.setUint32(28, 32000, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); str(36, 'data'); dv.setUint32(40, m * 2, true);
  new Int16Array(buf, 44).set(pcm);
  return buf;
}
async function startPractice() {
  if (!IS_APP || !cur || !wordMode()) return;
  clearTimeout(clickTimer);
  if (practice && practice.phase === 'rec') return stopRecording();
  if (practice && (practice.phase === 'wait' || practice.phase === 'check')) return;
  cancelHold(); playOnce = null; audio.pause(); closePractice(); closeSpeed();
  const i = settings.loop === 'one' ? lock : Math.max(0, idx);
  clearPractice();
  const p = { i, phase: 'wait' };
  practice = p; renderStatus();
  const fail = (msg) => { if (practice !== p) return; p.phase = 'error'; p.msg = msg; setMicBtn(); renderStatus(); };
  if (!(await backend.micAccess())) return fail('没有麦克风权限：请到“系统设置 → 隐私与安全性 → 麦克风”里打开“听背”，再点一次。');
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { return fail('打不开麦克风：' + (e && e.message || e)); }
  if (practice !== p) { stream.getTracks().forEach((t) => t.stop()); return; }
  const s = cur.sentences[i];
  Object.assign(p, {
    phase: 'rec', stream, ctx: new AudioContext(), chunks: [], t0: performance.now(), voiced: false, quietFrom: 0,
    maxSec: Math.max(8, ((s.end - s.start) * 3) / (audio.playbackRate || 1) + 3),
  });
  p.src = p.ctx.createMediaStreamSource(stream);
  p.proc = p.ctx.createScriptProcessor(4096, 1, 1);
  p.proc.onaudioprocess = (e) => {
    if (practice !== p || p.phase !== 'rec') return;
    const d = e.inputBuffer.getChannelData(0);
    p.chunks.push(new Float32Array(d));
    let sum = 0;
    for (let k = 0; k < d.length; k += 2) sum += d[k] * d[k];
    const rms = Math.sqrt(sum / (d.length / 2));
    const now = performance.now(), el = (now - p.t0) / 1000;
    const bar = $('#pStatus .ps-level i');
    if (bar) bar.style.width = Math.min(100, Math.round(rms * 600)) + '%';
    // 说过话之后安静 1.4 秒就自动结束；一直没开口 8 秒也结束
    if (rms > 0.02) { p.voiced = true; p.quietFrom = 0; } else if (p.voiced && !p.quietFrom) p.quietFrom = now;
    if ((p.voiced && p.quietFrom && now - p.quietFrom > 1400) || el > p.maxSec || (!p.voiced && el > 8)) stopRecording();
  };
  p.src.connect(p.proc);
  p.proc.connect(p.ctx.destination); // ScriptProcessor 要接到输出才会工作（输出是静音）
  setMicBtn(); renderStatus();
  setActive(i, true);
}
async function stopRecording() {
  const p = practice;
  if (!p || p.phase !== 'rec') return;
  p.phase = 'check';
  p.proc.onaudioprocess = null;
  try { p.src.disconnect(); p.proc.disconnect(); } catch { /* 已断开 */ }
  p.stream.getTracks().forEach((t) => t.stop());
  const rate = p.ctx.sampleRate;
  p.ctx.close().catch(() => {});
  setMicBtn(); renderStatus();
  if (!p.voiced) { p.phase = 'error'; p.msg = '没有听到你的声音，请检查麦克风后再试。'; renderStatus(); return; }
  const wav = toWav16k(p.chunks, rate);
  p.chunks = null;
  p.url = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
  const r = await backend.checkSpeech(new Uint8Array(wav), cur.sentences[p.i].text);
  if (practice !== p) return;
  if (r.error) { p.phase = 'error'; p.msg = r.error; }
  else { p.phase = 'result'; p.result = r; markPracticeLine(); }
  renderStatus();
}
$('#pStatus').addEventListener('click', (e) => {
  const b = e.target.closest('[data-ps]');
  if (!b || !practice) return;
  const a = b.dataset.ps, p = practice;
  if (a === 'stop') stopRecording();
  else if (a === 'done') clearPractice();
  else if (a === 'again') startPractice();
  else if (a === 'orig') {
    if (mineAudio) mineAudio.pause();
    playOnce = p.i; audio.currentTime = seekPos(p.i); audio.play().catch(() => {});
  } else if (a === 'mine' && p.url) {
    audio.pause(); playOnce = null;
    if (mineAudio) mineAudio.pause();
    mineAudio = new Audio(p.url); mineAudio.play().catch(() => {});
  }
});

// ---------- 添加弹窗 ----------
const dlg = $('#addDialog');
let dlgLang = 'en';     // 弹窗里这条材料的语言：添加时跟随首页当前语言库，编辑时是条目自己的语言
let voiceSel = '';      // 弹窗里选中的声音 id
let voiceOrig = '';     // 编辑时原来的声音
let hasGoogleKey = false;
let previewTimer = null;
let addMode = 'text';   // 'text' 自己输入文字 | 'import' 导入音频/视频
let picked = null;      // 导入模式下选好的文件 { path, name }
let editing = null;     // 正在编辑的条目 id；null 表示添加
let editingOrig = 0;    // 编辑导入条目时，原来的句数
const SOURCES = { text: '输入文字', import: '导入音频或视频' };
const CJK_RE = /[\u3000-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/;
const NBSP_HINT = '&nbsp;';

// ---------- 声音下拉 ----------
// “选过的声音排在最上面”：记录每个语言最近用过的声音（最近的在最前）；
// 加入这个功能之前生成的条目用到的声音也算选过。
const recentKey = (lang) => 'lr.recent.' + lang;
function recentVoices(lang) {
  let stored = [];
  try { stored = JSON.parse(localStorage.getItem(recentKey(lang)) || '[]'); } catch { stored = []; }
  const ids = VOICES.voicesFor(lang).map((v) => v.id);
  const out = stored.filter((id, i) => ids.includes(id) && stored.indexOf(id) === i);
  const old = items.filter((it) => itemLang(it) === lang && it.source !== 'import' && it.voice)
    .sort((a, b) => b.createdAt - a.createdAt).map((it) => it.voice);
  for (const id of old) if (ids.includes(id) && !out.includes(id)) out.push(id);
  return out;
}
function noteVoiceUsed(lang, id) {
  let stored = [];
  try { stored = JSON.parse(localStorage.getItem(recentKey(lang)) || '[]'); } catch { stored = []; }
  localStorage.setItem(recentKey(lang), JSON.stringify([id, ...stored.filter((x) => x !== id)].slice(0, 40)));
}
// 添加新材料时默认用最近用过的声音；没有云端密钥时英语默认选本地，不让一上来就报错
function pickDefaultVoice(lang) {
  const ok = (id) => hasGoogleKey || VOICES.engineOf(id) === 'local';
  return recentVoices(lang).find(ok) || VOICES.defaultVoice(lang, hasGoogleKey);
}

function voiceParts(v) {
  const g = VOICES.GENDER[v.gender];
  if (v.engine === 'local') return { main: `${v.region}${g}`, sub: '本地离线，免费' };
  return { main: v.name, sub: dlgLang === 'ja' ? `${g} · 云端` : `${v.region} · ${g} · 云端` };
}
function renderVoice() {
  const v = VOICES.findVoice(voiceSel);
  if (v) { const p = voiceParts(v); $('#fVoiceText').innerHTML = `<b>${esc(p.main)}</b><span class="voice-sub">${esc(p.sub)}</span>`; }
  if (VOICES.engineOf(voiceSel) === 'google' && !hasGoogleKey) $('#fHint').textContent = '还没有设置 Google 密钥，请先到右上角“设置”里填写。';
}
function voiceOptHtml(v) {
  const p = voiceParts(v);
  const sel = v.id === voiceSel;
  return `<button class="voice-opt" type="button" role="option" tabindex="-1" data-id="${esc(v.id)}" aria-selected="${sel}"><span class="vo-main">${esc(p.main)}</span><span class="vo-sub">${esc(p.sub)}</span>${sel ? icon('check') : '<span class="vo-gap"></span>'}</button>`;
}
function renderVoiceList() {
  const all = VOICES.voicesFor(dlgLang);
  const recent = recentVoices(dlgLang).map((id) => all.find((v) => v.id === id)).filter(Boolean);
  const rest = all.filter((v) => !recent.includes(v));
  let html = '';
  if (recent.length) html += `<div class="voice-sec" role="presentation">最近使用</div>${recent.map(voiceOptHtml).join('')}`;
  if (rest.length) html += `<div class="voice-sec" role="presentation">${recent.length ? '其他声音' : '全部声音'}</div>${rest.map(voiceOptHtml).join('')}`;
  $('#fVoiceList').innerHTML = html;
}
function openVoiceList() {
  renderVoiceList();
  $('#fVoiceList').hidden = false;
  $('#fVoiceBtn').setAttribute('aria-expanded', 'true');
  const sel = $('#fVoiceList .voice-opt[aria-selected="true"]') || $('#fVoiceList .voice-opt');
  if (sel) { $('#fVoiceList').scrollTop = 0; sel.focus({ preventScroll: true }); sel.scrollIntoView({ block: 'nearest' }); }
}
function closeVoiceList(focusBtn) {
  if ($('#fVoiceList').hidden) return false;
  $('#fVoiceList').hidden = true;
  $('#fVoiceBtn').setAttribute('aria-expanded', 'false');
  if (focusBtn) $('#fVoiceBtn').focus();
  return true;
}
function chooseVoice(id) {
  voiceSel = id;
  $('#fHint').innerHTML = NBSP_HINT;
  renderVoice();
  closeVoiceList(true);
  $('#fText').dispatchEvent(new Event('input')); // 刷新“将朗读 N 句”提示
}
$('#fVoiceBtn').addEventListener('click', () => ($('#fVoiceList').hidden ? openVoiceList() : closeVoiceList(true)));
$('#fVoiceBtn').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if ($('#fVoiceList').hidden) openVoiceList(); }
});
$('#fVoiceList').addEventListener('click', (e) => { const o = e.target.closest('.voice-opt'); if (o) chooseVoice(o.dataset.id); });
$('#fVoiceList').addEventListener('keydown', (e) => {
  const opts = [...$('#fVoiceList').querySelectorAll('.voice-opt')];
  const i = opts.indexOf(document.activeElement);
  const go = (j) => { e.preventDefault(); const o = opts[Math.max(0, Math.min(opts.length - 1, j))]; if (o) { o.focus({ preventScroll: true }); o.scrollIntoView({ block: 'nearest' }); } };
  if (e.key === 'ArrowDown') go(i + 1);
  else if (e.key === 'ArrowUp') go(i - 1);
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(opts.length - 1);
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeVoiceList(true); }
  else if (e.key === 'Tab') closeVoiceList(false);
});
// 点列表外面收起
dlg.addEventListener('click', (e) => { if (!e.target.closest('.voice-pick')) closeVoiceList(false); });
// 弹窗里按 Esc：列表开着时只收起列表，不关弹窗
dlg.addEventListener('cancel', (e) => { if (!$('#fVoiceList').hidden) { e.preventDefault(); closeVoiceList(true); } });
dlg.addEventListener('close', () => closeVoiceList(false));

// 导入的条目按“一行一句”编辑，不重新切句；这里只数行数
function countEditLines(text) {
  return text.split('\n').filter((l) => { const m = l.match(CJK_RE); return /[A-Za-z]/.test(m ? l.slice(0, m.index) : l); }).length;
}

function renderDrop() {
  const box = $('#fDrop');
  box.classList.toggle('has-file', !!picked);
  $('#fDropIcon').innerHTML = icon(picked ? 'film' : 'upload');
  $('#fDropMain').textContent = picked ? picked.name : '把文件拖到这里，或点击选择';
  $('#fDropSub').textContent = picked ? '点击或拖入新文件可以更换' : '支持 mp3、m4a、wav、mp4、mov、mkv、webm、flv 等常见格式（视频只取声音）';
}

// 按当前模式显示/隐藏各块，并设置按钮文字
function applyMode() {
  const imp = addMode === 'import';
  $('#fSource').innerHTML = Object.entries(SOURCES).map(([k, l]) => `<button class="jg-button" type="button" data-s="${k}" aria-pressed="${k === addMode}">${l}</button>`).join('');
  $('#fSourceWrap').hidden = !!editing || dlgLang === 'ja'; // 日语暂不支持导入音频/视频
  $('#fVoiceWrap').hidden = imp;
  $('#fText').lang = dlgLang;
  $('#fImportWrap').hidden = !(imp && !editing);
  $('#fTextWrap').hidden = false;
  const importNew = imp && !editing;
  $('#fText').classList.toggle('small', importNew);
  $('#fText').placeholder = importNew
    ? '有这段音频的文字稿就粘贴在这里（可以不填）。填了的话，歌词直接用你的原文，识别只用来对时间，文字不会出错。中文行会当作译文。'
    : dlgLang === 'ja' ? '日本語の文章をここに貼り付けてください。' : 'Paste your English text here.';
  $('#fTextLabel').textContent = importNew
    ? '原文（可选）'
    : imp
      ? '文字（每行一句；可以改字，也可以在句子下面加一行中文当译文）'
      : dlgLang === 'ja'
        ? '材料（直接粘贴；按“。！？”切句，每一行都会朗读）'
        : '材料（直接粘贴；中文行会当作译文显示，不会朗读）';
  const trTip = dlgLang === 'ja'
    ? '自动译文不在这里显示，日语材料暂时不能手动改译文。'
    : '自动译文不在这里显示；想改哪句的意思，就在那句下面写一行译文，会替换自动译文。';
  $('#fEditNote').textContent = (imp
    ? '导入的音频不会重新识别：改文字和译文不影响播放位置。每句的位置是固定的，所以只能改字，不能增删句子。'
    : '只改主题或日期不会重新生成音频；改了材料或声音，会重新生成整条音频。') + trTip;
  $('#submitBtn').textContent = editing ? '保存修改' : imp ? '导入并切句' : '生成音频';
  $('#fTitle').placeholder = imp && picked ? picked.name.replace(/\.[^.]{1,5}$/, '') : dlgLang === 'ja' ? '例如：自己紹介' : '例如：面试自我介绍';
  renderDrop();
}

function importHint() {
  if (!picked) return NBSP_HINT;
  return $('#fText').value.trim() ? '' : '识别在这台 Mac 上完成，不联网，不会上传。首次使用会下载约 80MB 的识别模型。';
}

function refreshSubmit() {
  if (addMode === 'import' && !editing) $('#submitBtn').disabled = !picked;
  else $('#submitBtn').disabled = !$('#fText').value.trim();
}

async function openAdd(file) {
  editing = null; editingOrig = 0;
  dlgLang = curLang;
  if (dlgLang === 'ja') file = null; // 日语暂不支持导入音频/视频
  addMode = file && file.path ? 'import' : 'text';
  picked = file && file.path ? file : null;
  $('#addTitle').textContent = `添加${LANG_UI[dlgLang]}材料`;
  $('#fEditNote').hidden = true;
  hasGoogleKey = (await backend.settingsState()).hasGoogleKey;
  voiceSel = pickDefaultVoice(dlgLang); voiceOrig = '';
  $('#fTitle').value = '';
  $('#fDate').value = todayStr();
  $('#fText').value = '';
  $('#fHint').innerHTML = NBSP_HINT;
  renderVoice();
  applyMode();
  refreshSubmit();
  if (!dlg.open) dlg.showModal();
  if (addMode === 'text') $('#fText').focus();
}

// 把条目还原成可编辑的原文：有保存的原文就用原文，旧条目则由句子和译文拼回
function rawOf(it) {
  if (it.raw) return it.raw;
  return it.sentences.map((s) => s.text + (s.translation ? '\n' + s.translation : '')).join('\n');
}

async function openEdit(it) {
  hasGoogleKey = (await backend.settingsState()).hasGoogleKey;
  editing = it.id;
  dlgLang = itemLang(it);
  addMode = it.source === 'import' ? 'import' : 'text';
  picked = null;
  editingOrig = it.sentences.length;
  voiceSel = voiceOrig = VOICES.findVoice(it.voice) ? it.voice : VOICES.defaultVoice(dlgLang, hasGoogleKey);
  $('#addTitle').textContent = `编辑${LANG_UI[dlgLang]}材料`;
  $('#fEditNote').hidden = false;
  $('#fTitle').value = it.title;
  $('#fDate').value = it.date;
  $('#fText').value = rawOf(it);
  $('#fHint').innerHTML = NBSP_HINT;
  renderVoice();
  applyMode();
  $('#submitBtn').disabled = false;
  dlg.showModal();
  $('#fText').focus();
  if (addMode === 'import') { updateEditHint(); return; }
  const n = await backend.preview($('#fText').value, dlgLang);
  $('#fHint').textContent = n ? `将朗读 ${n} 句${LANG_TEXT[dlgLang]}。` : `没有找到可朗读的${LANG_TEXT[dlgLang]}。`;
  renderVoice();
}

function updateEditHint() {
  const n = countEditLines($('#fText').value);
  const ok = n === editingOrig;
  $('#fHint').textContent = ok ? `共 ${n} 句，和原来一致。` : `现在是 ${n} 句，原来是 ${editingOrig} 句：请保持每行一句，不要增删句子。`;
  $('#submitBtn').disabled = !ok;
}

$('#fSource').addEventListener('click', (e) => {
  const b = e.target.closest('[data-s]');
  if (!b || editing) return;
  addMode = b.dataset.s;
  $('#fHint').innerHTML = NBSP_HINT;
  applyMode(); refreshSubmit();
  if (addMode === 'text') { renderVoice(); $('#fText').dispatchEvent(new Event('input')); }
});
$('#fText').addEventListener('input', () => {
  if (editing && addMode === 'import') { updateEditHint(); return; }
  if (addMode === 'import') {
    // 导入新文件时，原文是可选的：不填就用识别出的文字
    clearTimeout(previewTimer);
    previewTimer = setTimeout(async () => {
      const t = $('#fText').value;
      if (!t.trim()) { $('#fHint').innerHTML = importHint() || NBSP_HINT; return; }
      const n = await backend.preview(t, 'en');
      $('#fHint').textContent = n ? `将按你的原文显示 ${n} 句，并用识别结果来对时间。` : '没有在原文里找到英文内容。';
      $('#submitBtn').disabled = !picked || !n;
    }, 250);
    return;
  }
  const has = $('#fText').value.trim().length > 0;
  $('#submitBtn').disabled = !has;
  clearTimeout(previewTimer);
  previewTimer = setTimeout(async () => {
    if (!has) { $('#fHint').innerHTML = NBSP_HINT; return; }
    const n = await backend.preview($('#fText').value, dlgLang);
    $('#fHint').textContent = n ? `将朗读 ${n} 句${LANG_TEXT[dlgLang]}。` : `没有找到可朗读的${LANG_TEXT[dlgLang]}。`;
    $('#submitBtn').disabled = !n;
    if (VOICES.engineOf(voiceSel) === 'google' && !hasGoogleKey) $('#fHint').textContent = '还没有设置 Google 密钥，请先到右上角“设置”里填写。';
  }, 250);
});

// 选择文件：点击弹出系统选择窗口，或把文件拖进来
function setPicked(f) {
  picked = f;
  $('#fHint').innerHTML = NBSP_HINT;
  applyMode(); refreshSubmit();
  $('#fText').dispatchEvent(new Event('input'));
}
$('#fDrop').addEventListener('click', async () => { const f = await backend.pickMedia(); if (f) setPicked(f); });
$('#fDrop').addEventListener('keydown', async (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const f = await backend.pickMedia(); if (f) setPicked(f); } });
$('#fDrop').addEventListener('dragover', (e) => { e.preventDefault(); $('#fDrop').classList.add('over'); });
$('#fDrop').addEventListener('dragleave', () => $('#fDrop').classList.remove('over'));
$('#fDrop').addEventListener('drop', (e) => {
  e.preventDefault(); e.stopPropagation(); $('#fDrop').classList.remove('over');
  const f = e.dataTransfer.files[0];
  const p = f && backend.pathForFile(f);
  if (p) setPicked({ path: p, name: f.name });
});
// 在窗口任何位置拖入文件：直接打开“导入”（默认行为是用窗口打开该文件，必须拦掉）
if (IS_APP) {
  document.addEventListener('dragover', (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  document.addEventListener('drop', async (e) => {
    e.preventDefault();
    if (sdlg.open || pdlg.open || (dlg.open && editing)) return;
    if (dlg.open ? dlgLang === 'ja' : curLang === 'ja') return; // 日语暂不支持导入音频/视频
    const f = e.dataTransfer.files[0];
    const p = f && backend.pathForFile(f);
    if (!p) return;
    if (dlg.open) { addMode = 'import'; setPicked({ path: p, name: f.name }); }
    else await openAdd({ path: p, name: f.name });
  });
}

$('#cancelBtn').onclick = () => dlg.close();
$('#addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (addMode === 'import' && !editing) {
    if (!picked) return;
    $('#submitBtn').disabled = true;
    const r = await backend.addImport({ title: $('#fTitle').value, date: $('#fDate').value, filePath: picked.path, text: $('#fText').value });
    if (r.error) { $('#fHint').textContent = r.error; $('#submitBtn').disabled = false; return; }
    upsert(r.item);
    dlg.close(); renderHome();
    return;
  }
  const text = $('#fText').value;
  if (!text.trim()) return;
  $('#submitBtn').disabled = true;
  const payload = { title: $('#fTitle').value, date: $('#fDate').value, text, voice: addMode === 'import' ? '' : voiceSel, lang: dlgLang };
  const r = editing ? await backend.update({ id: editing, ...payload }) : await backend.add(payload);
  if (r.error) { $('#fHint').textContent = r.error; $('#submitBtn').disabled = false; return; }
  // 记下这次选的声音，下次排在最上面（编辑时只有换了声音才算“选过”）
  if (addMode === 'text' && (!editing || voiceSel !== voiceOrig)) noteVoiceUsed(dlgLang, voiceSel);
  const wasPlaying = !!(editing && cur && cur.id === editing && !$('#player').hidden);
  upsert(r.item);
  if (editing && cur && cur.id === editing) {
    // 正在播放的这条被修改：停掉旧音频；重新生成的要等生成完再点开，否则用新内容重新载入
    audio.pause(); audio.removeAttribute('src'); audio.load(); cur = null; idx = -1;
    if (!(wasPlaying && !r.regenerated)) closePlayer();
  }
  dlg.close();
  if (wasPlaying && !r.regenerated) openItem(r.item); else renderHome();
});
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

// ---------- 查词（双击歌词里的词） ----------
// 查的时候暂停，关掉卡片后接着播。英语：简明释义（ECDICT）+ 详细释义（本机 MDX 词典）+ 真人发音；日语：活用还原后查本机日中词典。
let vocabItems = [];
let dictState = null; // { span, i, wasPlaying, data, detailOpen, tab, alt }
const normEn = (w) => String(w).replace(/[’‘`]/g, "'").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').replace(/'s$/i, '').toLowerCase();
function vocabHas(lang, w) {
  if (!vocabItems.length) return false;
  const k = lang === 'en' ? normEn(w) : String(w);
  if (!k) return false;
  return vocabItems.some((v) => v.lang === lang && (lang === 'en' ? (v.word.toLowerCase() === k || (v.surface || '').toLowerCase() === k) : (v.word === k || v.surface === k)));
}
const findVocab = (lang, word, reading) => vocabItems.find((v) => v.lang === lang && v.word === word && (v.reading || '') === (reading || ''));

function speak(text, lang, url) {
  if (url) { const a = new Audio(url); a.play().catch(() => speak(text, lang)); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ja' ? 'ja-JP' : 'en-US';
    const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.replace('_', '-').startsWith(u.lang));
    if (v) u.voice = v;
    u.rate = 0.9;
    speechSynthesis.speak(u);
  } catch { /* 系统没有语音 */ }
}

async function openDict(span, i) {
  const s = cur.sentences[i];
  const ja = itemLang(cur) === 'ja';
  // 刚关掉上一张卡片、还没来得及接着播时，沿用那时的播放状态
  const wasPlaying = dictState ? dictState.wasPlaying : dictResumeTimer ? dictResumeWas : isPlaying();
  clearTimeout(dictResumeTimer); dictResumeTimer = null;
  closeDict(false);
  cancelHold(); playOnce = null;
  if (!audio.paused) audio.pause();
  const st = { span, i, wasPlaying, data: null, detailOpen: false, tab: 0, alt: -1 };
  dictState = st;
  span.classList.add('dsel');
  renderDict();
  const r = await backend.dictLookup(ja ? { lang: 'ja', text: s.text, offset: Number(span.dataset.o) || 0 } : { lang: 'en', word: span.textContent });
  if (dictState !== st) return;
  st.data = r;
  if (ja && r && !r.error) markJaRange(st, r.surface);
  renderDict();
}
// 日语查到的词可能跨好几个分词（専攻しており → 専攻），把整段都标出来
function markJaRange(st, surface) {
  const line = st.span.closest('.line');
  const o = Number(st.span.dataset.o) || 0, end = o + String(surface || '').length;
  line.querySelectorAll('.jw').forEach((x) => { const xo = Number(x.dataset.o); x.classList.toggle('dsel', xo >= o && xo < end); });
}
let dictResumeTimer = null;
let dictResumeWas = false;
function closeDict(resume) {
  const st = dictState;
  if (!st) return;
  dictState = null;
  $('#dictCard').hidden = true;
  $('#dictCard').innerHTML = '';
  lyrics.querySelectorAll('.dsel').forEach((x) => x.classList.remove('dsel'));
  // 点卡片外面关掉时，稍等一下再接着播：如果是双击了另一个词，就不用先播再停
  if (resume && st.wasPlaying) { dictResumeWas = true; dictResumeTimer = setTimeout(() => { dictResumeTimer = null; if (!dictState && cur) audio.play().catch(() => {}); }, 300); }
}

function dictView() {
  const st = dictState, r = st.data;
  if (!r) return { head: '<span class="dc-loading">正在查…</span>', body: '' };
  if (r.error) return { head: `<span class="dc-err">${esc(r.error)}</span>`, body: '' };
  const s = cur.sentences[st.i];
  if (r.lang === 'ja') {
    const h = st.alt >= 0 ? r.alternatives[st.alt] : r;
    const others = [r, ...r.alternatives].filter((x) => x !== h);
    const saved = findVocab('ja', h.lemma, h.reading);
    return {
      h, saved, word: h.lemma,
      head: `<b class="dc-word" lang="ja">${esc(h.lemma)}</b>${h.reading && h.reading !== h.lemma ? `<span class="dc-ph" lang="ja">${esc(h.reading)}</span>` : ''}`
        + (h.surface !== h.lemma ? `<span class="dc-from" lang="ja">${esc(h.surface)} → ${esc(h.lemma)}${h.via ? `（${esc(h.via.split(' ← ').pop())}）` : ''}</span>` : ''),
      body: `<div class="dc-means" lang="zh-CN">${esc(h.gloss || '（这本词典没有中文释义，看详细释义）').replace(/\n/g, '<br>')}</div>`
        + (others.length ? `<p class="dc-alt">也可能是：${others.map((o) => `<button class="dc-chip" type="button" data-alt="${o === r ? -1 : r.alternatives.indexOf(o)}" lang="ja">${esc(o.lemma)}${o.reading && o.reading !== o.lemma ? `（${esc(o.reading)}）` : ''}</button>`).join('')}</p>` : '')
        + (s.translation ? `<p class="dc-ctx">本句：${esc(s.translation)}</p>` : ''),
      details: h.details,
    };
  }
  const m = r.main;
  const saved = findVocab('en', r.lemma, '');
  return {
    h: r, saved, word: r.lemma,
    head: `<b class="dc-word">${esc(r.lemma)}</b>${m && m.phonetic ? `<span class="dc-ph">/${esc(m.phonetic)}/</span>` : ''}`
      + (r.query.toLowerCase() !== r.lemma.toLowerCase() ? `<span class="dc-from">${esc(r.query)} → ${esc(r.lemma)}</span>` : ''),
    body: (m && m.tags.length ? `<div class="dc-tags">${m.tags.map((t) => `<span class="jg-badge">${esc(t)}</span>`).join('')}</div>` : '')
      + (m ? `<ul class="dc-means">${m.meanings.slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="dc-ctx">简明词典里没有这个词，看下面的详细释义。</p>')
      + (r.self ? `<p class="dc-self"><b>${esc(r.query)}</b>：${esc(r.self.meanings.slice(0, 2).join('；'))}</p>` : '')
      + (s.translation ? `<p class="dc-ctx">本句：${esc(s.translation)}</p>` : ''),
    details: r.details,
  };
}

function renderDict() {
  const st = dictState, card = $('#dictCard');
  if (!st) return;
  const v = dictView();
  const details = v.details || [];
  const ready = st.data && !st.data.error;
  const tab = Math.min(st.tab, Math.max(0, details.length - 1));
  card.innerHTML = `
    <div class="dc-top">${v.head}
      ${ready ? `<button class="jg-button secondary round dc-icon" type="button" data-dc="speak" aria-label="发音" title="发音">${icon('speaker')}</button>` : ''}
      <button class="jg-button secondary round dc-icon dc-close" type="button" data-dc="close" aria-label="关闭" title="关闭（Esc）">${icon('close')}</button></div>
    ${v.body ? `<div class="dc-body">${v.body}</div>` : ''}
    ${ready ? `<div class="dc-actions">
      <button class="jg-button ${v.saved ? 'secondary' : ''} pill" type="button" data-dc="vocab">${icon(v.saved ? 'check' : 'plus')}${v.saved ? '已在生词本' : '加入生词本'}</button>
      ${details.length ? `<button class="jg-button secondary pill" type="button" data-dc="detail" aria-expanded="${st.detailOpen}">${icon('detail')}${st.detailOpen ? '收起详细释义' : '详细释义'}</button>` : ''}
    </div>` : ''}
    ${ready && st.detailOpen && details.length ? `<div class="dc-detail">
      ${details.length > 1 ? `<div class="jg-segment dc-tabs" role="tablist">${details.map((d, k) => `<button class="jg-button" type="button" role="tab" data-tab="${k}" aria-pressed="${k === tab}">${esc(d.name.replace(/\s*V\s*[\d-]+$/, '').replace(/[（(]第\d+版[)）]/, ''))}</button>`).join('')}</div>` : ''}
      <iframe class="dc-frame" sandbox="allow-scripts" referrerpolicy="no-referrer" src="lrdict://d/${details[tab].id}/entry?key=${encodeURIComponent(details[tab].key)}" title="详细释义"></iframe>
    </div>` : ''}`;
  card.classList.toggle('wide', !!(ready && st.detailOpen));
  card.hidden = false;
  placeDict();
}

// 卡片放在词的下方（下面放不下就放上方），左右不出界
function placeDict() {
  const st = dictState, card = $('#dictCard');
  if (!st || !st.span.isConnected) return;
  const host = $('#player').getBoundingClientRect();
  const r = st.span.getBoundingClientRect();
  const w = card.offsetWidth, h = card.offsetHeight;
  let left = r.left + r.width / 2 - w / 2 - host.left;
  left = Math.max(12, Math.min(host.width - w - 12, left));
  let top = r.bottom - host.top + 10;
  if (top + h > host.height - 12) top = Math.max(70, r.top - host.top - h - 10);
  card.style.left = left + 'px';
  card.style.top = top + 'px';
}

$('#dictCard').addEventListener('click', async (e) => {
  const st = dictState;
  if (!st) return;
  const b = e.target.closest('[data-dc], [data-tab], [data-alt]');
  if (!b) return;
  if (b.dataset.tab !== undefined) { st.tab = Number(b.dataset.tab); renderDict(); return; }
  if (b.dataset.alt !== undefined) { st.alt = Number(b.dataset.alt); st.tab = 0; const h = st.alt >= 0 ? st.data.alternatives[st.alt] : st.data; markJaRange(st, h.surface); renderDict(); return; }
  const a = b.dataset.dc, v = dictView();
  if (a === 'close') closeDict(true);
  else if (a === 'speak') speak(v.word, st.data.lang, st.data.lang === 'en' ? st.data.audioUrl : '');
  else if (a === 'detail') { st.detailOpen = !st.detailOpen; renderDict(); }
  else if (a === 'vocab') {
    if (v.saved) { await backend.vocabRemove(v.saved.id); vocabItems = vocabItems.filter((x) => x.id !== v.saved.id); }
    else {
      const s = cur.sentences[st.i], r = st.data, h = v.h;
      const f = r.lang === 'ja'
        ? { lang: 'ja', word: h.lemma, reading: h.reading, surface: h.surface, meaning: h.gloss }
        : { lang: 'en', word: r.lemma, surface: r.query, phonetic: r.main ? r.main.phonetic : '', meaning: r.main ? r.main.meanings.slice(0, 4).join('\n') : (r.self ? r.self.meanings.join('\n') : ''), tags: r.main ? r.main.tags : [] };
      f.src = { itemId: cur.id, title: cur.title, i: st.i, text: s.text, translation: s.translation || '' };
      const res = await backend.vocabAdd(f);
      if (res && res.item && !res.existed) vocabItems.unshift(res.item);
    }
    markVocabInLyrics();
    renderDict();
    renderVocabBtn();
  }
});
// 点卡片外面就关掉（双击别的词时会马上打开新的卡片）
document.addEventListener('mousedown', (e) => {
  if (dictState && !e.target.closest('#dictCard')) closeDict(!e.target.closest('#player .controls'));
}, true);
window.addEventListener('resize', placeDict);
lyrics.addEventListener('scroll', () => { if (dictState) placeDict(); }, { passive: true });
lyrics.addEventListener('dblclick', (e) => {
  clearTimeout(clickTimer);
  if (!IS_APP || !cur) return;
  const w = e.target.closest('.w, .jw');
  if (!w) return;
  e.preventDefault();
  const sel = window.getSelection && window.getSelection();
  if (sel) sel.removeAllRanges();
  openDict(w, Number(w.closest('.line').dataset.i));
});
// 收进生词本的词在歌词里加一条浅色下划线
function markVocabInLyrics() {
  if (!cur) return;
  const ja = itemLang(cur) === 'ja';
  lyrics.querySelectorAll(ja ? '.jw' : '.w').forEach((x) => x.classList.toggle('vw', vocabHas(ja ? 'ja' : 'en', x.textContent)));
}

// ---------- 生词本 ----------
let vocabLang = curLang;
let clipAudio = null; // 生词本里“听原句”
const dueCount = (lang) => { const end = new Date(); end.setHours(23, 59, 59, 999); return vocabItems.filter((v) => (!lang || v.lang === lang) && v.due <= end.getTime()).length; };
function renderVocabBtn() {
  if (!IS_APP) return;
  const n = dueCount();
  $('#vocabBtn').innerHTML = `${icon('book')}生词本${n ? `<span class="pcount" title="今天要复习 ${n} 个">${n}</span>` : ''}`;
}
function dueText(v) {
  const d = v.due - Date.now(), DAY = 86400000;
  if (d <= 0 || d < 3600000) return '今天复习';
  const end = new Date(); end.setHours(23, 59, 59, 999);
  if (v.due <= end.getTime()) return '今天复习';
  const days = Math.max(1, Math.round(d / DAY));
  return days === 1 ? '明天复习' : `${days} 天后复习`;
}
function openVocab() {
  stopClip();
  vocabLang = curLang;
  $('#home').hidden = true; $('#vocab').hidden = false; $('#mini').hidden = true;
  renderVocab();
}
function closeVocab() {
  stopClip();
  $('#vocab').hidden = true; $('#home').hidden = false;
  renderHome(); updateMini();
}
function renderVocab() {
  const seg = $('#vocabLang');
  seg.innerHTML = Object.entries(LANG_UI).map(([k, l]) => `<button class="jg-button" type="button" data-vl="${k}" aria-pressed="${k === vocabLang}">${l}<span class="cnt">${vocabItems.filter((v) => v.lang === k).length || ''}</span></button>`).join('');
  const list = vocabItems.filter((v) => v.lang === vocabLang);
  const due = dueCount(vocabLang);
  $('#vocabMeta').textContent = list.length ? `共 ${list.length} 个 · 今天要复习 ${due} 个` : '';
  $('#reviewBtn').innerHTML = `${icon('refresh')}${due ? `开始复习（${due}）` : '今天没有要复习的'}`;
  $('#reviewBtn').disabled = !due;
  const main = $('#vocabMain');
  if (!list.length) {
    main.innerHTML = `<div class="empty"><div class="cover" style="${coverStyle('vocab-' + vocabLang)}">${icon('book')}</div>
      <h2>${LANG_UI[vocabLang]}生词本还是空的</h2><p>播放时双击歌词里不认识的词，在查词卡片上点“加入生词本”，它就会出现在这里。</p></div>`;
    return;
  }
  main.innerHTML = `<div class="rows vocab-rows">${list.map((v) => {
    const it = v.src && items.find((x) => x.id === v.src.itemId && x.status === 'ready');
    return `<div class="row vocab-row" data-id="${esc(v.id)}">
      <div class="row-body">
        <p class="row-title"><b lang="${v.lang === 'ja' ? 'ja' : 'en'}">${esc(v.word)}</b>${v.reading && v.reading !== v.word ? ` <span class="v-ph" lang="ja">${esc(v.reading)}</span>` : ''}${v.phonetic ? ` <span class="v-ph">/${esc(v.phonetic)}/</span>` : ''}</p>
        <p class="v-mean">${esc((v.meaning || '').split('\n').slice(0, 2).join('；'))}</p>
        <p class="row-meta">${v.src ? `出自：${esc(v.src.title)} · ` : ''}${dueText(v)}</p>
      </div>
      <div class="row-actions">
        <button class="jg-button secondary icon" data-va="speak" type="button" aria-label="发音" title="发音">${icon('speaker')}</button>
        ${it ? `<button class="jg-button secondary icon" data-va="clip" type="button" aria-label="听原句" title="听原句">${icon('play')}</button>` : ''}
        <button class="jg-button secondary icon" data-va="del" type="button" aria-label="从生词本删除" title="从生词本删除">${icon('trash')}</button>
      </div></div>`;
  }).join('')}</div>`;
}
$('#vocabLang').addEventListener('click', (e) => { const b = e.target.closest('[data-vl]'); if (b) { vocabLang = b.dataset.vl; renderVocab(); } });
$('#vocabMain').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-va]');
  if (!b) return;
  const v = vocabItems.find((x) => x.id === b.closest('[data-id]').dataset.id);
  if (!v) return;
  const a = b.dataset.va;
  if (a === 'speak') speak(v.word, v.lang);
  else if (a === 'clip') playClip(v);
  else if (a === 'del') {
    if (!b.dataset.armed) { b.dataset.armed = '1'; b.classList.add('danger'); b.innerHTML = '确认删除'; b.style.width = 'auto'; b.style.padding = '8px 16px'; setTimeout(() => { if (b.isConnected) renderVocab(); }, 3000); return; }
    await backend.vocabRemove(v.id);
    vocabItems = vocabItems.filter((x) => x.id !== v.id);
    renderVocab(); renderVocabBtn();
  }
});
// 听原句：用单独的播放器放那一句，不打乱正在听的材料
function playClip(v) {
  const it = v.src && items.find((x) => x.id === v.src.itemId);
  const s = it && it.sentences[v.src.i];
  if (!s || !it.audioUrl) return;
  stopClip();
  if (!audio.paused) audio.pause();
  const a = new Audio(it.audioUrl);
  clipAudio = a;
  a.preservesPitch = true;
  a.addEventListener('loadedmetadata', () => { a.currentTime = Math.max(0, s.start - 0.05); a.play().catch(() => {}); }, { once: true });
  a.addEventListener('timeupdate', () => { if (a.currentTime >= s.end + 0.1) stopClip(); });
}
function stopClip() { if (clipAudio) { clipAudio.pause(); clipAudio.removeAttribute('src'); clipAudio = null; } }

// ---------- 单词卡片复习 ----------
// 正面只有单词，点“显示答案”（或空格）看释义，再选 忘了 / 模糊 / 记得（键盘 1 / 2 / 3）。“忘了”的词本轮最后再出一次。
const rdlg = $('#reviewDialog');
let review = null; // { queue, done, total, show }
const RATES = [['again', '忘了', '1'], ['hard', '模糊', '2'], ['good', '记得', '3']];
function nextIvlText(v, rating) {
  if (rating === 'again') return '10 分钟';
  const ivl = rating === 'hard' ? Math.max(1, Math.round(v.ivl * 1.2)) : (v.reps === 0 || v.ivl < 1 ? 1 : v.ivl < 3 ? 3 : Math.round(v.ivl * v.ease));
  return ivl === 1 ? '1 天' : `${ivl} 天`;
}
function startReview() {
  const end = new Date(); end.setHours(23, 59, 59, 999);
  const queue = vocabItems.filter((v) => v.lang === vocabLang && v.due <= end.getTime()).sort((a, b) => a.due - b.due);
  if (!queue.length) return;
  review = { queue, done: 0, total: queue.length, show: false };
  renderReview();
  rdlg.showModal();
}
function renderReview() {
  const box = $('#reviewBody');
  if (!review.queue.length) {
    box.innerHTML = `<div class="rv-done"><div class="cover" style="${coverStyle('done')}">${icon('check')}</div><h2>今天的复习完成了</h2>
      <p class="jg-muted">一共复习了 ${review.total} 个词。明天再来。</p><button class="jg-button" type="button" data-rv="close">完成</button></div>`;
    return;
  }
  const v = review.queue[0];
  const lang = v.lang === 'ja' ? 'ja' : 'en';
  box.innerHTML = `
    <div class="rv-top"><span class="jg-muted">第 ${Math.min(review.done + 1, review.total)} / ${review.total} 个</span>
      <button class="jg-button secondary round dc-icon" type="button" data-rv="close" aria-label="结束复习" title="结束复习">${icon('close')}</button></div>
    <div class="rv-card">
      <p class="rv-word" lang="${lang}">${esc(v.word)}</p>
      ${review.show ? `
        <p class="rv-ph">${v.reading && v.reading !== v.word ? `<span lang="ja">${esc(v.reading)}</span>` : ''}${v.phonetic ? `/${esc(v.phonetic)}/` : ''}
          <button class="jg-button secondary round dc-icon" type="button" data-rv="speak" aria-label="发音" title="发音">${icon('speaker')}</button></p>
        ${v.tags && v.tags.length ? `<div class="dc-tags rv-tags">${v.tags.map((t) => `<span class="jg-badge">${esc(t)}</span>`).join('')}</div>` : ''}
        <div class="rv-mean">${esc(v.meaning || '（没有记下释义）').replace(/\n/g, '<br>')}</div>
        ${v.src && v.src.text ? `<div class="rv-src"><p lang="${lang}">${esc(v.src.text)}</p>${v.src.translation ? `<p class="jg-muted">${esc(v.src.translation)}</p>` : ''}
          <p class="jg-muted rv-from">出自：${esc(v.src.title)}${items.some((x) => x.id === v.src.itemId) ? ` · <button class="dc-chip" type="button" data-rv="clip">${icon('play')}听原句</button>` : ''}</p></div>` : ''}` : ''}
    </div>
    <div class="rv-actions">${review.show
      ? RATES.map(([r, l, k]) => `<button class="jg-button ${r === 'good' ? '' : 'secondary'} rv-rate" type="button" data-rate="${r}"><b>${l}</b><small>${nextIvlText(v, r)}后 · ${k}</small></button>`).join('')
      : '<button class="jg-button rv-show" type="button" data-rv="show">显示答案<small>空格</small></button>'}</div>`;
}
async function rateCard(rating) {
  const v = review.queue.shift();
  const nv = await backend.vocabRate(v.id, rating);
  const k = vocabItems.findIndex((x) => x.id === v.id);
  if (nv && k >= 0) vocabItems[k] = nv;
  if (rating === 'again') review.queue.push(nv || v); else review.done++;
  review.show = false;
  stopClip();
  renderReview();
}
function reviewKey(e) {
  if (!review) return;
  if (e.key === 'Escape') return; // 交给对话框自己关
  if (!review.queue.length) return;
  if (!review.show && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); review.show = true; renderReview(); return; }
  if (review.show) { const r = RATES.find(([, , k]) => k === e.key); if (r) { e.preventDefault(); rateCard(r[0]); } }
}
$('#reviewBody').addEventListener('click', (e) => {
  const b = e.target.closest('[data-rv], [data-rate]');
  if (!b) return;
  if (b.dataset.rate) return rateCard(b.dataset.rate);
  const v = review.queue[0];
  const a = b.dataset.rv;
  if (a === 'close') rdlg.close();
  else if (a === 'show') { review.show = true; renderReview(); }
  else if (a === 'speak' && v) speak(v.word, v.lang);
  else if (a === 'clip' && v) playClip(v);
});
rdlg.addEventListener('close', () => { stopClip(); review = null; renderVocab(); renderVocabBtn(); });
$('#reviewBtn').onclick = startReview;
$('#vocabBack').innerHTML = icon('back');
$('#vocabBack').onclick = closeVocab;
$('#vocabBtn').onclick = openVocab;

// ---------- 设置里的查词词典 ----------
let dictInfo = null;
async function renderDictSettings(refresh) {
  if (refresh || !dictInfo) dictInfo = await backend.dictList();
  for (const lang of ['en', 'ja']) {
    const sel = dictInfo.sel[lang];
    const list = dictInfo.list.filter((d) => d.lang === lang).sort((a, b) => {
      const ia = sel.indexOf(a.path), ib = sel.indexOf(b.path);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.aux - b.aux;
    }).filter((d) => !d.aux || sel.includes(d.path)); // 词根、辨析、类语这类辅助词典不列出来
    $(lang === 'en' ? '#dictEn' : '#dictJa').innerHTML = list.length
      ? list.map((d) => `<label class="dict-opt"><input type="radio" name="dict-${lang}" data-dl="${lang}" value="${esc(d.path)}"${sel.includes(d.path) ? ' checked' : ''}><span>${esc(d.name)}</span></label>`).join('')
      : `<p class="jg-muted tip">没有找到${LANG_UI[lang]}词典${lang === 'en' ? '（简明释义照常可用）' : ''}。</p>`;
  }
}
$('#dictSection').addEventListener('change', async (e) => {
  const c = e.target.closest('[data-dl]');
  if (!c) return;
  const lang = c.dataset.dl;
  const paths = [...document.querySelectorAll(`[data-dl="${lang}"]:checked`)].map((x) => x.value);
  dictInfo.sel = { ...dictInfo.sel, ...(await backend.dictSet(lang, paths)) };
});
$('#dictAddBtn').onclick = async () => { if (await backend.dictAdd()) renderDictSettings(true); };

// ---------- 新手提示（第一次进播放页时，一条一条指给用户看） ----------
// 只在 Mac 应用里出现一次（记在 localStorage lr.tips）；随时可在“使用指南”里点“重新显示新手提示”。
// 气泡不挡住页面，用户可以边看边操作；点“下一条”或“跳过”。
let tipSteps = null, tipIdx = 0;
function tipList() {
  const ja = cur && itemLang(cur) === 'ja';
  const list = [
    { el: () => lyrics.querySelector('.line.active .w, .line.active .jw') || lyrics.querySelector('.line.active'), title: '双击查词', text: '不认识的词，双击它就能查词典，还能加入生词本。查词时会自动暂停，关掉卡片接着播。' },
    { el: () => lyrics.querySelector('.line.active'), title: '点哪句读哪句', text: ja ? '单击一句话，从这句开始读。' : '单击一句话，从这句开始读；单击当前这句里的某个词，从这个词开始读。' },
    { el: () => $('#loopBtn'), title: '循环方式', text: '在“整篇循环 / 单句循环 / 顺序播放”之间切换（快捷键 L）。' },
    { el: () => $('#practiceBtn'), title: '练习', text: ja ? '跟读停顿、每句读几遍、只放难句，都在这里设置。' : '背诵遮挡、跟读停顿、每句读几遍、只放难句，都在这里设置。' },
    { el: () => $('#markBtn'), title: '标记难句', text: '记不住的句子点一下旗子（快捷键 M），之后可以在“练习”里选“只放难句”。' },
  ];
  if (!ja) list.push({ el: () => $('#micBtn'), title: '跟读检查', text: '点麦克风，跟着说一遍这句话，软件会标出你漏说或说错的词（快捷键 R）。' });
  list.push({ el: () => $('#helpBtn'), title: '使用指南', text: '所有功能和快捷键都在这里，随时可以再看（快捷键 ?）。' });
  return list;
}
function maybeShowTips(force) {
  if (!IS_APP || (!force && localStorage.getItem('lr.tips') === 'done')) return;
  tipSteps = tipList(); tipIdx = 0;
  setTimeout(() => { if (tipSteps && !$('#player').hidden) showTip(); }, force ? 50 : 700);
}
function showTip() {
  const box = $('#tip');
  const step = tipSteps[tipIdx];
  const target = step.el();
  if (!target || !target.getClientRects().length) { nextTip(); return; }
  const last = tipIdx === tipSteps.length - 1;
  box.innerHTML = `<p class="tip-title">${esc(step.title)}<span class="jg-muted">${tipIdx + 1}/${tipSteps.length}</span></p><p class="tip-text">${esc(step.text)}</p>
    <div class="tip-acts">${last ? '' : '<button class="jg-button secondary pill" type="button" data-tip="skip">跳过</button>'}<button class="jg-button pill" type="button" data-tip="next">${last ? '知道了' : '下一条'}</button></div><span class="tip-arrow"></span>`;
  box.hidden = false;
  document.querySelectorAll('.tip-focus').forEach((x) => x.classList.remove('tip-focus'));
  target.classList.add('tip-focus');
  // 放在目标的上方（放不下就放下方），左右不出界；小箭头指着目标
  const host = $('#player').getBoundingClientRect(), r = target.getBoundingClientRect();
  const w = box.offsetWidth, h = box.offsetHeight;
  let left = Math.max(12, Math.min(host.width - w - 12, r.left + r.width / 2 - w / 2 - host.left));
  let top = r.top - host.top - h - 14, below = false;
  if (top < 70) { top = r.bottom - host.top + 14; below = true; }
  box.style.left = left + 'px'; box.style.top = top + 'px';
  box.classList.toggle('below', below);
  box.querySelector('.tip-arrow').style.left = Math.max(18, Math.min(w - 18, r.left + r.width / 2 - host.left - left)) + 'px';
}
function nextTip() {
  tipIdx++;
  if (!tipSteps || tipIdx >= tipSteps.length) { hideTip(true); return; }
  showTip();
}
function hideTip(finished) {
  $('#tip').hidden = true;
  document.querySelectorAll('.tip-focus').forEach((x) => x.classList.remove('tip-focus'));
  if (finished !== undefined && tipSteps) localStorage.setItem('lr.tips', 'done');
  tipSteps = null;
}
$('#tip').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tip]');
  if (!b) return;
  if (b.dataset.tip === 'skip') hideTip(true); else nextTip();
});
window.addEventListener('resize', () => { if (tipSteps && !$('#tip').hidden) showTip(); });

// ---------- 使用指南 ----------
const hdlg = $('#helpDialog');
const HELP = [
  ['添加材料', ['点首页右上角“添加”，粘贴英语或日语材料，选一个声音，就会生成逐句的朗读音频。英语材料里的中文行会当作译文显示。', '英语还可以“导入音频或视频”：别人的演讲、发言，软件会自动听写并切成一句一句。', '没写译文的句子会自动配上中文意思（在“设置 → 自动译文”里可以改成日文/英文或关掉）。']],
  ['播放', ['单击一句话，从这句开始读；英语还可以单击当前句里的某个词，从这个词开始读。', '“整篇循环 / 单句循环 / 顺序播放”可以切换；“语速”能放慢到 0.5 倍，声音不会变调。', '英语材料读到哪个词，哪个词就亮起来。']],
  ['查词与生词本', ['双击任意一个词就能查词典，查词时自动暂停，关掉卡片接着播。', '英语会自动还原原形（running → run），可以听真人发音、看详细释义；日语会把变形还原成原形（いただき → 頂く）。', '在卡片上点“加入生词本”。首页“生词本”里可以听原句，每天用单词卡片复习：先想意思，再翻面，选“忘了 / 模糊 / 记得”，软件会安排下次复习的时间。']],
  ['练习', ['右下角“练习”里：背诵遮挡（读到才显示 / 随机挖空，英语）、跟读停顿（每句读完停一会儿给你跟着说）、每句读几遍、只放难句。', '记不住的句子点旗子标成难句，之后可以只练这些句子。', '英语点麦克风做跟读检查：跟着说一遍，软件标出你漏说或说错的词，还能对比听原句和自己的录音。']],
  ['手机收听', ['首页“手机收听”开启后，材料会加密同步到一个只有你知道口令的网页，用 iPhone 的 Safari 打开就能听。']],
];
const KEYS = [['空格', '播放 / 暂停'], ['← →', '上一句 / 下一句'], ['L', '切换循环方式'], ['M', '标记 / 取消难句'], ['R', '跟读检查（英语）'], ['双击词', '查词典'], ['Esc', '关掉查词卡片 / 返回列表'], ['?', '打开使用指南']];
function openHelp() {
  closeDict(false); hideTip();
  $('#helpBody').innerHTML = HELP.map(([h, ps]) => `<section><h3>${esc(h)}</h3><ul>${ps.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>`).join('')
    + `<section><h3>快捷键（播放页）</h3><div class="help-keys">${KEYS.map(([k, d]) => `<span class="kbd">${esc(k)}</span><span>${esc(d)}</span>`).join('')}</div></section>`;
  hdlg.showModal();
}
$('#helpBtn').innerHTML = icon('help');
$('#helpBtn').onclick = openHelp;
$('#helpClose').innerHTML = icon('close');
$('#helpClose').onclick = () => hdlg.close();
$('#helpDone').onclick = () => hdlg.close();
$('#helpTipsAgain').onclick = () => {
  hdlg.close();
  localStorage.removeItem('lr.tips');
  if (!$('#player').hidden) maybeShowTips(true);
  else $('#helpTipsAgain').textContent = '下次打开播放页时会显示';
};
hdlg.addEventListener('click', (e) => { if (e.target === hdlg) hdlg.close(); });
if (backend.onHelp) backend.onHelp(openHelp);

// ---------- 设置（仅 Mac 应用） ----------
const sdlg = $('#settingsDialog');
async function openSettings() {
  const st = await backend.settingsState();
  hasGoogleKey = st.hasGoogleKey;
  $('#gKey').value = '';
  $('#gKey').placeholder = st.hasGoogleKey ? '已保存（出于安全不再显示），粘贴新密钥可替换' : '粘贴后点“保存并测试”';
  $('#gStatus').className = 'jg-muted tip';
  $('#gStatus').textContent = st.hasGoogleKey ? '已设置 Google 密钥。' : '还没有设置密钥。';
  $('#gClear').disabled = !st.hasGoogleKey;
  trState = await backend.trGet();
  renderTr();
  renderDictSettings(true);
  $('#trStatus').innerHTML = '&nbsp;';
  sdlg.showModal();
}

// ---------- 自动译文设置 ----------
const TR_OPTS = { en: [['zh', '中文'], ['ja', '日文']], ja: [['zh', '中文'], ['en', '英文']] };
let trState = { target: { en: 'zh', ja: 'zh' }, auto: true, index: true };
function renderTr() {
  const seg = (el, opts, curV, key) => { $(el).innerHTML = opts.map(([v, l]) => `<button class="jg-button" type="button" data-tr="${key}" data-v="${v}" aria-pressed="${String(curV) === String(v)}">${l}</button>`).join(''); };
  seg('#trEn', TR_OPTS.en, trState.target.en, 'en');
  seg('#trJa', TR_OPTS.ja, trState.target.ja, 'ja');
  seg('#trAuto', [['true', '开'], ['false', '关']], trState.auto, 'auto');
  seg('#trIndex', [['true', '开'], ['false', '关']], trState.index, 'index');
}
$('#trSection').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-tr]');
  if (!b) return;
  const k = b.dataset.tr, v = b.dataset.v;
  const changedTarget = k !== 'auto' && k !== 'index' && trState.target[k] !== v;
  trState = await backend.trSet(k === 'auto' || k === 'index' ? { [k]: v === 'true' } : { target: { [k]: v } });
  renderTr();
  if (changedTarget) $('#trStatus').textContent = '新添加的材料会按新的语言翻译；已有材料点“给已有材料补全译文”就会改过来（你自己写的译文不动）。';
});
$('#trCheckBtn').onclick = async () => {
  const b = $('#trCheckBtn');
  b.disabled = true;
  $('#trStatus').textContent = '正在检查…';
  const r = await backend.trCheck();
  b.disabled = false;
  const line = (ok, name, msg) => `<div class="${ok ? 'ok' : 'err'}">${icon(ok ? 'check' : 'refresh')}<span>${name}：${esc(msg)}</span></div>`;
  $('#trStatus').innerHTML = (r.index ? line(r.index.ok, 'B 站 Index 翻译', r.index.msg) : '')
    + line(r.google.ok, 'Google 翻译', r.google.msg)
    + line(r.appleEn.ok, `苹果翻译（英语→${trState.target.en === 'ja' ? '日文' : '中文'}）`, r.appleEn.msg)
    + line(r.appleJa.ok, `苹果翻译（日语→${trState.target.ja === 'en' ? '英文' : '中文'}）`, r.appleJa.msg);
};
$('#trRedoBtn').onclick = async () => {
  const n = await backend.trFillAll(true);
  $('#trStatus').textContent = n ? `已开始重新翻译 ${n} 条材料里的机器译文（你自己写的不动）。` : '没有需要重新翻译的机器译文。';
};
$('#trFillBtn').onclick = async () => {
  const n = await backend.trFillAll();
  $('#trStatus').textContent = n ? `已开始给 ${n} 条材料补译文，列表里会显示“正在翻译…”。` : '所有材料都已经有译文了。';
};
$('#keyForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = $('#gKey').value.trim();
  if (!key) { $('#gStatus').textContent = '请先粘贴密钥。'; return; }
  $('#gSave').disabled = true;
  $('#gStatus').className = 'jg-muted tip';
  $('#gStatus').textContent = '正在向 Google 发送一次测试请求…';
  const r = await backend.setGoogleKey(key);
  $('#gSave').disabled = false;
  if (r.error) { $('#gStatus').className = 'err tip'; $('#gStatus').textContent = '测试失败：' + r.error; return; }
  hasGoogleKey = true; $('#gKey').value = ''; $('#gClear').disabled = false;
  $('#gStatus').className = 'tip'; $('#gStatus').style.color = 'var(--jg-green)';
  $('#gStatus').textContent = '测试通过，密钥已保存。现在添加材料时可以选“Google 云端”。';
});
$('#gClear').onclick = async () => { await backend.clearGoogleKey(); hasGoogleKey = false; $('#gClear').disabled = true; $('#gStatus').className = 'jg-muted tip'; $('#gStatus').style.color = ''; $('#gStatus').textContent = '密钥已删除。'; };
$('#gClose').onclick = () => sdlg.close();
sdlg.addEventListener('click', (e) => { if (e.target === sdlg) sdlg.close(); });

// ---------- 手机收听（仅 Mac 应用） ----------
const pdlg = $('#phoneDialog');
let phone = null;
function renderPhone() {
  if (!phone) return;
  const box = $('#phoneBody');
  const busy = phone.status === 'enabling' || phone.status === 'syncing';
  const when = phone.lastSync ? new Date(phone.lastSync).toLocaleString('zh-CN', { hour12: false }) : '';
  if (!phone.enabled && phone.status !== 'enabling') {
    box.innerHTML = `<p>把已生成的材料同步到一个 GitHub 公开网页，用 iPhone 的 Safari 打开就能收听，界面和这里一样。</p>
      <p class="jg-muted">网页地址是公开的，但上传的歌词和音频都用你设置的口令加密，别人打开只能看到口令页。之后每次生成或删除，都会自动同步。</p>
      <label class="jg-field"><span class="jg-label">手机访问口令（至少 8 位，建议 12 位以上；忘了只能重设）</span>
        <input id="pPass" class="jg-input" type="password" autocomplete="new-password" placeholder="设置一个只有你知道的口令"></label>
      ${phone.status === 'error' ? `<p class="err">${esc(phone.message)}</p>` : ''}
      <div class="jg-row end"><button class="jg-button secondary" data-p="close" type="button">取消</button><button class="jg-button" data-p="enable" type="button">开启手机收听</button></div>`;
  } else {
    box.innerHTML = `${phone.qr ? `<div class="qr"><img src="${phone.qr}" alt="手机收听网址二维码" width="180" height="180"><div class="qr-side">
        <p class="jg-label">用 iPhone 相机扫码</p><p class="url">${esc(phone.url)}</p>
        <button class="jg-button secondary pill" data-p="copy" type="button">复制网址</button></div></div>` : ''}
      <div class="jg-status ${phone.status === 'idle' ? 'success' : ''}">${icon(phone.status === 'idle' ? 'check' : 'refresh')}<span>${esc(phone.message || '')}${phone.status === 'idle' && phone.count != null ? ` 共 ${phone.count} 条${when ? '，' + when : ''}` : ''}</span></div>
      ${phone.status === 'error' ? '' : '<p class="jg-muted tip">第一次使用：扫码用 Safari 打开 → 点分享按钮 → “添加到主屏幕”。网页刚创建时要等 1 到 2 分钟才能打开。</p>'}
      <details class="jg-details"><summary>更改访问口令</summary>
        <div class="pass-row"><input id="pPassNew" class="jg-input" type="password" autocomplete="new-password" placeholder="新口令（至少 8 位）">
        <button class="jg-button secondary pill" data-p="pass" type="button">更改并重新加密</button></div></details>
      <div class="jg-row end"><button class="jg-button secondary" data-p="off" type="button"${busy ? ' disabled' : ''}>关闭同步</button>
      <button class="jg-button secondary" data-p="sync" type="button"${busy ? ' disabled' : ''}>立即同步</button>
      <button class="jg-button" data-p="close" type="button">完成</button></div>`;
  }
}
async function openPhone() { phone = await backend.phoneState(); renderPhone(); pdlg.showModal(); }
$('#phoneBody').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-p]');
  if (!b) return;
  const a = b.dataset.p;
  if (a === 'close') pdlg.close();
  else if (a === 'enable') {
    const pass = $('#pPass').value;
    if (pass.length < 8) { phone = { ...phone, status: 'error', message: '口令至少 8 位。' }; renderPhone(); return; }
    phone = { ...phone, status: 'enabling', message: '正在连接 GitHub…' }; renderPhone();
    const r = await backend.phoneEnable(pass);
    if (r && r.error) { phone = { ...phone, status: 'error', message: r.error }; renderPhone(); }
  }
  else if (a === 'pass') {
    const r = await backend.phoneSetPass($('#pPassNew').value);
    if (r.error) { phone = { ...phone, message: r.error }; renderPhone(); }
    else b.textContent = '已更改，正在重新加密';
  }
  else if (a === 'sync') backend.phoneSync();
  else if (a === 'off') { phone = await backend.phoneDisable(); renderPhone(); }
  else if (a === 'copy') { navigator.clipboard.writeText(phone.url).catch(() => {}); b.textContent = '已复制'; }
});
pdlg.addEventListener('click', (e) => { if (e.target === pdlg) pdlg.close(); });

// ---------- 事件绑定 ----------
$('#addBtn').innerHTML = `${icon('plus')}添加`;
$('#addBtn').onclick = () => openAdd();
$('#phoneBtn').innerHTML = `${icon('phone')}手机收听`;
$('#phoneBtn').onclick = openPhone;
$('#settingsBtn').innerHTML = `${icon('gear')}设置`;
$('#settingsBtn').onclick = openSettings;
$('#backBtn').innerHTML = icon('back');
$('#backBtn').onclick = closePlayer;
$('#editBtn').innerHTML = icon('edit');
$('#editBtn').onclick = () => cur && openEdit(cur);
$('#markBtn').innerHTML = icon('flag');
$('#markBtn').onclick = () => cur && toggleMark(settings.loop === 'one' ? lock : idx);
$('#micBtn').innerHTML = icon('mic');
$('#micBtn').onclick = startPractice;
$('#prevBtn').innerHTML = icon('prev');
$('#nextBtn').innerHTML = icon('next');
$('#prevBtn').onclick = prevSentence;
$('#nextBtn').onclick = nextSentence;
$('#playBtn').onclick = togglePlay;
$('#miniPlay').onclick = togglePlay;
$('#miniOpen').onclick = () => cur && openItem(cur);
$('#loopBtn').onclick = cycleLoop;
$('#speedBtn').onclick = () => ($('#speedMenu').hidden ? openSpeed() : closeSpeed());
$('#speedMenu').addEventListener('click', (e) => {
  const b = e.target.closest('[data-rate]');
  if (!b) return;
  settings.rate = Number(b.dataset.rate);
  applySettings(); closeSpeed();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.speed-wrap')) closeSpeed();
  if (!e.target.closest('.practice-wrap')) closePractice();
});

lyrics.addEventListener('click', (e) => {
  const line = e.target.closest('.line');
  if (!line) return;
  const i = Number(line.dataset.i);
  if (e.target.closest('.mark')) { e.stopPropagation(); toggleMark(i); return; }
  // 遮住的词：点一下偷看（不跳转）
  const mw = e.target.closest('.w.m');
  if (mw && !mw.classList.contains('rv') && !mw.classList.contains('peek')) { mw.classList.add('peek'); return; }
  // 点当前句里的某个词：从这个词开始读；点别的句子：从句首开始。
  // 稍等一下再跳：如果其实是双击（查词），就不跳了
  if (e.detail > 1) return;
  const w = e.target.closest('.w');
  clearTimeout(clickTimer);
  clickTimer = setTimeout(() => {
    if (!cur || dictState) return;
    if (w && i === idx) {
      const k = Number(w.dataset.k);
      const st = Math.max(cur.sentences[i].start, wordsOf(i)[k][0] - 0.05);
      seekTo(k === 0 ? seekPos(i) : st, true);
      return;
    }
    seekSentence(i, true);
  }, IS_APP ? 240 : 0);
});
let clickTimer = null;
// 手动滚动歌词后，几秒无操作自动回到当前句
const userScrolled = () => {
  userScrollUntil = Date.now() + 4000;
  clearTimeout(scrollBackTimer);
  scrollBackTimer = setTimeout(() => centerActive(false), 4100);
};
lyrics.addEventListener('wheel', userScrolled, { passive: true });
lyrics.addEventListener('touchmove', userScrolled, { passive: true });

const seekEl = $('#seek');
seekEl.addEventListener('pointerdown', () => { seeking = true; });
seekEl.addEventListener('input', () => {
  const dur = cur ? (cur.duration || audio.duration || 0) : 0;
  seekEl.style.setProperty('--p', (seekEl.value / 10) + '%');
  $('#tCur').textContent = fmt((seekEl.value / 1000) * dur);
});
seekEl.addEventListener('change', () => {
  const dur = cur ? (cur.duration || audio.duration || 0) : 0;
  seeking = false;
  seekTo((seekEl.value / 1000) * dur, false);
});

document.addEventListener('keydown', (e) => {
  if (rdlg.open) return reviewKey(e);
  if (hdlg.open) return;
  if (dlg.open || pdlg.open || sdlg.open || $('#player').hidden) return;
  if (e.key === 'Escape' && dictState) { e.preventDefault(); closeDict(true); return; }
  if (e.target.matches('input, textarea')) return;
  if (e.key === ' ') { e.preventDefault(); togglePlay(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); prevSentence(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); nextSentence(); }
  else if (e.key === 'l' || e.key === 'L') cycleLoop();
  else if (e.key === 'm' || e.key === 'M') { if (cur) toggleMark(settings.loop === 'one' ? lock : idx); }
  else if (e.key === 'r' || e.key === 'R') startPractice();
  else if (e.key === '?' || (e.key === '/' && e.shiftKey)) openHelp();
  else if (e.key === 'Escape') {
    if (!$('#speedMenu').hidden) closeSpeed();
    else if (!$('#practiceMenu').hidden) closePractice();
    else if (practice) clearPractice();
    else closePlayer();
  }
});

// ---------- 启动 ----------
backend.onUpdate((item) => {
  upsert(item);
  // 正在播放的这条在后台对齐好了每个词的时间：直接换上，不打断播放
  if (cur && item.id === cur.id && item.status === 'ready' && item.rev === cur.rev && item.sentences.length === cur.sentences.length) {
    // 后台补上的译文：文字或语言变了才重建歌词
    const trChanged = cur.sentences.some((s, i) => s.translation !== item.sentences[i].translation || s.trLang !== item.sentences[i].trLang);
    cur.sentences.forEach((s, i) => { s.words = item.sentences[i].words; s.translation = item.sentences[i].translation; s.trAuto = item.sentences[i].trAuto; s.trLang = item.sentences[i].trLang; });
    if (trChanged && !$('#player').hidden) rebuildLyrics();
    cur.wordsPending = item.wordsPending;
    estCache.clear(); lit = { line: -1, word: -2, after: false };
    updateWords();
  }
  if (!$('#home').hidden) renderHome();
});
backend.onPhone((st) => { phone = st; if (pdlg.open) renderPhone(); });
async function start() {
  try { items = await backend.list(); } catch (e) {
    if (e.message === 'LOCKED') { showLock(); return; }
    throw e;
  }
  $('#lock').hidden = true; $('#home').hidden = false;
  if (IS_APP) { try { vocabItems = await backend.vocabList(); } catch { vocabItems = []; } }
  syncPlayState();
  applySettings();
  renderHome();
}
function showLock(msg) {
  $('#home').hidden = true; $('#lock').hidden = false;
  $('#lockCover').setAttribute('style', coverStyle('lock'));
  $('#lockCover').innerHTML = icon('lock');
  $('#lockMsg').innerHTML = msg ? esc(msg) : '&nbsp;';
  $('#lockPass').focus();
}
$('#lockForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const pass = $('#lockPass').value;
  if (!pass) return;
  $('#lockBtn').disabled = true; $('#lockMsg').className = 'jg-muted'; $('#lockMsg').textContent = '正在验证…';
  try {
    items = await backend.list(pass);
    $('#lockPass').value = '';
    $('#lockMsg').className = 'err';
    start();
  } catch {
    $('#lockMsg').className = 'err'; $('#lockMsg').textContent = '口令不对，请再试一次。';
  }
  $('#lockBtn').disabled = false;
});
start();
