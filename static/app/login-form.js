// login-form.js — single source of truth for the email-code (OTP) sign-in UI.
// Consumers: static/app/dashboard.js, static/app/assets.js, layouts/login/single.html
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var RESEND_SECONDS = 30;

  function friendlyError(err) {
    var code = String((err && (err.code || err.error_code)) || '').toLowerCase();
    var m = String((err && (err.message || err.error_description || err.msg)) || '').toLowerCase();
    if (code === 'otp_expired' || m.indexOf('expired') !== -1 || m.indexOf('is invalid') !== -1) {
      return 'That code is not valid or has expired. Check the digits, or request a new code.';
    }
    if (code.indexOf('rate_limit') !== -1 || m.indexOf('rate limit') !== -1 ||
        m.indexOf('too many') !== -1 || m.indexOf('429') !== -1) {
      return 'Too many attempts. Please wait a minute and try again.';
    }
    if (m.indexOf('disabled') !== -1) {
      return 'Code sign-in is not enabled yet. Please contact support.';
    }
    if (m.indexOf('invalid') !== -1 || m.indexOf('incorrect') !== -1 ||
        m.indexOf('token') !== -1 || m.indexOf('otp') !== -1) {
      return 'That code is not valid. Check the digits in the email and try again.';
    }
    return 'Something went wrong. Please try again in a moment.';
  }

  function render(container, opts) {
    if (!container) return;
    opts = opts || {};
    var onSuccess = typeof opts.onSuccess === 'function' ? opts.onSuccess : null;
    var email = '';
    var left = 0;
    var tick = null;

    container.innerHTML =
      '<div class="dash-card login-card">'
      + '<h3 class="login-title">Sign in</h3>'
      + '<div id="loginStep1">'
      +   '<p class="login-sub">Enter the email linked to your account. We will send you a one-time code.</p>'
      +   '<input type="email" id="loginEmail" class="login-input" placeholder="your@email.com" autocomplete="email" inputmode="email">'
      +   '<button type="button" id="loginSendBtn" class="btn-primary login-btn">Send code</button>'
      + '</div>'
      + '<div id="loginStep2" hidden>'
      +   '<p class="login-sub">We sent a code to <strong id="loginTo"></strong>. Enter it below.</p>'
      +   '<input type="text" id="loginCode" class="login-input login-code" placeholder="123456" autocomplete="one-time-code" inputmode="numeric" maxlength="8">'
      +   '<button type="button" id="loginVerifyBtn" class="btn-primary login-btn">Verify and sign in</button>'
      +   '<button type="button" id="loginResendBtn" class="login-link" disabled>Resend code</button>'
      +   '<button type="button" id="loginBackBtn" class="login-link">Use a different email</button>'
      + '</div>'
      + '<div id="loginMsg" class="login-msg" hidden></div>'
      + '</div>';

    var elEmail = container.querySelector('#loginEmail');
    var elCode = container.querySelector('#loginCode');
    var elTo = container.querySelector('#loginTo');
    var elMsg = container.querySelector('#loginMsg');
    var bSend = container.querySelector('#loginSendBtn');
    var bVerify = container.querySelector('#loginVerifyBtn');
    var bResend = container.querySelector('#loginResendBtn');
    var bBack = container.querySelector('#loginBackBtn');
    var s1 = container.querySelector('#loginStep1');
    var s2 = container.querySelector('#loginStep2');

    function say(kind, text) {
      elMsg.className = 'login-msg ' + kind;
      elMsg.textContent = text;
      elMsg.hidden = false;
    }
    function clearMsg() { elMsg.hidden = true; elMsg.textContent = ''; }
    function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

    function startCooldown() {
      stopTick();
      left = RESEND_SECONDS;
      bResend.disabled = true;
      bResend.textContent = 'Resend in ' + left + 's';
      tick = setInterval(function () {
        left -= 1;
        if (left <= 0) {
          stopTick();
          bResend.disabled = false;
          bResend.textContent = 'Resend code';
        } else {
          bResend.textContent = 'Resend in ' + left + 's';
        }
      }, 1000);
    }

    function goStep2() {
      elTo.textContent = email;
      s1.hidden = true;
      s2.hidden = false;
      if (elCode) { elCode.value = ''; elCode.focus(); }
    }
    function goStep1() {
      stopTick();
      s2.hidden = true;
      s1.hidden = false;
      clearMsg();
      if (elEmail) elEmail.focus();
    }

    async function sendCode() {
      var v = (elEmail.value || '').trim();
      if (!v || v.indexOf('@') === -1) { say('err', 'Please enter a valid email address.'); return; }
      email = v;
      clearMsg();
      bSend.disabled = true;
      bSend.textContent = 'Sending...';
      try {
        var r = await window.imarchAuth.sendLoginCode(email);
        if (r && r.error) throw r.error;
        goStep2();
        startCooldown();
        say('ok', 'Code sent. Check your inbox (and the spam folder).');
      } catch (e) {
        console.warn('[login] send failed', e);
        say('err', friendlyError(e));
      } finally {
        bSend.disabled = false;
        bSend.textContent = 'Send code';
      }
    }

    async function verifyCode() {
      var t = (elCode.value || '').replace(/\s+/g, '');
      if (!t) { say('err', 'Enter the code from the email.'); return; }
      clearMsg();
      bVerify.disabled = true;
      bVerify.textContent = 'Verifying...';
      try {
        var r = await window.imarchAuth.verifyLoginCode(email, t);
        if (r && r.error) throw r.error;
        say('ok', 'Signed in. Opening your account...');
        if (onSuccess) { onSuccess(); } else { window.location.replace('/app/'); }
      } catch (e) {
        console.warn('[login] verify failed', e);
        say('err', friendlyError(e));
      } finally {
        bVerify.disabled = false;
        bVerify.textContent = 'Verify and sign in';
      }
    }

    bSend.addEventListener('click', sendCode);
    bVerify.addEventListener('click', verifyCode);
    bResend.addEventListener('click', sendCode);
    bBack.addEventListener('click', goStep1);
    elEmail.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); sendCode(); } });
    elCode.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); verifyCode(); } });
    elCode.addEventListener('input', function () { elCode.value = elCode.value.replace(/[^0-9a-zA-Z]/g, ''); });
  }

  window.imarchLogin = { render: render, friendlyError: friendlyError };
})();
