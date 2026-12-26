// The stop link of the news mail (MAIL_NEWS.md). ?t=<the account's stop id>.
// Nothing happens until the button is pressed: mail scanners open links.
(function () {
  var API = 'https://auth.coffee-craft.net/rest/v1/rpc/news_mail_unsubscribe', KEY = 'sb_publishable_UVIVBWjEK8iihaygJ13DtQ_6qGHs_t1';
  var STR = {
    ja: {
      title: 'お知らせメールの停止',
      text: 'Leathercraft CAD Web の新機能のお知らせメールを止めます。',
      stop: '配信を停止する',
      working: '停止しています…',
      done: '停止しました。今後、お知らせメールはお送りしません。',
      unknown: 'このリンクは使えません。メールの中のリンクをもう一度開いてください。',
      failed: '通信エラーが発生しました。しばらくしてからもう一度お試しください。',
      note: 'もう一度受け取るには、Leathercraft CAD Web にログインして、アカウント画面の「お知らせメール」にチェックを入れてください。',
    },
    en: {
      title: 'Stop news by e-mail',
      text: 'This stops the e-mails about new features of Leathercraft CAD Web.',
      stop: 'Stop the e-mails',
      working: 'Stopping…',
      done: 'Done. We will not send you news by e-mail any more.',
      unknown: 'This link does not work. Please open the link in the e-mail again.',
      failed: 'A network error occurred. Please try again later.',
      note: 'To receive it again, sign in to Leathercraft CAD Web and tick "News by email" in the Account dialog.',
    },
  };
  var q = new URLSearchParams(location.search);
  var token = (q.get('t') || '').toLowerCase();
  var valid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(token);
  // The mail says which language it was written in; otherwise the browser's.
  var lang = q.get('l') || (navigator.language || 'en').slice(0, 2);
  var s = STR[lang === 'ja' ? 'ja' : 'en'];
  document.documentElement.lang = lang === 'ja' ? 'ja' : 'en';
  var $ = function (id) { return document.getElementById(id); };
  $('u-title').textContent = s.title;
  $('u-text').textContent = s.text;
  $('u-note').textContent = s.note;
  var btn = $('u-stop'), msg = $('u-msg');
  btn.textContent = s.stop;
  var say = function (text, cls) { msg.textContent = text; msg.className = cls || ''; };
  if (!valid) { btn.disabled = true; say(s.unknown, 'bad'); return; }
  btn.addEventListener('click', function () {
    btn.disabled = true; say(s.working);
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({ p_token: token }),
    }).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (known) {
        if (known === true) { say(s.done, 'ok'); btn.style.display = 'none'; }
        else say(s.unknown, 'bad');
      })
      .catch(function () { btn.disabled = false; say(s.failed, 'bad'); });
  });
})();
