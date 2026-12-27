/* サンプルデータ（すべて架空）。画面に出る件数は原則ここから計算し、ホームと遷移先のずれを防ぐ。 */
const DB = (() => {
  const NOW = { label: '2026年12月27日（日） 10:00 時点', minutes: 10 * 60 };

  const STATES = [
    { id: 'new',      name: '新規',           desc: '友だち追加から7日以内。初回案内を受け取っている途中' },
    { id: 'consider', name: '検討中',         desc: 'クリックやフォーム回答はあるが、まだ予約・購入がない' },
    { id: 'booked',   name: '予約・申込済み', desc: '次回来店・参加が決まっている' },
    { id: 'active',   name: '継続中',         desc: 'リピート来店・コース利用中' },
    { id: 'follow',   name: 'フォロー必要',   desc: '未対応・決済失敗・しばらく反応がない' },
  ];

  /* ---------- 予約 ---------- */
  const reservations = [
    { time: '10:00', name: '山田 花',   course: 'カット＋カラー', staff: '鈴木', min: 120, note: '前回来店 11/29 ・ カラーは前回と同じ明るさ希望' },
    { time: '11:30', name: '小林 翔',   course: 'カット',         staff: '田村', min: 60,  note: '新規 ・ フォーム回答済み' },
    { time: '13:00', name: '高橋 健',   course: 'カット',         staff: '鈴木', min: 60,  note: 'カラー追加の相談がチャットに届いています', flag: '追加相談あり' },
    { time: '14:30', name: '伊藤 彩',   course: 'パーマ',         staff: '鈴木', min: 120, note: '前回来店 10/18' },
    { time: '16:00', name: '松本 凛',   course: 'カット',         staff: '田村', min: 60,  note: '前回来店 11/22' },
    { time: '17:30', name: '加藤 大輔', course: 'トリートメント', staff: '鈴木', min: 60,  note: '前回来店 12/05' },
  ];

  /* ---------- 友だち（182人） ---------- */
  const friends = [];
  const add = f => friends.push({ status: '対応済み', step: null, events: [], ...f });
  const taken = new Set(['佐藤 美咲', '中村 葵', '渡辺 由紀', ...reservations.map(r => r.name)]);
  const SUR = ['井上', '吉田', '清水', '山本', '林', '斎藤', '森', '池田', '橋本', '石川', '前田', '岡田', '長谷川', '藤田', '後藤', '近藤', '坂本', '遠藤', '青木'];
  const GIV = ['和也', '恵', '千夏', '栞', '拓也', '亮', '真央', '結衣', '直樹', '舞', '涼', '沙織', '悠斗'];
  let seq = 0;
  const nextName = () => {
    for (;;) {
      const n = `${SUR[seq % SUR.length]} ${GIV[(seq * 5) % GIV.length]}`;
      seq++;
      if (!taken.has(n)) { taken.add(n); return n; }
    }
  };
  const pad = n => String(n).padStart(2, '0');
  /* 12/27 から n 日前の日付 */
  const ago = n => { const d = new Date(2026, 11, 27 - n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const many = (n, fn) => { for (let i = 0; i < n; i++) add({ name: nextName(), ...fn(i) }); };

  /* 受け取る予定（at は並び順に使う） */
  const REMIND_TODAY    = { at: 271000, text: '本日10:00 予約リマインド' };
  const REMIND_TOMORROW = { at: 281000, text: '明日10:00 予約リマインド' };
  const REMIND_LATER    = { at: 400000, text: '来店前日 予約リマインド' };
  const BROADCAST       = { at: 271800, text: '本日18:00 一斉配信「年末年始の営業案内」' };
  const stepEv = (at, when, seqName, no) => ({ at, text: `${when} ステップ「${seqName}」${no}通目` });
  const FIRST = { 2: stepEv(281200, '明日12:00', '初回案内', 2), '2b': stepEv(291200, '12/29 12:00', '初回案内', 2), 3: stepEv(291200, '12/29 12:00', '初回案内', 3) };
  const AFTER = { 1: stepEv(281200, '明日12:00', '来店後フォロー', 1), 2: stepEv(281200, '明日12:00', '来店後フォロー', 2), 3: stepEv(271200, '本日12:00', '来店後フォロー', 3), 4: stepEv(1051200, '1/5 12:00', '来店後フォロー', 4) };
  const first = (no, ev) => ({ step: { seq: 'first', no }, events: [ev] });
  const after = no => ({ step: { seq: 'after', no }, events: [AFTER[no]] });

  /* フォロー必要 9人（未確認チャット3・決済失敗1・反応なし5） */
  add({ name: '佐藤 美咲', state: 'follow', status: '未確認', last: ago(0), added: '2026-03-14', events: [REMIND_TODAY], reminder: 'today' });
  add({ name: '高橋 健',   state: 'follow', status: '未確認', last: ago(0), added: '2026-06-02' });
  add({ name: '中村 葵',   state: 'follow', status: '未確認', last: ago(0), added: ago(1), ...first(2, FIRST[2]) });
  add({ name: '渡辺 由紀', state: 'follow', status: '対応中', last: ago(1), added: '2026-02-08' });
  many(5, i => ({ state: 'follow', last: ago(95 + i * 9), added: ago(210 + i * 17), noBroadcast: true }));
  /* 新規 18人 */
  many(6, () => ({ state: 'new', last: ago(0), added: ago(0), ...first(2, FIRST['2b']) }));
  many(3, () => ({ state: 'new', last: ago(1), added: ago(1), ...first(2, FIRST[2]) }));
  many(8, i => ({ state: 'new', last: ago(i % 3 + 1), added: ago(3), ...first(3, FIRST[3]) }));
  many(1, () => ({ state: 'new', last: ago(5), added: ago(6) }));
  /* 予約・申込済み 27人（今日5＋明日11＋明後日5＋以降6。今日の高橋・明日の佐藤はフォロー必要に計上） */
  reservations.filter(r => r.name !== '高橋 健').forEach((r, i) =>
    add({ name: r.name, state: 'booked', last: ago(i % 2 + 1), added: r.name === '小林 翔' ? ago(5) : ago(120 + i * 23) }));
  many(11, i => ({ state: 'booked', last: ago(i % 4 + 1), added: ago(40 + i * 13), events: [REMIND_TODAY], reminder: 'today' }));
  many(5,  i => ({ state: 'booked', last: ago(i % 4 + 2), added: ago(35 + i * 19), events: [REMIND_TOMORROW], reminder: 'tomorrow' }));
  many(6,  i => ({ state: 'booked', last: ago(i % 5 + 2), added: ago(50 + i * 21), events: [REMIND_LATER] }));
  /* 検討中 42人（うち16人は90日以上来店・反応なしで一斉配信の対象外） */
  many(26, i => ({ state: 'consider', last: ago(i + 2), added: ago(12 + i * 4), status: i % 9 === 0 ? '対応中' : '対応済み' }));
  many(16, i => ({ state: 'consider', last: ago(92 + i), added: ago(100 + i * 5), noBroadcast: true }));
  /* 継続中 86人（うち23人が来店後フォローを購読中） */
  [[1, 4], [2, 6], [3, 8], [4, 5]].forEach(([no, n]) => many(n, i => ({ state: 'active', last: ago(no + i), added: ago(60 + no * 31 + i * 7), ...after(no) })));
  many(63, i => ({ state: 'active', last: ago(i + 3), added: ago(70 + i * 4) }));

  friends.forEach((f, i) => {
    f.id = 'f' + (i + 1);
    f.sys = `${f.name.split(' ')[0]}様 No.${String(i + 1).padStart(3, '0')}`; /* システム表示名：一覧に出さず検索対象にだけ残す */
    f.broadcast = !f.noBroadcast && !f.step;
    if (f.broadcast) f.events = [...f.events, BROADCAST];
    f.next = f.events.length ? f.events.slice().sort((a, b) => a.at - b.at)[0].text : null;
  });
  const friend = name => friends.find(f => f.name === name);
  const count = fn => friends.filter(fn).length;
  const inStep = (seqId, no) => count(f => f.step && f.step.seq === seqId && (!no || f.step.no === no));
  const stateCount = id => count(f => f.state === id);
  const broadcastCount = count(f => f.broadcast);
  const remindToday = count(f => f.reminder === 'today');
  const remindTomorrow = count(f => f.reminder === 'tomorrow');

  /* ---------- 1:1チャット ---------- */
  const chats = [
    { name: '佐藤 美咲', at: '07:46', topic: '予約変更の相談', msgs: [
      ['action', '12/26 18:00', 'ご予約ありがとうございます。\n12/28（月）14:00 カット＋トリートメントで承りました。'],
      ['in', '12/27 07:46', '明日の予約を30分遅らせられますか？']] },
    { name: '高橋 健', at: '09:12', topic: '当日の追加相談', msgs: [
      ['action', '12/26 10:00', '【予約リマインド】\n明日 12/27（日）13:00 カットのご予約です。\nお気をつけてお越しください。'],
      ['in', '12/27 09:12', 'カラーだけでも当日追加できますか？']] },
    { name: '中村 葵', at: '09:48', topic: '来店前の質問', msgs: [
      ['action', '12/26 11:20', '友だち追加ありがとうございます。\nサンプルサロンです。メニューとご予約方法をご案内します。'],
      ['in', '12/27 09:48', '駐車場はありますか？']] },
    { name: '渡辺 由紀', date: '12/26', msgs: [
      ['action', '12/26 09:00', '【継続コース】\n今月分の決済が完了できませんでした。お支払い方法をご確認ください。'],
      ['in', '12/26 09:32', 'カードを更新したので確認してみます。']] },
    { name: '小林 翔', date: '12/25', msgs: [
      ['in', '12/25 19:05', 'フォームに回答しました。当日よろしくお願いします。'],
      ['out', '12/25 19:20', 'ご回答ありがとうございます。12/27（日）11:30にお待ちしております。']] },
    { name: '山田 花', date: '12/26', msgs: [
      ['in', '12/26 20:10', 'カラーは前回と同じ明るさでお願いします。'],
      ['out', '12/26 20:15', '承知しました。お待ちしております。']] },
  ].map(c => {
    const f = friend(c.name);
    if (!c.at) return { ...c, id: f.id, unread: false };
    const [h, m] = c.at.split(':').map(Number);
    const w = NOW.minutes - (h * 60 + m);
    return { ...c, id: f.id, unread: true, date: '12/27', wait: w, waitLabel: (w >= 60 ? `${Math.floor(w / 60)}時間` : '') + `${w % 60}分待ち`, text: c.msgs[c.msgs.length - 1][2] };
  });
  const unread = chats.filter(c => c.unread).sort((a, b) => b.wait - a.wait);
  chats.sort((a, b) => b.unread - a.unread || b.wait - a.wait || b.date.localeCompare(a.date));

  /* ---------- ステップ配信 ---------- */
  const steps = [
    { id: 'after', name: '来店後フォロー', status: '配信中', target: '来店した顧客全員', trigger: '来店完了をきっかけに開始', stopped: 3, done: 41,
      next: { when: '本日12:00', no: 3 }, list: [
        { timing: '来店翌日の12:00', sub: '次の配信：明日12:00', title: 'お礼とケアの案内', body: 'ご来店ありがとうございました。仕上がりを長持ちさせる、今日からのケアをご紹介します。' },
        { timing: '来店から3日後の12:00', sub: '次の配信：明日12:00', title: 'スタイリングのコツ', body: 'ご自宅でも再現しやすいスタイリングのコツを、担当スタッフがご紹介します。' },
        { timing: '来店から7日後の12:00', sub: '本日12:00に配信予定（12/20に来店した方へ）', title: 'ホームケアと次回予約のご提案', body: 'ご来店から1週間が経ちました。カラーの色持ちを良くするホームケアと、次回のご予約をご案内します。', action: 'タグ「次回予約案内済み」を付ける' },
        { timing: '来店から21日後の12:00', sub: '次の配信：1月5日12:00 ・ すでに予約済みの方は自動で除外されます', title: '次回予約のリマインド', body: 'そろそろ次回のご来店時期です。ご希望の日時があれば、こちらからご予約いただけます。', action: '未予約の方は「フォロー必要」に変更' }] },
    { id: 'first', name: '初回案内', status: '配信中', target: '新規友だち全員', trigger: '友だち追加をきっかけに開始', stopped: 2, done: 26,
      next: { when: '明日12:00', no: 2 }, list: [
        { timing: '友だち追加の直後', sub: '友だち追加されるとすぐに届きます', title: 'ごあいさつ', body: '友だち追加ありがとうございます。サロンのメニューとご予約方法をご案内します。' },
        { timing: '友だち追加から2日後の12:00', sub: '次の配信：明日12:00（4人）・ 12/29 12:00（6人）', title: '初回クーポンのご案内', body: '初めての方に使っていただける、初回限定クーポンをお届けします。', action: 'タグ「初回クーポン送付済み」を付ける' },
        { timing: '友だち追加から5日後の12:00', sub: '次の配信：12/29 12:00', title: 'カウンセリングのご案内', body: '髪のお悩みに合わせてご提案します。事前カウンセリングフォームをご利用ください。' }] },
    { id: 'birthday', name: '誕生日お祝い', status: '停止中', target: '誕生月を登録した顧客', trigger: '誕生日の7日前をきっかけに開始', subs: 12, stopped: 1, done: 18, next: null, list: [
        { timing: '誕生日の7日前の12:00', sub: '停止中のため配信されません', title: 'お誕生日クーポン', body: 'もうすぐお誕生日ですね。誕生月に使えるクーポンをお届けします。', n: 12 },
        { timing: '誕生日当日の12:00', sub: '停止中のため配信されません', title: 'お祝いメッセージ', body: 'お誕生日おめでとうございます。素敵な一年になりますように。', n: 0 }] },
    { id: 'dormant', name: '休眠フォロー', status: '下書き', target: '最終来店から90日以上経過した顧客', trigger: '最終来店から90日経過をきっかけに開始', subs: 0, stopped: 0, done: 0, next: null, list: [
        { timing: '開始当日の12:00', sub: '下書きのため未配信', title: 'お久しぶりのごあいさつ', body: 'その後、髪の調子はいかがですか。季節のおすすめメニューをご紹介します。', n: 0 }] },
  ];
  steps.forEach(s => {
    if (s.subs === undefined) s.subs = inStep(s.id);
    s.list.forEach((m, i) => { if (m.n === undefined) m.n = inStep(s.id, i + 1); });
    if (s.next) {
      s.next.title = s.list[s.next.no - 1].title;
      s.next.n = count(f => f.step && f.step.seq === s.id && f.step.no === s.next.no && f.events.some(e => e.text.startsWith(s.next.when)));
    }
  });

  /* ---------- フォーム ---------- */
  const S = 'シンプル', B = '分岐';
  const forms = [
    { id: 'counseling', name: '初回カウンセリングフォーム', yomi: 'しょかい', open: true, type: S, created: '2026.11.02', edited: '2026.12.20', test: false, answers: 48, fresh: 2, tag: 'カウンセリング回答済み', toState: '検討中',
      items: [['お名前を入力してください', 1, '短文回答', 'システム表示名'], ['電話番号を入力してください', 1, '短文回答', '電話番号'], ['髪のお悩みを教えてください', 0, '長文回答', '髪のお悩み'], ['ご希望のメニューを選択してください', 1, '単一選択', '希望メニュー'], ['ご希望の日時を教えてください', 0, '短文回答', '希望日時'], ['アレルギーや頭皮のトラブルはありますか？', 1, '長文回答', 'アレルギー・頭皮']] },
    { id: 'survey', name: '来店後アンケート', yomi: 'らいてんご', open: true, type: S, created: '2026.10.14', edited: '2026.12.18', test: true, answers: 86, fresh: 0, tag: 'アンケート回答済み', toState: '継続中',
      items: [['仕上がりはいかがでしたか？', 1, '単一選択', '満足度'], ['気になった点を教えてください', 0, '長文回答', 'ご意見']] },
    { id: 'trial', name: 'お試し体験申込フォーム', yomi: 'おためし', open: false, type: S, created: '2026.09.08', edited: '2026.12.23', test: true, answers: 64, fresh: 0, tag: '体験申込済み', toState: '予約・申込済み',
      items: [['お名前を入力してください', 1, '短文回答', 'システム表示名'], ['ご希望の体験メニューを選択してください', 1, '単一選択', '希望メニュー']] },
    { id: 'hairtype', name: '髪質診断フォーム', yomi: 'かみしつ', open: true, type: B, created: '2026.11.21', edited: '2026.12.10', test: false, answers: 32, fresh: 0, tag: '髪質診断済み', toState: '検討中',
      items: [['髪の太さを選択してください', 1, '単一選択', '髪の太さ'], ['くせの強さを選択してください', 1, '単一選択', 'くせの強さ']] },
    { id: 'campaign', name: '年末キャンペーン申込フォーム', yomi: 'ねんまつ', open: false, type: B, created: '2026.12.01', edited: '2026.12.25', test: true, answers: 12, fresh: 0, tag: '年末キャンペーン申込', toState: '予約・申込済み',
      items: [['お名前を入力してください', 1, '短文回答', 'システム表示名'], ['ご希望の特典を選択してください', 1, '単一選択', '希望特典']] },
    { id: 'member', name: '会員登録フォーム', yomi: 'かいいん', open: true, type: S, created: '2026.12.15', edited: '2026.12.16', test: false, answers: 5, fresh: 0, tag: '会員登録済み', toState: '検討中',
      items: [['お名前を入力してください', 1, '短文回答', 'システム表示名'], ['生年月日を入力してください', 0, '日付', '生年月日']] },
  ];
  const formSorts = [
    ['fresh',   '新着回答がある順',     (a, b) => b.fresh - a.fresh || b.answers - a.answers],
    ['answers', '回答数が多い順',       (a, b) => b.answers - a.answers],
    ['edited',  '最終編集日が新しい順', (a, b) => b.edited.localeCompare(a.edited)],
    ['created', '作成日が新しい順',     (a, b) => b.created.localeCompare(a.created)],
    ['name',    '管理名順',             (a, b) => a.yomi.localeCompare(b.yomi, 'ja')],
    ['open',    '公開中を先に',         (a, b) => b.open - a.open || b.answers - a.answers],
  ];

  /* ---------- メッセージ配信・配信数・決済・数字 ---------- */
  const broadcasts = [
    { at: '2026.12.27(日) 18:00', title: '年末年始の営業案内', target: '直近90日に来店・反応あり（ステップ配信中を除く）', n: broadcastCount },
    { at: '2027.01.06(水) 11:00', title: '新春メニューのご案内', target: '未設定（全員）', n: friends.length },
  ];
  const quota = { lme: { used: 816, max: 1000 }, line: { used: 642, max: 1000 }, forecast: 260 };
  const course = { name: 'ヘアケア継続コース', created: '2026.02.01', price: '¥5,500／月', sold: 14, failed: [{ name: '渡辺 由紀', date: '12/26' }] };
  const sales = [42000, 38600, 45200, 51800, 50000, 36200, 48600]; /* 12/21〜12/27 */
  const addedOn = n => count(f => f.added === ago(n));
  const weekAdded = [0, 1, 2, 3, 4, 5, 6].reduce((s, n) => s + addedOn(n), 0);
  const yen = n => '¥' + n.toLocaleString('ja-JP');
  const numbers = {
    today: { added: [addedOn(0), `昨日より +${addedOn(0) - addedOn(1)}名`, 'up'], blocked: [1, '昨日と同じ', ''], answers: [4, `うち初回カウンセリング ${forms[0].fresh}件`, 'up'], booked: [7, '昨日より +3件', 'up'], sales: [yen(sales[6]), `昨日より +${yen(sales[6] - sales[5])}`, 'up'] },
    week:  { added: [weekAdded, '先週より +3名', 'up'], blocked: [4, '先週1名から増加', 'alert'], answers: [19, '先週より +2件', 'up'], booked: [31, '先週より +4件', 'up'], sales: [yen(sales.reduce((a, b) => a + b)), `先週より +${yen(18200)}`, 'up'] },
  };
  const news = [['2026年12月18日', true, '【お知らせ】年末年始休業のご案内'], ['2026年12月03日', true, '2026年12月メンテナンス情報'], ['2026年11月20日', false, '2026年11月アップデート情報']];

  return { NOW, STATES, reservations, friends, stateCount, broadcastCount, remindToday, remindTomorrow, chats, unread, steps, forms, formSorts, broadcasts, quota, course, sales, numbers, news };
})();
