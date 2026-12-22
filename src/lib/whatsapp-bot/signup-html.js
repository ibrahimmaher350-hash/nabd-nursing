// Embedded Signup page served at /bot/connect
export function signupPage() {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ربط رقم نبض بالبوت</title>
<style>
  :root { --navy:#0b1f3a; --gold:#c9a227; --ink:#0f172a; }
  * { box-sizing:border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; background:#f6f7f9; color:var(--ink); }
  .wrap { max-width:560px; margin:0 auto; padding:28px 20px 60px; }
  header { background:var(--navy); color:#fff; padding:26px 20px; text-align:center; }
  header h1 { margin:0 0 6px; font-size:22px; }
  header p { margin:0; color:#cbd5e1; font-size:14px; }
  .card { background:#fff; border-radius:14px; padding:22px; margin-top:18px; box-shadow:0 1px 3px rgba(15,23,42,.08); }
  .card h2 { margin:0 0 10px; font-size:17px; color:var(--navy); }
  ol { padding-inline-start:20px; line-height:2; font-size:15px; }
  button { width:100%; border:0; border-radius:12px; padding:16px; font-size:17px; font-weight:700; background:var(--navy); color:#fff; cursor:pointer; }
  button:disabled { opacity:.5; cursor:not-allowed; }
  .gold { background:var(--gold); color:#111; }
  .log { margin-top:16px; font-size:14px; line-height:1.9; white-space:pre-wrap; }
  .ok { color:#047857; } .err { color:#b91c1c; } .muted { color:#64748b; }
  .pill { display:inline-block; padding:3px 10px; border-radius:999px; font-size:12px; background:#e2e8f0; color:#334155; }
  .warn { background:#fff7ed; border:1px solid #fed7aa; color:#9a3412; border-radius:10px; padding:12px; font-size:14px; line-height:1.8; }
</style>
</head>
<body>
<header>
  <h1>ربط رقم نبض بالبوت</h1>
  <p>نبض للتمريض المنزلي — دمياط</p>
</header>
<div class="wrap">
  <div class="card">
    <h2>قبل ما تدوس</h2>
    <ol>
      <li>اتأكد إنك مسجّل دخول على فيسبوك بالحساب اللي فيه تطبيق <strong>nabd-bot</strong>.</li>
      <li>دوس الزرار اللي تحت، ووافق على الصلاحيات.</li>
      <li>اختار حساب واتساب بيزنس بتاعك (الرقم اللي عليه التطبيق).</li>
      <li>استنى لحد ما تظهر رسالة «تم» — متقفلش الصفحة.</li>
    </ol>
    <p class="muted" style="font-size:13px;margin:0 0 14px">رقمك هيفضل شغال في تطبيق واتساب بيزنس على تليفونك زي ما هو.</p>
    <button id="start">اربط الرقم</button>
    <div id="log" class="log"></div>
  </div>
  <div class="card" id="doneCard" style="display:none">
    <h2 class="ok">تم الربط ✅</h2>
    <p style="line-height:1.9;margin:0">الرقم اتضاف للبوت. البوت هيبدأ يرد على رسائل العملاء الجديدة لوحده، وأي حاجة محتاجة تدخلك هتوصلك على بريدك.</p>
  </div>
</div>

<script>
(function () {
  var APP_ID = '1561467645887258';
  var params = new URLSearchParams(location.search);
  var CONFIG_ID = params.get('config_id') || window.__CONFIG_ID__ || '';
  var logEl = document.getElementById('log');
  var btn = document.getElementById('start');
  var authCode = null;
  var session = {};
  var posted = false;
  try { window.__signupPageUrl = window.location.href.split('#')[0]; } catch (e) {}
  var retryMode = false;

  function log(msg, cls) {
    var line = document.createElement('div');
    if (cls) line.className = cls;
    line.textContent = msg;
    logEl.appendChild(line);
  }

  if (!CONFIG_ID) {
    log('مفيش config_id في الرابط. افتح الصفحة من الرابط اللي جالك من إنستنكت.', 'err');
    btn.disabled = true;
  }

  window.fbAsyncInit = function () {
    FB.init({ appId: APP_ID, autoLogAppEvents: true, xfbml: true, version: 'v21.0' });
  };
  (function (d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) return;
    js = d.createElement(s); js.id = id;
    js.src = 'https://connect.facebook.net/en_US/sdk.js';
    js.async = true; js.defer = true; js.crossOrigin = 'anonymous';
    fjs.parentNode.insertBefore(js, fjs);
  })(document, 'script', 'facebook-jssdk');

  window.addEventListener('message', function (event) {
    if (!/facebook\.com$/.test(new URL(event.origin).hostname.replace(/^.*?([^.]+\.[^.]+)$/, '$1'))) return;
    var data;
    try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; } catch (e) { return; }
    if (!data || data.type !== 'WA_EMBEDDED_SIGNUP') return;
    if (data.event === 'FINISH') {
      session = data.data || {};
      log('تم اختيار حساب واتساب بيزنس.', 'ok');
      maybeSubmit();
    } else if (data.event === 'CANCEL') {
      log('اتلغى الربط قبل ما يخلص. تقدر تحاول تاني.', 'err');
      btn.disabled = false;
    } else if (data.event === 'ERROR') {
      log('حصل خطأ من فيسبوك: ' + JSON.stringify(data.data || {}), 'err');
      btn.disabled = false;
    }
  });

  function maybeSubmit() {
    if (posted || !authCode) return;
    posted = true;
    btn.disabled = true;
    log('جاري تفعيل الربط...', 'muted');
    fetch('/api/whatsapp/exchange', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: authCode,
        waba_id: session.waba_id || null,
        phone_number_id: session.phone_number_id || null,
        page_url: (window.__signupPageUrl || window.location.href.split('#')[0]),
        redirect_uri: location.origin + '/bot/connect'
      })
    }).then(function (r) {
      return r.text().then(function (t) {
        try { return JSON.parse(t); }
        catch (e) { return { ok: false, error: 'HTTP ' + r.status + ' — ' + t.slice(0, 140) }; }
      });
    }).then(function (j) {
      if (j && j.ok) {
        log('تم الربط وتفعيل البوت.', 'ok');
        document.getElementById('doneCard').style.display = 'block';
      } else {
        var detail = '';
        try { detail = j && j.steps ? ' — ' + JSON.stringify(j.steps) : ''; } catch (e) {}
        log('الربط محتاج خطوة كمان: ' + ((j && j.error) || 'خطأ غير معروف') + detail, 'err');
        btn.disabled = false; posted = false; retryMode = true; btn.textContent = 'أعد المحاولة';
      }
    }).catch(function (e) {
      log('مشكلة في الاتصال: ' + e, 'err');
      btn.disabled = false; posted = false; retryMode = true; btn.textContent = 'أعد المحاولة';
    });
  }

  btn.addEventListener('click', function () {
    if (!CONFIG_ID) return;
    if (retryMode) { retryMode = false; posted = false; maybeSubmit(); return; }
    btn.disabled = true;
    log('بنحوّلك على فيسبوك...', 'muted');
    var redirect = location.origin + '/bot/connect';
    var state = 'st' + Math.random().toString(36).slice(2, 10);
    try { sessionStorage.setItem('es_state', state); } catch (e) {}
    var url = 'https://www.facebook.com/v21.0/dialog/oauth'
      + '?client_id=' + encodeURIComponent(APP_ID)
      + '&config_id=' + encodeURIComponent(CONFIG_ID)
      + '&response_type=code'
      + '&override_default_response_type=true'
      + '&extras=' + encodeURIComponent(JSON.stringify({ setup: {}, featureType: 'whatsapp_business_app_onboarding' }))
      + '&redirect_uri=' + encodeURIComponent(redirect)
      + '&state=' + encodeURIComponent(state);
    location.href = url;
  });

  // Coming back from the OAuth dialog with ?code=...
  (function () {
    var code = params.get('code');
    if (!code) return;
    authCode = code;
    log('تمت الموافقة على الصلاحيات.', 'ok');
    var err = params.get('error_description') || params.get('error');
    if (err) { log('فيسبوك رجّع خطأ: ' + err, 'err'); return; }
    setTimeout(maybeSubmit, 800);
  })();

})();
</script>
</body>
</html>
`;
}
