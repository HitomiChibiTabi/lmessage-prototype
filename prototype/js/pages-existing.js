/* 既存画面（簡略再現）：1:1チャット／メッセージ配信／予約管理／商品販売 */

PAGES.chat = (main, arg) => {
  const cur = DB.chats.find(c => c.id === arg) || DB.chats[0];
  const label = { action: 'アクション送信', out: 'サンプルサロン', in: '' };
  main.innerHTML = `${head('1:1チャット', 'existing')}
  <div class="chat"><div class="clist"><div class="card cfil">${stub('友だちの絞り込み', '全ての友だち（非表示除く）' + ic('right', 14), 'btn')}${stub('表示条件', ic('sliders'), 'btn play w')}</div>
    <div class="card cl"><label class="search"><input id="q" type="search" placeholder="LINE名 / システム表示名" aria-label="LINE名 / システム表示名で検索">${ic('search', 16)}</label><div id="cl"></div></div>
    <div class="card sender"><small>送信ユーザー名</small><div>${avatar('サンプル')}<span>サンプルサロン</span>${stub('送信ユーザーの設定', ic('gear'), 'iconbtn')}</div></div></div>
  <section class="card conv" aria-label="${cur.name}さんとの会話"><header>${stub('ブックマーク', ic('mark', 20), 'iconbtn')}${avatar(cur.name)}${stub(cur.name + ' の詳細', cur.name, 'tlink')}<span class="grow"></span>${stub('友だち情報', ic('card'), 'iconbtn')}${stub('リンク', ic('link'), 'iconbtn')}${stub('対応ステータスの変更', 'ステータスなし' + ic('right', 14), 'btn pill')}${stub('編集', ic('pen'), 'iconbtn')}</header>
    <div class="msgs">${cur.msgs.map(([k, t, body]) => `<div class="m ${k}">${label[k] ? `<small>${label[k]}</small>` : ''}<p>${body.replace(/\n/g, '<br>')}</p><time>${t}</time></div>`).join('')}</div>
    <footer>${stub('ファイル添付', ic('clip'), 'btn round')}${stub('テンプレート・アクション送信', ic('mail'), 'btn round gr1')}<label class="inp"><input placeholder="メッセージを入力してください" aria-label="メッセージ">${stub('絵文字', ic('smile'), 'iconbtn')}</label>${stub('メッセージ送信', ic('send', 20), 'iconbtn')}</footer></section>
  <div class="memo"><div class="mtabs">${[['data', '友だち情報'], ['card', '基本情報'], ['tag', 'タグ'], ['file', 'テンプレート']].map(([i, l]) => stub(l, ic(i), 'iconbtn')).join('')}<span class="iconbtn on" title="メモ">${ic('pen')}</span></div>
    <section class="card"><h2>メモ<span class="grow"></span>${stub('メモの作成', ic('pen', 16), 'btn play w')}${stub('メモの並べ替え', ic('sort', 16), 'btn play w')}</h2></section></div></div>`;
  const draw = q => {
    $('#cl').innerHTML = DB.chats.filter(c => (c.name + DB.friends.find(f => f.id === c.id).sys).replace(/\s/g, '').includes(q)).map(c => `<a class="ci ${c === cur ? 'on' : ''}" href="#/chat/${c.id}"${c === cur ? ' aria-current="true"' : ''}>${avatar(c.name)}<span><b>${c.name}</b><small>${c.msgs[c.msgs.length - 1][2].replace(/\n/g, ' ')}</small></span><span class="cr">${c.unread ? '<i class="undot" role="img" aria-label="未確認"></i>' : '<i></i>'}<time>${c.date}</time></span></a>`).join('') || '<p class="none">該当する友だちはいません</p>';
  };
  $('#q').addEventListener('input', e => draw(e.target.value.replace(/\s/g, '')));
  draw('');
  return '1:1チャット';
};

PAGES.message = main => {
  const b = DB.broadcasts;
  main.innerHTML = `${head('メッセージ配信', 'existing')}
  <div class="bar1"><p class="grow">通信状況により配信予定時間から5~15分遅れて配信される場合があります。</p>${stub('マニュアル', ic('book', 16) + 'マニュアル')}</div>
  <div class="utabs"><span class="on" aria-current="true">配信予約</span>${stub('下書き', '下書き', '')}${stub('配信履歴', '配信履歴', '')}</div>
  <section class="card pad"><div class="bar1">${stub('新規作成', '＋ 新規作成', 'btn blue')}${stub('全期間', '全期間')}${stub('年月の選択', '----年--月　' + ic('cal', 16))}<span class="grow">※ 配信日時5分前から配信内容の編集はできません。</span>${stub('一括削除', ic('trash', 16) + '一括削除', 'btn dim')}</div>
    <table class="tbl"><colgroup><col style="width:5%"><col style="width:18%"><col style="width:17%"><col style="width:19%"><col style="width:12%"><col style="width:12%"><col style="width:17%"></colgroup>
    <thead><tr><th><input type="checkbox" aria-label="すべて選択"></th><th>配信予定日時</th><th>管理用タイトル</th><th>配信先絞込み</th><th>配信数</th><th>送信者名</th><th>操作</th></tr></thead>
    <tbody>${b.map(m => `<tr><td><input type="checkbox" aria-label="${m.title}を選択"></td><td>${m.at}</td><td>${stub(m.title, m.title, 'tlink')}</td><td>${m.target}</td><td>${stub('配信先の一覧', m.n + '人（予定）', 'tlink')}</td><td>サンプルサロン</td><td><div class="mini">${stub('編集', ic('pen', 14) + '編集', 'btn edit')}${stub('プレビュー', ic('play'), 'btn play')}${stub('その他の操作', '…', 'btn dots')}</div></td></tr>`).join('')}</tbody></table>
    <p class="center">全${b.length}件中 1-${b.length}件を表示</p></section>`;
  return 'メッセージ配信';
};

PAGES.reserve = (main, arg) => arg === 'new' ? reserveNew(main) : reserveList(main);
function reserveList(main) {
  const rs = DB.reservations;
  const url = (l, v) => `<div class="url"><span>${l}</span><div><output>${v}</output>${stub(l + 'のコピー', ic('copy', 16), 'btn play w')}</div></div>`;
  const add = html => `<a class="btn blue" href="#/reserve/new">${html}</a>`;
  main.innerHTML = `${head('サロン・面談予約', 'existing')}
  <div class="bar1">${add('＋ 新規作成')}<select aria-label="カレンダーの選択"><option>全てのカレンダー</option></select><span class="mute">登録カレンダー数：1 / 2</span><span class="grow"></span>${stub('並び替え', ic('move', 16) + '並び替え')}</div>
  <div class="cals"><section class="card pad"><h2 class="calh">${ic('cal')}サロン予約</h2>
    <h3>本日の予約 <b>${rs.length}件</b><small>12/27（日）</small></h3>
    <table class="tbl"><colgroup><col style="width:16%"><col style="width:24%"><col style="width:28%"><col style="width:16%"><col style="width:16%"></colgroup><thead><tr><th>時間</th><th>顧客名</th><th>コース</th><th>担当</th><th>所要</th></tr></thead><tbody>${rs.map(r => `<tr><td><b>${r.time}</b></td><td>${r.name}</td><td>${r.course}</td><td>${r.staff}</td><td>${r.min}分</td></tr>`).join('')}</tbody></table>
    <p class="rem">予約リマインド：本日10:00 明日の予約 ${DB.remindToday}名へ ／ 明日10:00 明後日の予約 ${DB.remindTomorrow}名へ</p>
    ${url('予約ページURL', 'https://example.com/reserve/salon')}${url('予約履歴ページURL', 'https://example.com/reserve/history')}</section>
  <section class="card pad"><h2 class="calh">${ic('cal')}登録なし</h2>${add('＋ サロン・面談予約を新規作成')}${url('予約ページURL', '-')}${url('予約履歴ページURL', '-')}</section></div>`;
  return 'サロン・面談予約';
}
function reserveNew(main) {
  const ph = (t = '写真') => `<div class="ph">${ic('img', 20)}<span>${t}</span></div>`;
  const chips = a => `<div class="chips">${a.map(x => `<span>${x}</span>`).join('')}</div>`;
  const other = (a, t) => `<section class="card">${ph()}<div>${chips(a)}<p>${t}</p></div></section>`;
  main.innerHTML = `${head('予約の新規作成', 'existing')}
  <section class="card rnew">${ph('メイン写真')}<div class="rbody"><div><h2>サロン・面談予約</h2><p>出勤時間中であればいつでも受付可能な予約です。</p><div class="biz"><span>対応業種</span>${chips(['美容室', 'マッサージ', '整体', '対面営業', 'オンライン商談'])}</div>${stub('新規作成にすすむ', '新規作成にすすむ ▸', 'btn main big')}</div>
    <div class="phone" aria-hidden="true"><b>コースを選んでください</b>${['カット', 'カット＋カラー'].map((c, i) => `${ph()}<strong>${c}</strong><small>${['01時間00分', '02時間00分'][i]}</small><i>このコースを予約する</i>`).join('')}</div></div>
    <h2 class="center">他の業種・予約タイプはこちら</h2><div class="others">${other(['ヨガ・ピラティス', '料理教室'], '決まった時間枠だけ予約を受付したい')}${other(['各種イベント開催', 'セミナー申込み'], '開催日時が決まっている参加予約を受付したい')}</div>
    <a class="btn" href="#/reserve">戻る</a></section>`;
  return '予約の新規作成';
}

PAGES.product = (main, arg) => {
  const sub = arg === 'sub', c = DB.course, n = sub ? 1 : 0;
  main.innerHTML = `${head('商品一覧', 'existing')}
  <div class="gtabs"><span class="on" aria-current="true">商品一覧</span>${stub('販売履歴', '販売履歴', '')}${stub('各種設定', '各種設定', '')}</div>
  <div class="utabs"><a class="${sub ? '' : 'on'}" href="#/product"${sub ? '' : ' aria-current="page"'}>単品商品</a><a class="${sub ? 'on' : ''}" href="#/product/sub"${sub ? ' aria-current="page"' : ''}>継続商品</a><span class="grow"></span>${stub('本番環境／テスト環境の切り替え', '<span class="sel">本番環境</span><span>テスト環境</span>', 'duo env')}<label class="inl">表示設定<select><option>全て</option></select></label></div>
  <div class="split"><section class="card folder"><div class="fh"><b>フォルダ</b><span class="grow"></span>${stub('フォルダ追加', ic('plusc'), 'iconbtn')}${stub('フォルダの並べ替え', ic('sort'), 'iconbtn')}</div><div class="fitem"><b>未分類 (${n})</b></div></section>
  <section class="card pad"><div class="bar1">${stub('新規作成', '新規作成', 'btn blue')}<span class="grow"></span>${stub('並べ替え', '並べ替え', 'btn grayf')}${stub('一括フォルダ変更', '一括フォルダ変更', 'btn grayf lite')}</div>
    <table class="tbl"><colgroup><col style="width:6%"><col style="width:29%"><col style="width:13%"><col style="width:20%"><col style="width:14%"><col style="width:9%"><col style="width:9%"></colgroup><thead><tr><th><input type="checkbox" aria-label="すべて選択"></th><th>作成日 / 管理名</th><th>商品ページ</th><th>決済システム</th><th>価格</th><th>販売数</th><th>在庫数</th></tr></thead>
    <tbody>${sub ? `<tr><td><input type="checkbox" aria-label="${c.name}を選択"></td><td><small>${c.created}</small>${stub(c.name, c.name, 'tlink')}</td><td>${stub('商品ページを表示', '表示', 'btn xs')}</td><td>クレジットカード</td><td>${c.price}</td><td>${c.sold}</td><td>-</td></tr>
      ${c.failed.map(f => `<tr class="fail"><td>${ic('warn', 16)}</td><td colspan="6"><b>決済失敗 ${c.failed.length}件</b>　${f.name} さん ・ ${f.date} 決済エラー</td></tr>`).join('')}`
    : `<tr><td colspan="7" class="empty">${ic('bag', 24)}<b>商品は0件です</b><span>「新規作成」から商品を登録すると、ここに表示されます。</span></td></tr>`}</tbody></table></section></div>`;
  return '商品一覧';
};
