/* 共通：アイコン・ナビ・上部バー・トースト・配信数モーダル */
const $ = (s, el = document) => el.querySelector(s);
const PATHS = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  chat: '<path d="M12 4a8 8 0 1 1-3.6 15.2L4 20l1-4.1A8 8 0 0 1 12 4z"/>',
  dots: '<path d="M12 4a8 8 0 1 1-3.6 15.2L4 20l1-4.1A8 8 0 0 1 12 4z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  send: '<path d="M21 3L3 10l7 4 4 7zM10 14L21 3"/>',
  step: '<path d="M3 15h6v6H3zM9 9h6v6H9zM15 3h6v6h-6z"/>',
  greet: '<circle cx="10" cy="8" r="4"/><path d="M4 20c0-4 3-6 6-6s6 2 6 6M18 8v6M15 11h6"/>',
  menu: '<path d="M4 5h16v14H4zM4 11h16M12 11v8"/>',
  form: '<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"/>',
  horn: '<path d="M4 10v4h3l8 5V5l-8 5zM19 9v6"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2"/>',
  data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3"/>',
  cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  bag: '<path d="M5 8h14l-1 13H6zM9 10V6a3 3 0 0 1 6 0v4"/>',
  chart: '<path d="M4 4v16h16M9 16v-4M13 16V8M17 16v-6"/>',
  tool: '<path d="M15 4a5 5 0 0 0-5 7l-6 6 3 3 6-6a5 5 0 0 0 7-5l-3 2-3-3z"/>',
  right: '<path d="M9 5l7 7-7 7"/>', left: '<path d="M15 5l-7 7 7 7"/>', down: '<path d="M6 9l6 6 6-6"/>',
  spark: '<path d="M10 5l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 3v4M17 5h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"/>',
  card: '<path d="M3 6h18v12H3zM3 10h18M7 15h3"/>',
  warn: '<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',
  ban: '<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>',
  hand: '<path d="M7 12V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7V5a1.5 1.5 0 0 1 3 0v8-3a1.5 1.5 0 0 1 3 0v5a6 6 0 0 1-6 6c-4 0-5-2-9-8 1-1.5 2.500-.8 3 1z"/>',
  plusc: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
  yen: '<path d="M6 4l6 8 6-8M12 12v8M7 13h10M7 16h10"/>',
  move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3z"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', eye: '<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>',
  play: '<circle cx="12" cy="12" r="8"/><path d="M10 8.500l5 3.500-5 3.500z"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6M18 14c2 1 3 3 3 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-5 3-7 7-7s7 2 7 7"/>',
  sheet: '<path d="M5 3h14v18H5zM5 9h14M5 15h14M12 9v12"/>', dl: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  check: '<path d="M5 12l5 5L20 7"/>', img: '<path d="M4 5h16v14H4zM4 16l5-4 4 3 3-2 4 3"/><circle cx="9" cy="9" r="1"/>',
  copy: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>', grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', book: '<path d="M4 5h7l1 1 1-1h7v14h-7l-1 1-1-1H4zM12 6v14"/>',
  mark: '<path d="M7 4h10v16l-5-4-5 4z"/>', link: '<path d="M10 8H8a4 4 0 0 0 0 8h2M14 8h2a4 4 0 0 1 0 8h-2M9 12h6"/>',
  tag: '<path d="M4 4h8l8 8-8 8-8-8zM8 8h.01"/>', clip: '<path d="M8 12l6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l8-8"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>', smile: '<circle cx="12" cy="12" r="8"/><path d="M9 14c1.500 2 4.500 2 6 0M9 10h.01M15 10h.01"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="17" r="2"/>',
  sort: '<path d="M7 4v16M4 17l3 3 3-3M13 6h4M13 12h6M13 18h8"/>',
};
const ic = (n, s = 18) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[n]}</svg>`;

/* 省略ボタン：data-stub を持つ要素はすべてトーストで「省略」と伝える */
const stub = (label, html = label, cls = 'btn') =>
  `<button type="button" class="${cls}" data-stub="${label}" title="${label}（プロトタイプでは省略）">${html}</button>`;

const avatar = (name, cls = '') => `<span class="avatar ${cls}" aria-hidden="true">${name[0]}</span>`;
const stateBadge = id => `<span class="state s-${id}"><i></i>${DB.STATES.find(s => s.id === id).name}</span>`;
const stepBadge = s => `<span class="live ${{ '配信中': 'on', '停止中': 'off', '下書き': 'draft' }[s]}"><i></i>${s}</span>`;

const BADGES = {
  new: '<span class="pbadge">新規提案</span>',
  tidy: '<span class="pbadge">整理提案</span>',
  existing: `<span class="pbadge ex">${ic('info', 14)}既存画面（簡略再現）</span>`,
};
const head = (title, badge, extra = '') =>
  `<div class="phead"><h1>${title}</h1>${BADGES[badge] || badge}${extra}<a class="btn back" href="#/home">${ic('left', 16)}ホームへ戻る</a></div>`;
const note = html => `<div class="note">${ic('info')}<p>${html}</p></div>`;
const folderPane = n => `<section class="card folder">
  ${stub('フォルダ追加', '＋ フォルダ追加')}${stub('フォルダの並べ替え', ic('move', 16) + '並べ替え')}
  <div class="fitem">${ic('folder', 16)}<b>未分類</b><span>${n}件</span></div>
  ${stub('フォルダを非表示')}</section>`;

/* ---------- ナビ ---------- */
const NAV = [
  ['ホーム', [['home', 'ホーム', 'home']]],
  ['メッセージ関連', [['chat', '1:1チャット', 'chat', 1], ['file', 'テンプレート'], ['send', 'メッセージ配信', 'message'], ['step', 'ステップ配信', 'step'], ['greet', 'あいさつメッセージ', null, 1]]],
  ['よく使われる機能', [['menu', 'リッチメニュー'], ['form', 'フォーム作成', 'form'], ['horn', '自動応答'], ['qr', 'QRコードアクション'], ['data', 'データ管理', 'friends', 1]]],
  ['その他の機能', [['cal', '予約管理', 'reserve', 1], ['bag', '商品販売', 'product'], ['chart', 'データ分析', null, 1], ['tool', '便利ツール', null, 1]]],
];
function renderNav(cur) {
  $('#side').innerHTML = `<a class="logo" href="#/home"><span>${ic('chat', 18)}</span>L Message</a><nav aria-label="メインメニュー">` + NAV.map(([g, items]) =>
    `<h2>${g}</h2>` + items.map(([icon, label, route, arrow]) => {
      const inner = `${ic(icon)}<span>${label}</span>${route === 'chat' ? `<em aria-label="未確認${DB.unread.length}件">${DB.unread.length}</em>` : ''}${arrow ? ic('right', 14) : ''}`;
      if (!route) return stub(label, inner, 'nav');
      const on = route === cur;
      const sub = on && route === 'friends' ? '<a class="nav sub" href="#/friends" aria-current="page">友だちリスト</a>' : '';
      return `<a class="nav${on ? ' on' : ''}" href="#/${route}"${on && !sub ? ' aria-current="page"' : ''}${route === 'friends' ? ' title="データ管理：友だちリスト"' : ''}>${inner}</a>${sub}`;
    }).join('')).join('') + '</nav>';
}
function renderTop() {
  $('#top').innerHTML = `${stub('アカウント切り替え', avatar('サンプル') + 'サンプルサロン' + ic('down', 16), 'btn acct')}
    ${stub('QRコード', ic('qr'), 'btn round')}<span class="grow"></span>
    ${stub('アップグレード', ic('spark') + 'アップグレード', 'btn upg')}
    <button type="button" class="tool" data-modal>${ic('dots', 20)}配信数</button>
    ${stub('サポート', ic('help', 20) + 'サポート', 'tool')}
    ${stub('お知らせ', ic('bell', 20) + 'お知らせ<i class="reddot"></i>', 'tool')}
    ${stub('ユーザーメニュー', avatar('担当', 'gray') + '担当スタッフ' + ic('down', 16), 'btn acct')}`;
}

/* ---------- 配信数モーダル ---------- */
function renderModal() {
  const q = DB.quota;
  const bar = (label, d, cls, desc) => {
    const left = d.max - d.used, p = (d.used / d.max * 100).toFixed(1);
    return `<div class="quota ${cls}"><div class="qh"><b>${label}</b><span>残り <strong>${left}</strong> 通 ／ 上限 ${d.max.toLocaleString()} 通</span></div>
      <div class="bar" role="img" aria-label="使用済み${p}%"><i style="width:${p}%"></i></div><p>使用済み ${d.used}通（${p}%）。${desc}</p></div>`;
  };
  const left = q.lme.max - q.lme.used;
  $('#delivery-modal').innerHTML = `<div class="mbox"><div class="mh"><h2 id="modal-title">今月の配信数</h2><button type="button" class="iconbtn" data-close aria-label="閉じる">${ic('x', 20)}</button></div>
    <p class="lead">エルメ配信数とLINE公式アカウント配信数は、数え方が異なります。両方の残量と月末までの見込みをまとめて確認できます。</p>
    ${bar('エルメ配信数', q.lme, 'warn', '一斉配信・ステップ配信・リマインドなど、エルメから送るすべてのメッセージが対象です。')}
    ${bar('LINE公式アカウント配信数', q.line, '', 'LINE公式アカウント側で数えられる配信が対象です。')}
    <div class="malert">${ic('warn', 20)}<p><b>このペースだと、月末前に上限へ届きます。</b><br>今日18:00の一斉配信（${DB.broadcastCount}通）と、今後のリマインド・ステップ配信を合わせると、月末までに約${q.forecast}通の見込みです。残り${left}通では不足するため、配信対象を絞るか、プランの見直しをご検討ください。</p></div>
    <div class="mf"><a class="btn" href="#/message">今日の配信を確認する</a><button type="button" class="btn main" data-close>閉じる</button></div></div>`;
}

let toastTimer;
function toast(label) {
  const t = $('#toast');
  t.textContent = `「${label}」はプロトタイプでは省略しています（実際には動作しません）`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}
const PAGES = {};
