/* 提案・整理する画面：ホーム／友だちリスト／ステップ配信／フォーム作成 */

/* ---------- ホーム ---------- */
PAGES.home = main => {
  const { unread, reservations: rs, course, forms, quota, STATES, numbers, sales, friends, steps } = DB;
  const total = friends.length, left = quota.lme.max - quota.lme.used, fail = course.failed[0], form = forms.find(f => f.fresh);
  const row = (href, icon, tone, title, sub, right, rsub) => `<${href ? `a href="${href}"` : 'button type="button" data-modal'} class="todo">
    <span class="tico ${tone}">${ic(icon, 20)}</span><span class="tmain"><b>${title}</b><small>${sub}</small></span>
    <span class="tside">${right}<small>${rsub}</small></span>${ic('right', 16)}</${href ? 'a' : 'button'}>`;
  const g = s => `<span class="gname">${s}</span>`;
  const shown = rs.slice(0, 3);
  const urgent = [
    ...unread.map(c => row(`#/chat/${c.id}`, 'chat', 'red', `${g(c.name)} さんからチャット`, `「${c.text}」 ・ ${c.topic}`, `<b class="red">${c.waitLabel}</b>`, '未確認')),
    row('#/product/sub', 'card', 'red', `${g(fail.name)} さんの継続コース決済が失敗`, `月額 ¥5,500 ・ 昨日${fail.date}に決済エラー。再案内が必要です`, '<b class="red">昨日発生</b>', '商品販売'),
  ];
  const books = shown.map(r => row('#/reserve', 'cal', 'green', `${r.time} ${g(r.name)} さん ・ ${r.course}`, `担当：${r.staff} ・ ${r.note}`, `<span class="chip ${r.flag ? 'warn' : 'ok'}">${r.flag || '来店予定'}</span>`, `所要 ${r.min}分`));
  const formRow = row('#/form', 'form', 'amber', `${form.name}の新着回答が ${g(form.fresh + '件')}`, 'うち1件にアレルギーの記載があります。来店前に確認してください', '<b>本日中</b>', 'フォーム作成');
  const limit = row(null, 'warn', 'blue', '配信数が上限に近づいています', `エルメ配信数の残り ${left}通。今日18:00の一斉配信で${DB.broadcastCount}通を使います`, `<span class="chip info">残り${left}通</span>`, 'クリックで詳細');
  const nTodo = urgent.length + books.length + 2;

  const s = steps[0], s2 = steps[1];
  const up = {
    today: [
      ['10:00', 'g', '予約リマインド', '予約管理', `明日12/28に来店予定の${DB.remindToday}名へ ・ 予約の確認と来店前の案内`, DB.remindToday, '#/reserve'],
      ['12:00', 'b', `ステップ配信「${s.name}」${s.next.no}通目`, 'ステップ配信', `12/20に来店した${s.next.n}名へ ・ ホームケアの案内と次回予約のご提案`, s.next.n, '#/step/after'],
      ['18:00', 'y', `一斉配信「${DB.broadcasts[0].title}」`, 'メッセージ配信', `直近90日に来店・反応があった${DB.broadcastCount}名へ ・ 12/30〜1/3は休業のお知らせ`, DB.broadcastCount, '#/message'],
    ],
    tomorrow: [
      ['10:00', 'g', '予約リマインド', '予約管理', `明後日12/29に来店予定の${DB.remindTomorrow}名へ ・ 予約の確認と来店前の案内`, DB.remindTomorrow, '#/reserve'],
      ['12:00', 'b', `ステップ配信「${s.name}」1通目`, 'ステップ配信', s.list[0].title, s.list[0].n, '#/step/after'],
      ['12:00', 'b', `ステップ配信「${s.name}」2通目`, 'ステップ配信', s.list[1].title, s.list[1].n, '#/step/after'],
      ['12:00', 'b', `ステップ配信「${s2.name}」${s2.next.no}通目`, 'ステップ配信', s2.next.title, s2.next.n, '#/step/first'],
    ],
  };
  const upHtml = k => up[k].map(([t, c, title, tag, sub, n, href]) => `<a class="ev ${c}" href="${href}"><time>${t}</time><i class="dot"></i>
    <span class="tmain"><b>${title}</b><span class="chip ${{ g: 'ok', b: 'info', y: 'warn' }[c]}">${tag}</span><small>${sub}</small></span><span class="num"><b>${n}</b> 名へ</span>${ic('right', 16)}</a>`).join('');

  const max = Math.max(...sales), min = Math.min(...sales);
  const pts = sales.map((v, i) => [4 + i * 18, 36 - (v - min) / (max - min) * 30]);
  const spark = `<svg width="118" height="42" viewBox="0 0 118 42" role="img" aria-label="直近7日の売上推移"><polyline points="${pts.map(p => p.join()).join(' ')}" fill="none" stroke="#08bf5a" stroke-width="2"/><circle cx="${pts[6][0]}" cy="${pts[6][1]}" r="3.500" fill="#23814d"/></svg>`;
  const numHtml = k => [['added', 'plusc', '友だち追加', '名'], ['blocked', 'ban', 'ブロック', '名'], ['answers', 'form', 'フォーム回答', '件'], ['booked', 'cal', '予約（新規受付）', '件'], ['sales', 'yen', '売上', '']].map(([id, icon, label, unit]) => {
    const [v, d, cls] = numbers[k][id];
    return `<div class="kpi ${cls} ${id}"><span>${ic(icon, 16)}${label}</span><div><strong>${v}</strong> ${unit}</div><small>${cls === 'alert' ? ic('warn', 14) : ''}${d}</small>${id === 'sales' ? spark : ''}</div>`;
  }).join('');

  main.innerHTML = `<div class="phead"><h1>ホーム</h1>${BADGES.new}<span class="sub">${DB.NOW.label}</span></div>
  <section class="hero"><h2>おはようございます。今日やることが、ここで分かります。</h2><p>顧客が今どういう状態で、次に何を受け取るのかを、機能を開いて回らなくても確認できます。</p>
    <div><a href="#/chat"><b>${unread.length}件</b>未確認チャット</a><a href="#/reserve"><b>${rs.length}件</b>今日の予約</a><a href="#/friends/follow"><b>${DB.stateCount('follow')}名</b>フォローが必要な顧客</a></div></section>
  <div class="cols"><div>
    <section class="card pad"><h2>今日の要対応 <span class="chip bad">対応が必要 ${nTodo}件</span></h2>
      <p class="desc">各機能に散らばっていた「対応が必要なもの」を、優先順に集約しました。クリックすると該当する既存ページへ移動します。</p>
      <h3 class="lv r">今すぐ対応</h3>${urgent.join('')}
      <h3 class="lv y">今日中に対応</h3>${books.join('')}
      <p class="more">今日の予約は全${rs.length}件です。ここでは直近${shown.length}件を表示しています。<a href="#/reserve">残り${rs.length - shown.length}件を予約管理で見る${ic('right', 14)}</a></p>
      ${formRow}<h3 class="lv b">確認</h3>${limit}</section>
    <section class="card pad"><div class="ch"><h2>これから届くもの</h2><div class="seg" data-seg="up"><button type="button" data-k="today" aria-pressed="true">今日</button><button type="button" data-k="tomorrow" aria-pressed="false">明日</button></div></div>
      <p class="desc">予約リマインド・ステップ配信・一斉配信など、顧客に届く予定を時系列で表示します。自動化が動いているかを一目で確認できます。</p>
      <div id="up">${upHtml('today')}</div></section>
  </div><div>
    <section class="card pad"><h2>顧客の状態</h2><p class="desc">タグ・予約・購入・対応ステータスから、顧客の「今」を5つの状態で表示します。クリックすると、その状態で絞り込んだ友だちリストが開きます。</p>
      ${STATES.map(st => { const n = DB.stateCount(st.id), p = Math.round(n / total * 100);
        return `<a class="cst s-${st.id}" href="#/friends/${st.id}"><i class="sq"></i><span class="tmain"><b>${st.name}</b><small>${st.desc}</small><span class="bar"><i style="width:${p}%"></i></span></span><span class="num"><b>${n}</b> 名<small>${p}%</small></span>${ic('right', 16)}</a>`; }).join('')}
      <div class="total"><span>友だち合計（有効）</span><b>${total}名</b></div>
      <p class="hint">1人の顧客は1つの主状態だけに表示されます。未対応や決済失敗がある場合は「フォロー必要」を最優先にします。</p></section>
    <section class="card pad"><div class="ch"><h2>数字の変化</h2><div class="seg" data-seg="num"><button type="button" data-k="today" aria-pressed="true">今日</button><button type="button" data-k="week" aria-pressed="false">今週</button></div></div>
      <div id="num" class="kpis">${numHtml('today')}</div><a class="morelink" href="#/friends">友だちリストで詳しく見る${ic('right', 14)}</a></section>
  </div></div>
  <section class="card pad news"><h2>お知らせ</h2>${DB.news.map(([d, n, t]) => stub(t, `<time>${d}</time>${n ? '<em>NEW</em>' : ''}<span>${t}</span>${ic('right', 14)}`, 'nrow')).join('')}</section>`;
  main.querySelectorAll('.seg').forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (seg.dataset.seg === 'up') $('#up').innerHTML = upHtml(b.dataset.k); else $('#num').innerHTML = numHtml(b.dataset.k);
  }));
  return 'ホーム';
};

/* ---------- 友だちリスト ---------- */
PAGES.friends = (main, arg) => {
  const PER = 20;
  const st = { state: DB.STATES.find(s => s.id === arg) || null, q: '', page: 0, sort: 'last', dir: -1 };
  main.innerHTML = `${head('友だちリスト', 'existing')}
  ${note('<b>ホームからの遷移先です。</b>ホームの「顧客の状態」をクリックすると、その状態で絞り込まれた状態で開きます。一覧では「システム表示名」「メールアドレス」の代わりに、顧客の状態・次に受け取るもの・対応ステータスを表示します。')}
  <section class="card pad"><div class="bar1"><label class="search"><input id="q" type="search" placeholder="友だち名・システム表示名" aria-label="友だち名・システム表示名で検索">${ic('search', 16)}</label>
    ${stub('絞込み', '絞込み', 'btn blue')}<span class="grow"></span>${stub('非表示中の友だち', '非表示中の友だち', 'btn grayf')}${stub('ブロックされた友だち', ic('ban', 16) + 'ブロックされた友だち', 'btn redf')}${stub('ブロックした友だち', ic('hand', 16) + 'ブロックした友だち', 'btn redo')}</div>
    <div class="result"><span id="res" aria-live="polite"></span><button type="button" class="btn grayf" id="clear">クリア</button></div>
    <table class="tbl green ftbl"><colgroup><col style="width:8%"><col style="width:14.5%"><col style="width:13.5%"><col style="width:17.5%"><col style="width:10.5%"><col style="width:12%"><col style="width:11.5%"><col style="width:12.5%"></colgroup>
      <thead><tr><th><label class="all">全選択<input type="checkbox" id="all"></label></th><th>LINE登録名</th><th>顧客の状態</th><th>次に受け取るもの</th><th>対応ステータス</th><th><button type="button" data-sort="last"></button></th><th>ステップ配信状況</th><th><button type="button" data-sort="added"></button></th></tr></thead><tbody id="rows"></tbody></table>
    <div class="pager"><div><button type="button" id="prev" aria-label="前のページ">${ic('left', 16)}</button><button type="button" id="next" aria-label="次のページ">${ic('right', 16)}</button></div><span id="range"></span></div>
  </section>`;
  const order = { '未確認': 0, '対応中': 1, '対応済み': 2 };
  const draw = () => {
    const q = st.q.replace(/\s/g, '');
    const list = DB.friends.filter(f => (!st.state || f.state === st.state.id) && (!q || (f.name + f.sys).replace(/\s/g, '').includes(q)))
      .sort((a, b) => st.dir * a[st.sort].localeCompare(b[st.sort]) || order[a.status] - order[b.status]);
    const page = list.slice(st.page * PER, (st.page + 1) * PER);
    $('#res').innerHTML = `検索結果：<b>${list.length}人</b>${st.state ? `<span class="cond">顧客の状態：${stateBadge(st.state.id)}</span>` : ''}`;
    $('#rows').innerHTML = page.map(f => `<tr><td><input type="checkbox" aria-label="${f.name}を選択"></td><td><span class="who">${avatar(f.name)}${stub(f.name + ' の詳細', f.name, 'tlink')}</span></td><td>${stateBadge(f.state)}</td>
      <td>${f.next || '<span class="mute">予定なし</span>'}</td><td><span class="stt ${{ '未確認': 'un', '対応中': 'ing', '対応済み': '' }[f.status]}">${f.status}</span></td><td>${f.last}</td><td>${f.step ? '<b class="gr">配信中</b>' : '停止中'}</td><td>${f.added}</td></tr>`).join('') || '<tr><td colspan="8" class="none">該当する友だちはいません</td></tr>';
    $('#range').textContent = list.length ? `${list.length}人中 ${st.page * PER + 1} - ${st.page * PER + page.length}人目を表示中` : '0人';
    $('#prev').disabled = !st.page; $('#next').disabled = (st.page + 1) * PER >= list.length;
    main.querySelectorAll('[data-sort]').forEach(b => { const on = b.dataset.sort === st.sort; b.textContent = { last: '最新メッセージ', added: '友だち追加日時' }[b.dataset.sort] + (on ? (st.dir < 0 ? ' ▼' : ' ▲') : ' ↕'); });
    $('#all').checked = false;
  };
  $('#q').addEventListener('input', e => { st.q = e.target.value; st.page = 0; draw(); });
  $('#clear').addEventListener('click', () => { if (st.state) location.hash = '#/friends'; else { st.q = $('#q').value = ''; st.page = 0; draw(); } });
  $('#prev').addEventListener('click', () => { st.page--; draw(); });
  $('#next').addEventListener('click', () => { st.page++; draw(); });
  $('#all').addEventListener('change', e => main.querySelectorAll('#rows input').forEach(c => { c.checked = e.target.checked; }));
  main.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => { st.dir = st.sort === b.dataset.sort ? -st.dir : -1; st.sort = b.dataset.sort; st.page = 0; draw(); }));
  draw();
  return '友だちリスト';
};

/* ---------- ステップ配信 ---------- */
PAGES.step = (main, arg) => {
  const s = DB.steps.find(x => x.id === arg);
  return s ? stepDetail(main, s) : stepList(main);
};
function stepList(main) {
  main.innerHTML = `${head('ステップ配信', 'tidy')}
  ${note('<b>整理のポイント：</b>使える機能はそのままに、一覧で「配信中かどうか・誰が対象か・次にいつ何が届くか」が分かるよう列を整理しました。管理名または「編集」から詳細を開けます。')}
  <section class="card about">ステップ配信とは、友だちに対し事前に準備したメッセージを、設定した順番と間隔で自動的に配信する機能です。</section>
  <div class="split">${folderPane(DB.steps.length)}<section class="card pad">
    <div class="bar1">${stub('新規作成', '＋ 新規作成', 'btn blue')}${stub('並べ替え', ic('move', 16) + '並べ替え')}<span class="grow"></span><label class="search"><input id="q" type="search" placeholder="管理名・配信対象で検索" aria-label="管理名・配信対象で検索">${ic('search', 16)}</label></div>
    <table class="tbl stbl"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:18%"><col style="width:19%"><col style="width:8%"><col style="width:8%"><col style="width:8%"><col style="width:17%"></colgroup>
    <thead><tr><th><input type="checkbox" aria-label="すべて選択"></th><th>管理名</th><th>配信対象</th><th>次に届くもの</th><th>購読中</th><th>途中終了</th><th>読了済</th><th>操作</th></tr></thead><tbody id="rows"></tbody></table>
    <div class="foot">${stub('一括フォルダ変更', ic('folder', 16) + '一括フォルダ変更')}${stub('一括削除', ic('trash', 16) + '一括削除', 'btn dim')}<span class="grow"></span><span id="cnt"></span><select aria-label="表示件数"><option>10/page</option></select></div></section></div>`;
  const draw = q => {
    const list = DB.steps.filter(s => (s.name + s.target).includes(q));
    const cell = (n, l) => `<td><b>${n}人</b><br>${stub(l + 'の友だちを表示', '表示', 'btn xs')}</td>`;
    $('#rows').innerHTML = list.map(s => `<tr><td><input type="checkbox" aria-label="${s.name}を選択"></td><td><a class="tlink" href="#/step/${s.id}">${s.name}</a><br>${stepBadge(s.status)}</td>
      <td>${s.target}<small>${s.trigger}</small></td><td>${s.next ? `<b>${s.next.when}</b><small>${s.next.no}通目「${s.next.title}」・ ${s.next.n}人へ</small>` : s.status === '停止中' ? '<b class="mute">停止中</b><small>次回配信はありません</small>' : '—<small>下書きのため未配信</small>'}</td>
      ${cell(s.subs, '購読中')}${cell(s.stopped, '途中終了')}${cell(s.done, '読了済')}
      <td><div class="ops"><a class="btn edit" href="#/step/${s.id}">${ic('pen', 14)}編集</a>${stub('その他の操作', '…', 'btn dots')}${stub('一括プレビュー', ic('eye', 16) + '一括プレビュー', 'alink')}</div></td></tr>`).join('') || '<tr><td colspan="8" class="none">該当するステップ配信はありません</td></tr>';
    $('#cnt').textContent = `全${DB.steps.length}件中 ${list.length}件を表示`;
  };
  $('#q').addEventListener('input', e => draw(e.target.value.trim()));
  draw('');
  return 'ステップ配信';
}
function stepDetail(main, s) {
  const box = (l, v, sub = '', cls = '') => `<div class="sum ${cls}"><span>${l}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  main.innerHTML = `${head(s.name, stepBadge(s.status))}
  ${note('<b>整理のポイント：</b>上部の要約で「誰に・全何通・次はいつ届くか」を確認でき、ステップは上から順に縦のタイムラインで追えます。追加ボタンは「次のステップを追加」1つに統一しました。')}
  <section class="card pad"><div class="two"><label class="fld"><span>管理名<em>${s.name.length}/20</em></span><input value="${s.name}" readonly></label><label class="fld"><span>フォルダ</span><select><option>未分類</option></select></label></div>
    <div class="sums">${box('状態', stepBadge(s.status))}${box('配信対象', s.target + ' ' + stub('配信対象の変更', '［変更］', 'alink'))}${box('開始のきっかけ', s.trigger)}
      ${box('全体', `全${s.list.length}通`)}${box('現在購読中', s.subs + '人', `途中終了 ${s.stopped}人 ・ 読了済 ${s.done}人`)}${s.next ? box('次回配信', s.next.when, `${s.next.no}通目「${s.next.title}」・ ${s.next.n}人へ`, 'hot') : box('次回配信', 'なし', s.status + 'のため配信されません')}</div>
    <div class="testrow"><b>テスト送信先：未登録</b>${stub('テスト送信先の登録', '［登録する］', 'alink')}<small>自分のLINEへ試し送信して、届き方を確認するための宛先です。</small><a class="alink" href="#/step">ステップ配信一覧へ戻る</a></div></section>
  <div class="bar1">${stub('一括プレビュー', ic('eye', 16) + '一括プレビュー', 'btn bluo')}<span class="grow"></span><label class="inl">表示件数：<select><option>50件</option></select></label>${stub('一括操作', '一括操作 ▸')}</div>
  <ol class="tl">${s.list.map((m, i) => { const hot = s.next && s.next.no === i + 1; return `<li class="${hot ? 'hot' : ''}"><span class="no">${i + 1}</span><section class="card">
    <div class="tlh"><div><h2>${ic('clock', 16)}${i + 1}通目 ・ ${m.timing}${hot ? '<span class="chip ok">次に届く</span>' : ''}</h2><small>${m.sub}</small></div><span class="recv">${ic('users', 16)}この通を受け取る予定 <b>${m.n}人</b></span>${stub('プレビュー', ic('play'), 'btn play')}${stub('その他の操作', '…', 'btn dots')}</div>
    <div class="msg">${ic('chat')}<div><b>${m.title}</b><p>${m.body}</p></div></div>
    <div class="bar1">${stub('メッセージの追加', '＋ メッセージ', 'btn bluo')}${stub('テンプレートの追加', '＋ テンプレート', 'btn bluo')}</div>
    <div class="act"><b>配信後のアクション</b><small>タグ付け・ステータス変更など、この通を送ったあとに自動で実行されます</small><span>${m.action ? `<b class="gr">${m.action}</b>` : '未設定'}${stub('配信後のアクションの設定', '［設定］', 'alink')}</span></div></section></li>`; }).join('')}</ol>
  ${stub('次のステップを追加', '＋次のステップを追加', 'addstep')}<a class="btn" href="#/step">戻る</a>`;
  return s.name;
}

/* ---------- フォーム作成 ---------- */
PAGES.form = (main, arg) => {
  const f = DB.forms.find(x => x.id === arg);
  return f ? formEdit(main, f) : formList(main);
};
const typeBadge = t => `<span class="chip ${t === '分岐' ? 'branch' : 'info'}">${t}</span>`;
function formList(main) {
  main.innerHTML = `${head('フォーム作成', 'tidy')}
  ${note('<b>整理のポイント：</b>使える機能はそのままに、横スクロールしなくても「公開状態・管理名・回答情報（新着）」が先に見えるよう列を整理しました。作成日・最終編集日とテスト送信先は管理名の下に小さく表示しています。管理名をクリックすると編集画面が開きます。')}
  <div class="split">${folderPane(DB.forms.length)}<section class="card pad">
    <div class="bar1">${stub('新規作成', '＋ 新規作成', 'btn blue')}${stub('並べ替え', ic('move', 16) + '並べ替え')}<label class="inl"><b>並び替え：</b><select id="sort">${DB.formSorts.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label><span class="grow"></span>${stub('未連携（スプレッドシート連携）', ic('sheet', 16) + '未連携')}${stub('検索', ic('search'), 'btn play')}</div>
    <p class="typewarn">${ic('info', 16)}タイプ（シンプル／分岐）は作成後に変更できません</p>
    <table class="tbl ftable"><colgroup><col style="width:5%"><col style="width:10%"><col style="width:38%"><col style="width:22%"><col style="width:20%"><col style="width:5%"></colgroup>
    <thead><tr><th><input type="checkbox" aria-label="すべて選択"></th><th>公開状態</th><th>管理名</th><th>回答情報</th><th>配信用URL</th><th></th></tr></thead><tbody id="rows"></tbody></table>
    <div class="foot">${stub('一括フォルダ変更', ic('folder', 16) + '一括フォルダ変更')}${stub('一括削除', ic('trash', 16) + '一括削除', 'btn dim')}${stub('削除したフォーム', '削除したフォーム', 'tlink')}<span class="grow"></span><span>全${DB.forms.length}件中 ${DB.forms.length}件を表示</span></div></section></div>`;
  const draw = key => {
    $('#rows').innerHTML = DB.forms.slice().sort(DB.formSorts.find(s => s[0] === key)[2]).map(f => `<tr class="${f.fresh ? 'fresh' : ''}" data-id="${f.id}"><td><input type="checkbox" aria-label="${f.name}を選択"></td>
      <td>${stub('公開状態の切り替え', `<span class="tgl ${f.open ? 'on' : ''}"></span>${f.open ? '公開中' : '非公開'}`, 'tglb' + (f.open ? ' on' : ''))}</td>
      <td><a class="tlink" href="#/form/${f.id}">${f.name}</a> ${typeBadge(f.type)}<small>作成 ${f.created} ・ 最終編集 ${f.edited}</small><small>${f.test ? 'テスト送信先：登録済み' : '<b>テスト送信先：未登録</b>（自分のLINEへ試し送信する宛先）'}</small></td>
      <td><b>${f.answers}人</b>${f.fresh ? ` <span class="newb">新着 ${f.fresh}件</span>` : ''}<div class="mini">${stub('回答を表示', '表示', 'btn xs')}${stub('CSVダウンロード', ic('dl', 14) + 'CSV', 'btn xs')}</div></td>
      <td><div class="mini">${stub('URLを表示', 'URLを表示', 'btn sm')}${stub('プレビュー', ic('play'), 'btn play')}</div></td><td>${stub('その他の操作', '…', 'btn dots')}</td></tr>`).join('');
  };
  $('#sort').addEventListener('change', e => draw(e.target.value));
  draw('fresh');
  return 'フォーム作成';
}
function formEdit(main, f) {
  const TABS = ['フォーム編集', '共通デザイン設定', 'メッセージ・アクション設定', '診断コンテンツ', '各種設定'];
  const ACTS = [['回答完了メッセージを送信', '回答完了メッセージ', 'ご回答ありがとうございます。内容を確認のうえ、担当スタッフよりご連絡します。'], [`タグ「${f.tag}」を付与`, 'タグ付与', `回答した友だちにタグ「${f.tag}」を付けます。`], [`顧客の状態が「${f.toState}」になる`, '顧客の状態への反映', `回答した友だちの顧客の状態を「${f.toState}」に反映します。未対応・決済失敗がある場合は「フォロー必要」を優先します。`]];
  let tab = 0, item = 0, focus = -1;
  main.innerHTML = `<div id="fe">${head(f.name, 'tidy')}
  ${note('<b>整理のポイント：</b>設定が複数タブに散らばっていて全体像が見えないため、タブの下に「回答後に起こること」の要約を表示しました。各項目をクリックすると、設定しているタブへ移動します。')}
  <section class="card pad fhead"><div><h2>フォーム編集</h2><p><a href="#/form">フォーム一覧</a> &gt; フォーム編集</p></div><label class="fld"><span>管理名<em>${f.name.length}/50</em></span><input value="${f.name}" readonly></label><label class="fld"><span>フォルダ</span><select><option>未分類</option></select></label></section>
  <div class="tabs"><div role="tablist" aria-label="フォーム設定">${TABS.map((t, i) => `<button type="button" role="tab" data-tab="${i}">${t}</button>`).join('')}</div>${stub('送信用URL', '送信用URL' + ic('send', 16))}</div>
  <section class="card pad tabbody"><div class="after"><b>${ic('check', 16)}回答後に起こること</b>${ACTS.map((a, i) => `<button type="button" data-act="${i}">${ic('check', 14)}<b>${a[0]}</b><small>${TABS[2]}</small></button>`).join('')}<p>回答が送信されると、上記のことが自動で実行されます。クリックすると設定タブへ移動します。</p></div>
    <div id="panel" role="tabpanel"></div>
    <div class="foot">${stub('保存', '保存', 'btn bluo wide')}${stub('プレビュー', 'プレビュー', 'btn wide')}<span class="grow"></span><a class="tlink gray" href="#/form">フォーム一覧に戻る</a></div></section></div>`;
  const req = r => `<span class="req ${r ? 'on' : ''}">${r ? '必須' : '任意'}</span>`;
  const editor = () => {
    const [q, r, type, dest] = f.items[item];
    return `<div class="fedit"><div class="items">${stub('ヘッダー画像の設定', ic('img', 20) + '<span>ヘッダー画像　設定なし</span>', 'himg')}
      ${f.items.map((it, i) => `<button type="button" class="item" data-item="${i}" aria-pressed="${i === item}">${ic('grip', 16)}<b>${it[0]}</b>${req(it[1])}${ic('right', 14)}</button>`).join('')}
      ${stub('項目・装飾を追加', '＋ 項目・装飾を追加', 'btn bluo')}</div>
    <div class="setting"><section class="box"><header>${ic('user')}<h3>${type}</h3>${stub('必須／任意の切り替え', `<span class="${r ? 'req1' : ''}">必須</span><span class="${r ? '' : 'sel'}">任意</span>`, 'duo')}${stub('項目の複製', ic('copy'), 'btn play w')}${stub('項目の削除', ic('trash'), 'btn play w')}</header>
      <div><label class="fld"><span>質問文 <i>*</i><em>${q.length}/50</em></span><textarea rows="3" readonly>${q}</textarea></label>${stub('詳細な設定', '詳細な設定 ▾', 'tlink gray')}</div></section>
    <section class="box"><header>${ic('data')}<h3>回答をエルメ内の情報に連携</h3>${stub('記録する／記録しないの切り替え', '<span>記録しない</span><span class="ok">記録する</span>', 'duo')}</header>
      <div>${note(`この回答は、友だち情報の「<b>${dest}</b>」に保存されます。1:1チャットなどで、その顧客の情報として確認できます。`)}
      <label class="fld"><span>回答の記録先</span><select><option>すでに作成済みの友だち情報に回答を記録</option></select></label><label class="fld"><span>回答を記録する友だち情報を選択してください <i>*</i></span><select><option>${dest}</option></select></label>
      <label class="chk"><input type="checkbox" checked>すでに情報が登録されている場合、初めから入力された状態にする</label></div></section></div></div>`;
  };
  const draw = () => {
    main.querySelectorAll('[data-tab]').forEach((b, i) => b.setAttribute('aria-selected', i === tab));
    $('#panel').innerHTML = tab === 0 ? editor()
      : tab === 2 ? ACTS.map((a, i) => `<section class="box ${i === focus ? 'focus' : ''}"><header><h3>${a[1]}</h3>${stub(a[1] + 'の設定', '［設定］', 'alink')}</header><div>${a[2]}</div></section>`).join('')
      : `<div class="omit">${ic('info', 20)}<b>「${TABS[tab]}」の内容はプロトタイプでは省略しています</b><span>既存画面から変更はありません。</span></div>`;
  };
  $('#fe').addEventListener('click', e => {
    const t = e.target.closest('[data-tab],[data-act],[data-item]'); if (!t) return;
    if (t.dataset.tab) { tab = +t.dataset.tab; focus = -1; }
    else if (t.dataset.act) { tab = 2; focus = +t.dataset.act; }
    else item = +t.dataset.item;
    draw();
    if (t.dataset.item) $(`[data-item="${item}"]`).focus();
  });
  draw();
  return f.name;
}
