/* ============================================================
   TechHaven — Authentication (client-side demo)
   Users, sessions, sign in / sign up / sign out, password reset.
   Passwords are stored salted + SHA-256 hashed — never plaintext.
   Storage keys: th_users, th_session, th_reset_tokens, th_orders.
   ============================================================ */
(function () {
  'use strict';

  var USERS_KEY = 'th_users';
  var SESSION_KEY = 'th_session';
  var RESET_KEY = 'th_reset_tokens';
  var ORDERS_KEY = 'th_orders';
  var DAY = 24 * 60 * 60 * 1000;

  /* ---------------- helpers ---------------- */
  function readStore(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function writeStore(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
  function readSS(key) {
    try { return JSON.parse(sessionStorage.getItem(key)); } catch (e) { return null; }
  }
  function writeSS(key, val) { sessionStorage.setItem(key, JSON.stringify(val)); }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function uid() { return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function token() { return 'th_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10); }
  function salt() { return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2, 6); }

  function emailOk(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
  function pwOk(p) { return p.length >= 8 && /\d/.test(p) && /[^A-Za-z0-9]/.test(p); }
  function pwScore(p) {
    var s = 0;
    if (p.length >= 8) s++;
    if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  }
  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map(function (w) {
      return w.charAt(0).toUpperCase();
    }).join('') || '?';
  }

  function basePage() { return location.pathname.split('/').pop() || 'index.html'; }
  function currentPage() { return basePage() + location.search; }
  function safeRedirect(r) {
    if (!r) return '';
    if (r.indexOf('://') !== -1) return '';
    if (r.indexOf('auth.html') !== -1) return '';
    return r;
  }
  function loginUrl(redirect) {
    var r = safeRedirect(redirect) || currentPage();
    if (!r || r.indexOf('auth.html') !== -1) r = 'index.html';
    return 'auth.html?mode=signin&redirect=' + encodeURIComponent(r);
  }
  function signupUrl(redirect) {
    var r = safeRedirect(redirect) || currentPage();
    if (!r || r.indexOf('auth.html') !== -1) r = 'index.html';
    return 'auth.html?mode=signup&redirect=' + encodeURIComponent(r);
  }

  /* ---------------- SHA-256 (pure JS) ---------------- */
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
  function shr(x, n) { return x >>> n; }
  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  function sha256(str) {
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var msg = [];
    var i;
    for (i = 0; i < str.length; i++) msg.push(str.charCodeAt(i) & 255);
    var bitLen = str.length * 8;
    msg.push(0x80);
    while (msg.length % 64 !== 56) msg.push(0);
    var hi = Math.floor(bitLen / 4294967296);
    var lo = bitLen >>> 0;
    msg.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255,
             (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    var words = [];
    for (i = 0; i < msg.length; i += 4) {
      words.push((msg[i] << 24) | (msg[i + 1] << 16) | (msg[i + 2] << 8) | msg[i + 3]);
    }
    for (i = 0; i < words.length; i += 16) {
      var w = words.slice(i, i + 16);
      var t;
      for (t = 16; t < 64; t++) {
        var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ shr(w[t - 15], 3);
        var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ shr(w[t - 2], 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = '';
    for (i = 0; i < 8; i++) {
      var v = H[i] >>> 0;
      for (var j = 7; j >= 0; j--) out += ((v >> (j * 4)) & 15).toString(16);
    }
    return out;
  }
  function hashPw(pw, s) { return sha256(s + '::' + pw); }

  /* ---------------- storage: users ---------------- */
  function getUsers() { return readStore(USERS_KEY) || []; }
  function saveUsers(list) { writeStore(USERS_KEY, list); }
  function findByEmail(email) {
    var e = String(email || '').trim().toLowerCase();
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === e) return users[i];
    }
    return null;
  }
  function getUser(id) {
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === id) return users[i];
    }
    return null;
  }
  function updateUser(updated) {
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === updated.id) { users[i] = updated; break; }
    }
    saveUsers(users);
  }
  function seed() {
    var users = getUsers();
    if (!users.length) {
      var s = salt();
      users.push({
        id: uid(),
        name: 'Admin',
        email: 'admin@techhaven.store',
        role: 'admin',
        salt: s,
        hash: hashPw('Admin123!', s),
        createdAt: new Date().toISOString()
      });
      saveUsers(users);
    }
  }

  /* ---------------- sessions ---------------- */
  function getSession() {
    var s = readStore(SESSION_KEY) || readSS(SESSION_KEY);
    if (!s) return null;
    if (s.expiresAt && Date.now() > s.expiresAt) { clearSession(); return null; }
    return s;
  }
  function setSession(userId, remember) {
    var session = { token: token(), userId: userId, expiresAt: Date.now() + (remember ? 30 : 1) * DAY };
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) writeStore(SESSION_KEY, session);
    else writeSS(SESSION_KEY, session);
  }
  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }
  function currentUser() {
    var s = getSession();
    if (!s) return null;
    var u = getUser(s.userId);
    if (!u) { clearSession(); return null; }
    return u;
  }

  /* ---------------- toasts ---------------- */
  function toast(msg, type) {
    var wrap = document.getElementById('authToastWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'authToastWrap';
      wrap.className = 'auth-toast-wrap';
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'auth-toast ' + (type || 'info');
    var icon = type === 'success'
      ? '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M12 8v5M12 16.5v.5M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    el.innerHTML = '<span class="t-icon">' + icon + '</span><span>' + esc(msg) + '</span>';
    wrap.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 350);
    }, 3500);
  }

  /* ---------------- header auth zone ---------------- */
  function injectHeader(user) {
    var zone = document.getElementById('authZone');
    if (!zone) return;
    var redir = currentPage();
    if (!user) {
      zone.innerHTML =
        '<a class="auth-btn" href="' + loginUrl(redir) + '" title="Sign In" aria-label="Sign In">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
        '</a>';
      return;
    }
    var ini = initials(user.name);
    var adminLink = user.role === 'admin'
      ? '<a href="admin.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zM9.5 12l2 2 3.5-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Admin Panel</a>'
      : '';
    zone.innerHTML =
      '<div class="auth-user">' +
        '<button type="button" class="auth-user-btn" id="authUserBtn" aria-label="Account menu" aria-haspopup="true" aria-expanded="false">' +
          '<span class="auth-avatar">' + esc(ini) + '</span>' +
        '</button>' +
        '<div class="auth-dropdown" id="authDropdown">' +
          '<div class="ad-head">' +
            '<span class="auth-avatar">' + esc(ini) + '</span>' +
            '<div><strong>' + esc(user.name) + '</strong><span>' + esc(user.email) + '</span></div>' +
          '</div>' +
          '<a href="account.html"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>My Account</a>' +
          adminLink +
          '<a href="shop.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 10V6a3 3 0 0 1 6 0v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Shop</a>' +
          '<button type="button" class="danger" id="authLogoutBtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M11 8l4 4-4 4M15 12H4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Sign Out</button>' +
        '</div>' +
      '</div>';
    var btn = document.getElementById('authUserBtn');
    var drop = document.getElementById('authDropdown');
    if (btn && drop) {
      var openDrop = function (e) {
        e.stopPropagation();
        var open = drop.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      btn.addEventListener('click', openDrop);
      document.addEventListener('click', function (e) {
        if (drop.classList.contains('open') && !drop.contains(e.target)) {
          drop.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    var lo = document.getElementById('authLogoutBtn');
    if (lo) lo.addEventListener('click', function () { logout(); });
  }

  /* ---------------- actions ---------------- */
  function logout() {
    var u = currentUser();
    clearSession();
    var p = basePage();
    if (p === 'account.html' || p === 'admin.html') {
      toast(u ? u.name + ', you have been signed out.' : 'You have been signed out.', 'info');
      setTimeout(function () { location.href = 'index.html'; }, 900);
    } else {
      toast(u ? u.name + ', you have been signed out.' : 'You have been signed out.', 'info');
      injectHeader(null);
    }
  }

  /* ---------------- page protection ---------------- */
  function protect() {
    var need = (document.body && document.body.getAttribute('data-auth')) || '';
    if (!need) return;
    var u = currentUser();
    var p = basePage();
    if (need === 'account') {
      if (!u) {
        toast('Please sign in to continue.', 'error');
        setTimeout(function () { location.href = loginUrl(p); }, 700);
      }
      return;
    }
    if (need === 'admin') {
      if (!u) {
        toast('Please sign in to continue.', 'error');
        setTimeout(function () { location.href = loginUrl(p); }, 700);
        return;
      }
      if (u.role !== 'admin') {
        toast('Admin access only.', 'error');
        setTimeout(function () { location.href = 'index.html'; }, 900);
      }
    }
  }

  function handleAuthParam() {
    var m = location.search.match(/[?&]auth=success/);
    if (!m) return;
    var u = currentUser();
    toast(u ? 'Welcome back, ' + u.name + '!' : 'Signed in successfully.', 'success');
  }

  /* ============================================================
     AUTH PAGE (auth.html)
     ============================================================ */
  function query(key) {
    var m = location.search.match(new RegExp('[?&]' + key + '=([^&]*)'));
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }

  function showAlert(el, msg, type) {
    if (!el) return;
    if (!msg) { el.style.display = 'none'; el.innerHTML = ''; return; }
    var icon = type === 'success'
      ? '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M12 8v5M12 16.5v.5M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    el.className = 'auth-alert ' + (type === 'success' ? 'success' : type === 'info' ? 'info' : 'error');
    el.innerHTML = icon + '<span>' + esc(msg) + '</span>';
    el.style.display = 'flex';
  }
  function hideAlert(el) { if (el) { el.style.display = 'none'; el.innerHTML = ''; } }

  function fieldErr(inp, msg) {
    var wrap = inp.closest('.auth-field');
    var err = wrap ? wrap.querySelector('.field-error') : null;
    inp.classList.toggle('invalid', !!msg);
    if (err) err.textContent = msg || '';
  }

  function setLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
      btn.disabled = true;
      btn.setAttribute('data-text', btn.innerHTML);
      btn.innerHTML = '<span class="auth-spinner"></span> ' + (btn.getAttribute('data-load') || 'Please wait…');
    } else {
      btn.disabled = false;
      if (btn.getAttribute('data-text')) btn.innerHTML = btn.getAttribute('data-text');
    }
  }

  function initPasswordToggle(container) {
    var toggles = container.querySelectorAll('.toggle-pw');
    toggles.forEach(function (t) {
      t.addEventListener('click', function () {
        var input = t.previousElementSibling || t.parentNode.querySelector('input');
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        t.innerHTML = show
          ? '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
          : '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10 6.2A9.5 9.5 0 0 1 12 6c6.5 0 10 6 10 6a16 16 0 0 1-3.2 3.7M6.2 6.2A16 16 0 0 0 2 12s3.5 6 10 6c1.3 0 2.5-.3 3.6-.7M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      });
    });
  }

  function initStrengthMeter() {
    var pw = document.getElementById('signupPw');
    if (!pw) return;
    var meter = document.getElementById('pwMeter');
    var hint = document.getElementById('pwHint');
    pw.addEventListener('input', function () {
      var v = pw.value;
      var score = pwScore(v);
      var width = v ? (score / 4) * 100 : 0;
      var color = score <= 1 ? '#C62828' : score === 2 ? '#E65100' : score === 3 ? '#F9A825' : '#2E7D32';
      var label = v ? (score <= 1 ? 'Weak' : score === 2 ? 'Fair' : score === 3 ? 'Good' : 'Strong') : '';
      if (meter) { meter.style.width = width + '%'; meter.style.background = color; }
      if (hint) hint.innerHTML = v ? 'Password strength: <strong>' + label + '</strong> — minimum 8 characters with a number and a special character.' : '';
    });
  }

  function completeRedirect() {
    var r = safeRedirect(query('redirect'));
    var target = r ? r : 'index.html';
    var sep = target.indexOf('?') === -1 ? '?' : '&';
    location.href = target + sep + 'auth=success';
  }

  function initAuthPage() {
    var card = document.getElementById('authCard');
    if (!card) return;

    var mode = query('mode') || 'signin';
    if (['signin', 'signup', 'forgot', 'reset'].indexOf(mode) === -1) mode = 'signin';

    var panels = {
      signin: document.getElementById('panelSignin'),
      signup: document.getElementById('panelSignup'),
      forgot: document.getElementById('panelForgot'),
      reset: document.getElementById('panelReset')
    };
    var tabs = document.querySelectorAll('.auth-tab');
    var tabSignin = document.getElementById('tabSignin');
    var tabSignup = document.getElementById('tabSignup');
    var cardTitle = document.getElementById('authCardTitle');
    var cardSub = document.getElementById('authCardSub');

    var titles = {
      signin: ['Welcome Back', 'Sign in to your TechHaven account.'],
      signup: ['Create Your Account', 'Join TechHaven for a faster checkout.'],
      forgot: ['Reset Password', 'We will email you a secure reset link.'],
      reset: ['Choose a New Password', 'Enter a new password for your account.']
    };

    var showPanel = function (m) {
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].classList.remove('active');
      });
      if (panels[m]) panels[m].classList.add('active');
      if (cardTitle) cardTitle.textContent = titles[m][0];
      if (cardSub) cardSub.textContent = titles[m][1];
      var showTabs = m === 'signin' || m === 'signup';
      if (tabSignin) tabSignin.style.display = showTabs ? '' : 'none';
      if (tabSignup) tabSignup.style.display = showTabs ? '' : 'none';
      if (tabSignin) tabSignin.classList.toggle('active', m === 'signin');
      if (tabSignup) tabSignup.classList.toggle('active', m === 'signup');
    };

    /* if already signed in, skip the form */
    if ((mode === 'signin' || mode === 'signup') && currentUser()) {
      toast('You are already signed in.', 'info');
      setTimeout(completeRedirect, 500);
      return;
    }

    /* tabs */
    if (tabSignin) tabSignin.addEventListener('click', function (e) {
      e.preventDefault();
      mode = 'signin';
      showPanel(mode);
    });
    if (tabSignup) tabSignup.addEventListener('click', function (e) {
      e.preventDefault();
      mode = 'signup';
      showPanel(mode);
    });

    /* show the right panel & reset mode */
    showPanel(mode);
    initPasswordToggle(card);
    initStrengthMeter();

    /* ---------- SIGN IN ---------- */
    var signinForm = document.getElementById('signinForm');
    if (signinForm) {
      var signinAlert = document.getElementById('signinAlert');
      var remember = document.getElementById('signinRemember');
      signinForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = document.getElementById('signinEmail');
        var pw = document.getElementById('signinPw');
        var btn = document.getElementById('signinBtn');
        var ok = true;
        if (!emailOk(email.value.trim())) { fieldErr(email, 'Please enter a valid email address.'); ok = false; } else fieldErr(email, '');
        if (!pw.value) { fieldErr(pw, 'Please enter your password.'); ok = false; } else fieldErr(pw, '');
        if (!ok) return;
        hideAlert(signinAlert);
        setLoading(btn, true);
        setTimeout(function () {
          var u = findByEmail(email.value);
          var valid = u && u.hash === hashPw(pw.value, u.salt);
          if (!valid) {
            setLoading(btn, false);
            showAlert(signinAlert, 'Invalid email or password. Please try again.', 'error');
            pw.value = '';
            return;
          }
          setSession(u.id, remember ? remember.checked : false);
          toast('Welcome back, ' + u.name + '!', 'success');
          setTimeout(completeRedirect, 600);
        }, 450);
      });
    }

    /* ---------- SIGN UP ---------- */
    var signupForm = document.getElementById('signupForm');
    if (signupForm) {
      var signupAlert = document.getElementById('signupAlert');
      signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('signupName');
        var email = document.getElementById('signupEmail');
        var pw = document.getElementById('signupPw');
        var confirm = document.getElementById('signupConfirm');
        var btn = document.getElementById('signupBtn');
        var ok = true;
        if (!name.value.trim()) { fieldErr(name, 'Please enter your name.'); ok = false; } else fieldErr(name, '');
        if (!emailOk(email.value.trim())) { fieldErr(email, 'Please enter a valid email address.'); ok = false; } else fieldErr(email, '');
        if (findByEmail(email.value)) { fieldErr(email, 'An account with this email already exists.'); ok = false; }
        if (!pwOk(pw.value)) {
          fieldErr(pw, 'Password must be at least 8 characters and include a number and a special character.');
          ok = false;
        } else fieldErr(pw, '');
        if (pw.value !== confirm.value) { fieldErr(confirm, 'Passwords do not match.'); ok = false; } else fieldErr(confirm, '');
        if (!ok) return;
        hideAlert(signupAlert);
        setLoading(btn, true);
        setTimeout(function () {
          var s = salt();
          var user = {
            id: uid(),
            name: name.value.trim(),
            email: email.value.trim(),
            role: 'customer',
            salt: s,
            hash: hashPw(pw.value, s),
            createdAt: new Date().toISOString()
          };
          var users = getUsers();
          users.push(user);
          saveUsers(users);
          setSession(user.id, true);
          toast('Account created — welcome, ' + user.name + '!', 'success');
          setTimeout(completeRedirect, 600);
        }, 600);
      });
    }

    /* ---------- FORGOT PASSWORD ---------- */
    var forgotForm = document.getElementById('forgotForm');
    if (forgotForm) {
      var forgotAlert = document.getElementById('forgotAlert');
      var forgotDemo = document.getElementById('forgotDemo');
      forgotForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = document.getElementById('forgotEmail');
        var btn = document.getElementById('forgotBtn');
        if (!emailOk(email.value.trim())) { fieldErr(email, 'Please enter a valid email address.'); return; }
        fieldErr(email, '');
        hideAlert(forgotAlert);
        setLoading(btn, true);
        setTimeout(function () {
          setLoading(btn, false);
          var u = findByEmail(email.value);
          /* always succeed to avoid leaking which emails exist */
          var resetToken = token();
          var resets = readStore(RESET_KEY) || [];
          resets.push({ token: resetToken, email: email.value.trim().toLowerCase(), expiresAt: Date.now() + 60 * 60 * 1000 });
          writeStore(RESET_KEY, resets);
          showAlert(forgotAlert, u
            ? 'If an account exists for that email, a reset link has been sent.'
            : 'If an account exists for that email, a reset link has been sent.', 'success');
          if (forgotDemo) {
            forgotDemo.style.display = 'block';
            forgotDemo.innerHTML = 'Demo link (no email server in this demo):<br /><a href="auth.html?mode=reset&token=' + encodeURIComponent(resetToken) + '&email=' + encodeURIComponent(email.value.trim()) + '">auth.html?mode=reset&token=…</a>';
          }
          forgotForm.reset();
        }, 500);
      });
    }

    /* ---------- RESET PASSWORD ---------- */
    var resetPanel = document.getElementById('panelReset');
    var resetToken = query('token');
    var resetEmail = query('email');
    if (mode === 'reset') {
      var validToken = false;
      var resets = readStore(RESET_KEY) || [];
      var match = null;
      for (var i = 0; i < resets.length; i++) {
        if (resets[i].token === resetToken && resets[i].expiresAt > Date.now()) { validToken = true; match = resets[i]; break; }
      }
      if (!validToken || !resetToken) {
        if (resetPanel) {
          resetPanel.innerHTML =
            '<div class="auth-alert error" style="display:flex">' +
              '<svg viewBox="0 0 24 24"><path d="M12 8v5M12 16.5v.5M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
              '<span>This reset link is invalid or has expired. Please request a new one.</span>' +
            '</div>' +
            '<p class="auth-switch" style="margin-top:18px"><a href="auth.html?mode=forgot">Request a new link</a></p>';
        }
        return;
      }
      var resetForm = document.getElementById('resetForm');
      if (resetForm) {
        var resetAlert = document.getElementById('resetAlert');
        resetForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var pw = document.getElementById('resetPw');
          var confirm = document.getElementById('resetConfirm');
          var btn = document.getElementById('resetBtn');
          var ok = true;
          if (!pwOk(pw.value)) {
            fieldErr(pw, 'Password must be at least 8 characters and include a number and a special character.');
            ok = false;
          } else fieldErr(pw, '');
          if (pw.value !== confirm.value) { fieldErr(confirm, 'Passwords do not match.'); ok = false; } else fieldErr(confirm, '');
          if (!ok) return;
          hideAlert(resetAlert);
          setLoading(btn, true);
          setTimeout(function () {
            var u = match && findByEmail(match.email);
            if (!u) {
              setLoading(btn, false);
              showAlert(resetAlert, 'This reset link is no longer valid.', 'error');
              return;
            }
            u.salt = salt();
            u.hash = hashPw(pw.value, u.salt);
            updateUser(u);
            writeStore(RESET_KEY, resets.filter(function (r) { return r.token !== resetToken; }));
            showAlert(resetAlert, 'Your password has been reset. You can now sign in.', 'success');
            setTimeout(function () {
              location.href = loginUrl(safeRedirect(query('redirect')));
            }, 1200);
          }, 500);
        });
      }
    }
  }

  /* ---------------- init ---------------- */
  function init() {
    seed();
    if (basePage() === 'auth.html') {
      initAuthPage();
      return;
    }
    var user = currentUser();
    injectHeader(user);
    protect();
    handleAuthParam();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ---------------- public API ---------------- */
  window.Auth = {
    currentUser: currentUser,
    logout: logout,
    login: function (email, password, remember, cb) {
      setTimeout(function () {
        var u = findByEmail(email);
        var valid = u && u.hash === hashPw(password, u.salt);
        if (!valid) { if (cb) cb({ ok: false, error: 'Invalid email or password.' }); return; }
        setSession(u.id, !!remember);
        if (cb) cb({ ok: true, user: u });
      }, 300);
    },
    signup: function (name, email, password, confirm, cb) {
      setTimeout(function () {
        if (!pwOk(password)) { if (cb) cb({ ok: false, error: 'Password must be at least 8 characters with a number and a special character.' }); return; }
        if (password !== confirm) { if (cb) cb({ ok: false, error: 'Passwords do not match.' }); return; }
        if (findByEmail(email)) { if (cb) cb({ ok: false, error: 'An account with this email already exists.' }); return; }
        var s = salt();
        var user = { id: uid(), name: name, email: email, role: 'customer', salt: s, hash: hashPw(password, s), createdAt: new Date().toISOString() };
        var users = getUsers();
        users.push(user);
        saveUsers(users);
        setSession(user.id, true);
        if (cb) cb({ ok: true, user: user });
      }, 300);
    },
    toast: toast,
    getOrders: function () {
      return readStore(ORDERS_KEY) || [];
    },
    getUsers: getUsers,
    addOrder: function (order) {
      var orders = readStore(ORDERS_KEY) || [];
      orders.unshift(order);
      writeStore(ORDERS_KEY, orders);
    },
    updateOrderStatus: function (number, status) {
      var orders = readStore(ORDERS_KEY) || [];
      var hit = orders.filter(function (o) { return o.number === number; })[0];
      if (!hit) return;
      hit.status = status;
      writeStore(ORDERS_KEY, orders);
    }
  };
})();
