/* ルーティング（#/画面/引数）と共通イベント */
function route() {
  const [name = 'home', arg] = location.hash.replace(/^#\/?/, '').split('/');
  const key = PAGES[name] ? name : 'home';
  if ($('#delivery-modal').open) $('#delivery-modal').close();
  $('#toast').classList.remove('show');
  renderNav(key);
  const main = $('#main');
  main.className = 'main p-' + key;
  const title = PAGES[key](main, arg);
  document.title = `${title}｜L Message プロトタイプ`;
  window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-stub]');
  if (s) { e.preventDefault(); toast(s.dataset.stub); return; }
  if (e.target.closest('[data-modal]')) { $('#delivery-modal').showModal(); return; }
  if (e.target.closest('[data-close]') || e.target.id === 'delivery-modal') { $('#delivery-modal').close(); return; }
  /* 同じURLへのリンクでも画面を初期状態に戻す */
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});
window.addEventListener('hashchange', route);
renderTop();
renderModal();
route();
