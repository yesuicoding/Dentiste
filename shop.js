// Customer accounts and orders. index.html works without this file's features
// until firebase-config.js is filled in.
import { firebaseConfig } from './firebase-config.js';

// If this fails, the cart still works and the order goes by text message
if (firebaseConfig) start();

async function start() {
  const V = 'https://www.gstatic.com/firebasejs/13.5.1/';
  const [{ initializeApp }, A, F] = await Promise.all([
    import(V + 'firebase-app.js'), import(V + 'firebase-auth.js'), import(V + 'firebase-firestore-lite.js')
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app), db = F.getFirestore(app);

  const S = {
    mn: {
      login: 'Нэвтрэх', register: 'Бүртгүүлэх', account: 'Профайл', logout: 'Гарах', close: 'Хаах',
      why: 'Захиалга өгөхийн тулд нэвтэрнэ үү. Анх удаа бол бүртгүүлээрэй.', google: 'Google-ээр үргэлжлүүлэх', or: 'эсвэл имэйлээр',
      name: 'Нэр', phone: 'Утасны дугаар', email: 'Имэйл', pass: 'Нууц үг', passNew: 'Нууц үг (6-аас дээш тэмдэгт)',
      forgot: 'Нууц үгээ мартсан', resetSent: 'Нууц үг сэргээх холбоосыг имэйл рүү тань илгээлээ. Спам хавтсаа бас шалгаарай.',
      needEmail: 'Эхлээд имэйлээ бичнэ үү.', needName: 'Нэрээ бичнэ үү.', needPhone: 'Утасны дугаараа 8 оронтойгоор бичнэ үү.',
      none: 'Танд одоогоор захиалга алга.', loading: 'Ачаалж байна…', loadFail: 'Захиалгыг ачаалж чадсангүй. Интернэтээ шалгаад дахин нээнэ үү.',
      sending: 'Илгээж байна…', done: 'Захиалга хүлээн авлаа', doneText: 'Бид удахгүй тантай утсаар холбогдож баталгаажуулна.', no: 'Захиалгын дугаар', mine: 'Миний захиалгыг харах',
      fail: 'Захиалга илгээгдсэнгүй. Дахин оролдох эсвэл мессежээр илгээнэ үү.', viaSms: 'Мессежээр илгээх',
      sum: 'Нийт', since: 'Бүртгүүлсэн:', back: 'Үргэлжлүүлэн үзэх', shopNow: 'Бараа сонирхох', emptyTab: 'Энэ хэсэгт захиалга алга.',
      tabs: { orders: ['Миний захиалга', 'Захиалсан бараа, явц'], info: ['Хувийн мэдээлэл', 'Нэр, утас, хүргэлтийн хаяг'], login: ['Тохиргоо', 'Нэвтрэх имэйл, нууц үг'], help: ['Тусламж', 'Холбоо барих, асуулт хариулт'] },
      pick: { active: 'Идэвхтэй', delivered: 'Хүргэгдсэн', cancelled: 'Цуцлагдсан', all: 'Бүгд' },
      address: 'Хүргэлтийн хаяг', infoWhy: 'Энд хадгалсан мэдээлэл дараагийн захиалгад тань автоматаар бөглөгдөнө.', save: 'Хадгалах', saved: 'Хадгаллаа.', saveFail: 'Хадгалагдсангүй. Интернэтээ шалгаад дахин оролдоно уу.',
      viaGoogle: 'Та Google бүртгэлээрээ нэвтэрдэг. Нууц үгээ Google дээрээ солино.', passWhy: 'Нууц үг солих холбоосыг энэ имэйл рүү илгээнэ.', passBtn: 'Нууц үг солих', call: 'Утас', where: 'Хаяг', hours: 'Ажлын цаг', faq: 'Асуулт хариулт үзэх',
      status: { new: 'Шинэ', confirmed: 'Баталгаажсан', delivered: 'Хүргэгдсэн', cancelled: 'Цуцлагдсан' },
      err: { 'auth/invalid-credential': 'Имэйл эсвэл нууц үг буруу байна.', 'auth/wrong-password': 'Имэйл эсвэл нууц үг буруу байна.', 'auth/user-not-found': 'Имэйл эсвэл нууц үг буруу байна.', 'auth/email-already-in-use': 'Энэ имэйл бүртгэлтэй байна. "Нэвтрэх" хэсгээр орно уу.', 'auth/weak-password': 'Нууц үг хамгийн багадаа 6 тэмдэгт байна.', 'auth/invalid-email': 'Имэйл хаяг буруу байна.', 'auth/missing-password': 'Нууц үгээ бичнэ үү.', 'auth/missing-email': 'Имэйлээ бичнэ үү.', 'auth/too-many-requests': 'Хэт олон удаа оролдлоо. Түр хүлээгээд дахин оролдоно уу.', 'auth/network-request-failed': 'Интернэт холболтоо шалгана уу.', 'auth/popup-blocked': 'Хөтөч Google-ийн цонхыг хаасан байна. Цонх нээхийг зөвшөөрөх эсвэл имэйлээр нэвтэрнэ үү.' },
      other: 'Алдаа гарлаа. Дахин оролдоно уу.'
    },
    en: {
      login: 'Log in', register: 'Sign up', account: 'Profile', logout: 'Log out', close: 'Close',
      why: 'Log in to place your order. New here? Sign up.', google: 'Continue with Google', or: 'or with email',
      name: 'Name', phone: 'Phone number', email: 'Email', pass: 'Password', passNew: 'Password (6 characters or more)',
      forgot: 'Forgot password', resetSent: 'We emailed you a link to reset your password. Check your spam folder too.',
      needEmail: 'Enter your email first.', needName: 'Enter your name.', needPhone: 'Enter your 8-digit phone number.',
      none: 'You have no orders yet.', loading: 'Loading…', loadFail: 'Your orders could not be loaded. Check your connection and open this again.',
      sending: 'Sending…', done: 'Order received', doneText: 'We will call you soon to confirm.', no: 'Order number', mine: 'See my orders',
      fail: 'The order was not sent. Try again, or send it by text message.', viaSms: 'Send by text message',
      sum: 'Total', since: 'Member since', back: 'Keep browsing', shopNow: 'Browse products', emptyTab: 'No orders here.',
      tabs: { orders: ['My orders', 'What you ordered and its progress'], info: ['My details', 'Name, phone, delivery address'], login: ['Settings', 'Login email, password'], help: ['Help', 'Contact, questions and answers'] },
      pick: { active: 'Active', delivered: 'Delivered', cancelled: 'Cancelled', all: 'All' },
      address: 'Delivery address', infoWhy: 'We fill these in for you on your next order.', save: 'Save', saved: 'Saved.', saveFail: 'Not saved. Check your connection and try again.',
      viaGoogle: 'You log in with Google. Change your password in your Google account.', passWhy: 'We will email a link for changing your password to this address.', passBtn: 'Change password', call: 'Phone', where: 'Address', hours: 'Opening hours', faq: 'Read questions and answers',
      status: { new: 'New', confirmed: 'Confirmed', delivered: 'Delivered', cancelled: 'Cancelled' },
      err: { 'auth/invalid-credential': 'Wrong email or password.', 'auth/wrong-password': 'Wrong email or password.', 'auth/user-not-found': 'Wrong email or password.', 'auth/email-already-in-use': 'This email already has an account. Log in instead.', 'auth/weak-password': 'Use at least 6 characters.', 'auth/invalid-email': 'That email address is not valid.', 'auth/missing-password': 'Enter your password.', 'auth/missing-email': 'Enter your email.', 'auth/too-many-requests': 'Too many attempts. Wait a little and try again.', 'auth/network-request-failed': 'Check your internet connection.', 'auth/popup-blocked': 'Your browser blocked the Google window. Allow it, or use your email.' },
      other: 'Something went wrong. Try again.'
    }
  };
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const s = () => S[shop.lang()];
  const shortNo = id => id.slice(0, 6).toUpperCase();
  const okPhone = v => /^(976)?\d{8}$/.test(v.replace(/\D/g, ''));

  const box = $('account'), btn = $('account-btn');
  let user = null, view = 'login', orders = null, doneId = '', atGate = false;
  // Google refuses to open inside the Facebook and Instagram apps, so those visitors use email
  const google = !/FBAN|FBAV|Instagram/.test(navigator.userAgent);

  function drawButton() { btn.hidden = false; btn.textContent = user ? s().account : s().login; }
  const field = (id, label, type, auto) => `<label class="fld">${label}<input id="${id}" maxlength="${type === 'tel' ? 20 : 100}" type="${type}" autocomplete="${auto}"></label>`;

  function draw() {
    const t = s();
    const x = `<button type="button" class="close" data-act="close" aria-label="${t.close}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>`;
    const reg = view === 'register';
    box.innerHTML = `<form class="body" novalidate><h2 id="account-title">${reg ? t.register : t.login}</h2>${atGate ? `<p>${t.why}</p>` : ''}${google ? `<button type="button" class="main-btn google" data-act="google"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>${t.google}</button><p class="or">${t.or}</p>` : ''}
<div class="tabs"><button type="button" data-act="login" aria-pressed="${!reg}">${t.login}</button><button type="button" data-act="register" aria-pressed="${reg}">${t.register}</button></div>
${reg ? field('a-name', t.name, 'text', 'name') + field('a-phone', t.phone, 'tel', 'tel') : ''}${field('a-email', t.email, 'email', 'email')}${field('a-pass', reg ? t.passNew : t.pass, 'password', reg ? 'new-password' : 'current-password')}
<p class="err" id="a-err" role="alert" hidden></p><button class="main-btn" type="submit">${reg ? t.register : t.login}</button>
${reg ? '' : `<button type="button" class="link-btn" data-act="forgot">${t.forgot}</button>`}</form>${x}`;
  }
  function show(next) { view = next; draw(); if (!box.open) box.showModal(); }
  function say(message, good) { const e = $('a-err'); e.textContent = message; e.classList.toggle('good', !!good); e.hidden = false; }
  const sayError = e => say(s().err[e.code] || s().other);

  // Profile page at #profile: orders, details, settings and help
  const me = $('profile');
  let part = 'orders', pick = 'all', prof = {};
  const inPick = (o, k) => k === 'all' || (k === 'active' ? o.status === 'new' || o.status === 'confirmed' : o.status === k);
  function drawProfile() {
    if (!user) return;
    const t = s(), name = prof.name || user.displayName || user.email;
    me.innerHTML = `<div class="top"><button type="button" class="back" data-me="close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"></path></svg><span>${t.back}</span></button><a href="#top" class="logo"><img src="images/logo-teal.png" alt="DENTISTE' Plus White"></a></div>
<div class="me"><h2 id="profile-title">${t.account}</h2><div>
<div><div class="who"><span aria-hidden="true">${esc([...name][0].toUpperCase())}</span><div><strong>${esc(name)}</strong><p>${esc(user.email)}</p><p>${t.since} ${new Date(user.metadata.creationTime).toLocaleDateString('sv')}</p></div></div>
<nav>${Object.entries(t.tabs).map(([k, v]) => `<button type="button" data-part="${k}" aria-current="${k === part}">${v[0]}<small>${v[1]}</small></button>`).join('')}<button type="button" class="out" data-me="logout">${t.logout}</button></nav></div>
<section id="mine"></section></div></div>`;
    drawPart();
  }
  function drawPart() {
    const t = s(), out = $('mine'), head = `<h3>${t.tabs[part][0]}</h3>`;
    if (part === 'orders') {
      const list = orders && orders.filter(o => inPick(o, pick));
      out.innerHTML = head + (orders === null ? `<p role="status">${t.loading}</p>` : orders === false ? `<p class="err">${t.loadFail}</p>`
        : `<div class="pick">${Object.entries(t.pick).map(([k, v]) => `<button type="button" data-pick="${k}" aria-pressed="${k === pick}">${v} ${orders.filter(o => inPick(o, k)).length}</button>`).join('')}</div>`
        + (list.map(o => `<div class="past"><div><strong>${shortNo(o.id)}</strong><span class="tag">${t.status[o.status] || esc(o.status)}</span></div><p>${o.date.toLocaleDateString('sv')}</p>${o.items.map(i => `<div class="thing">${PRODUCTS[i.no - 1] ? `<img src="${PRODUCTS[i.no - 1].img}" alt="">` : ''}<span>${esc(shop.name(i.no) || i.name)}</span><strong>${i.qty} ${shop.text('pcs')}</strong></div>`).join('')}<div class="all"><span>${t.sum}</span><strong>${money(o.total)}</strong></div></div>`).join('')
        || `<div class="nothing"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"></path></svg><span>${orders.length ? t.emptyTab : t.none}</span>${orders.length ? '' : `<button type="button" class="line-btn" data-me="shop">${t.shopNow}</button>`}</div>`));
    } else if (part === 'info') {
      const f = (id, label, type, auto, max, v) => `<label class="fld">${label}<input id="${id}" type="${type}" autocomplete="${auto}" maxlength="${max}" value="${esc(v || '')}"></label>`;
      out.innerHTML = `${head}<p>${t.infoWhy}</p><form novalidate>${f('p-name', t.name, 'text', 'name', 100, prof.name || user.displayName)}${f('p-phone', t.phone, 'tel', 'tel', 20, prof.phone)}${f('p-addr', t.address, 'text', 'street-address', 300, prof.address)}<p class="err" id="p-msg" role="alert" hidden></p><button class="main-btn" type="submit">${t.save}</button></form>`;
    } else if (part === 'login') {
      const own = user.providerData.some(p => p.providerId === 'password');
      out.innerHTML = `${head}<p>${t.email}: <strong>${esc(user.email)}</strong></p><p>${own ? t.passWhy : t.viaGoogle}</p>${own ? `<p class="err" id="p-msg" role="alert" hidden></p><button type="button" class="line-btn" data-me="pass">${t.passBtn}</button>` : ''}`;
    } else {
      out.innerHTML = `${head}<ul class="help"><li><small>${t.call}</small><a href="tel:80180282">8018 0282</a></li><li><small>${t.hours}</small>${esc(shop.text('hours'))}</li><li><small>${t.where}</small>${esc(shop.text('addr'))}</li><li><a href="#faq">${t.faq}</a></li></ul>`;
    }
  }
  function note(message, good) { const e = $('p-msg'); if (!e) return; e.textContent = message; e.classList.toggle('good', !!good); e.hidden = false; }
  async function loadOrders() {
    const mine = user;
    orders = null; if (part === 'orders') drawPart();
    let got;
    try {
      const snap = await F.getDocs(F.query(F.collection(db, 'orders'), F.where('uid', '==', mine.uid)));
      got = snap.docs.map(d => ({ id: d.id, ...d.data(), date: d.data().createdAt.toDate() })).sort((a, b) => b.date - a.date);
    } catch (e) { got = false; }
    if (user !== mine) return;
    orders = got; if (me.open && part === 'orders') drawPart();
  }
  const leave = () => history.replaceState(null, '', location.pathname + location.search);
  function syncProfile() {
    if (location.hash !== '#profile') { if (me.open) me.close(); return; }
    if (!user) { leave(); show('login'); return; }
    if (me.open) return;
    part = 'orders'; pick = 'all'; orders = null; drawProfile(); me.showModal(); me.scrollTop = 0; loadOrders();
  }
  addEventListener('hashchange', syncProfile);
  me.addEventListener('close', () => { if (location.hash === '#profile') leave(); });
  me.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    const act = b.dataset.me;
    if (b.dataset.part) {
      part = b.dataset.part; me.querySelectorAll('[data-part]').forEach(x => x.setAttribute('aria-current', x === b)); drawPart();
      if (matchMedia('(max-width:960px)').matches) $('mine').scrollIntoView();
    } else if (b.dataset.pick) { pick = b.dataset.pick; drawPart(); me.querySelector(`[data-pick="${pick}"]`).focus(); }
    else if (act === 'close') me.close();
    else if (act === 'shop') { me.close(); location.hash = 'products'; }
    else if (act === 'logout') { await A.signOut(auth); me.close(); }
    else if (act === 'pass') {
      b.disabled = true;
      try { auth.languageCode = shop.lang(); await A.sendPasswordResetEmail(auth, user.email); note(s().resetSent, true); } catch (err) { note(s().err[err.code] || s().other); }
      b.disabled = false;
    }
  };
  me.addEventListener('submit', async e => {
    e.preventDefault();
    const data = { name: $('p-name').value.trim(), phone: $('p-phone').value.trim(), address: $('p-addr').value.trim() };
    if (!data.name) { note(s().needName); return $('p-name').focus(); }
    if (!okPhone(data.phone)) { note(s().needPhone); return $('p-phone').focus(); }
    const send = me.querySelector('[type=submit]'); send.disabled = true;
    try {
      await F.setDoc(F.doc(db, 'users', user.uid), data, { merge: true });
      Object.assign(prof, data); $('f-name').value = data.name; $('f-phone').value = data.phone; $('f-addr').value = data.address;
      me.querySelector('.who strong').textContent = data.name; me.querySelector('.who>span').textContent = [...data.name][0].toUpperCase();
      note(s().saved, true);
    } catch (err) { note(s().saveFail); }
    send.disabled = false;
  });
  const openProfile = () => { if (user) location.hash = 'profile'; else show('login'); };

  btn.onclick = openProfile;
  box.addEventListener('close', () => { atGate = false; });
  box.onclick = async e => {
    if (e.target === box) return box.close();
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close') box.close();
    else if (act === 'login' || act === 'register') { const mail = $('a-email').value; show(act); $('a-email').value = mail; }
    else if (act === 'google') {
      try { const cred = await A.signInWithPopup(auth, new A.GoogleAuthProvider()); $('f-name').value ||= cred.user.displayName || ''; await entered(cred.user); }
      catch (err) { if (!['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(err.code)) sayError(err); }
    }
    else if (act === 'forgot') {
      const mail = $('a-email').value.trim();
      if (!mail) return say(s().needEmail);
      try { auth.languageCode = shop.lang(); await A.sendPasswordResetEmail(auth, mail); say(s().resetSent, true); } catch (err) { sayError(err); }
    }
  };
  box.addEventListener('submit', async e => {
    e.preventDefault();
    const reg = view === 'register', mail = $('a-email').value.trim(), pass = $('a-pass').value;
    const name = reg && $('a-name').value.trim(), phone = reg && $('a-phone').value.trim();
    if (reg && !name) return say(s().needName);
    if (reg && !okPhone(phone)) return say(s().needPhone);
    const send = box.querySelector('[type=submit]'); send.disabled = true;
    try {
      const cred = reg ? await A.createUserWithEmailAndPassword(auth, mail, pass) : await A.signInWithEmailAndPassword(auth, mail, pass);
      user = cred.user;
      if (reg) { $('f-name').value ||= name; $('f-phone').value ||= phone; await saveProfile({ name, phone }); }
      await entered(user);
    } catch (err) { sayError(err); send.disabled = false; }
  });

  // After login from the cart, go on to the delivery details
  async function entered(u) {
    user = u; drawButton(); await fillForm();
    const next = atGate; box.close();
    if (next) shop.setStep(true);
  }
  // The profile only saves typing next time, so a failure here never blocks an order
  const saveProfile = data => F.setDoc(F.doc(db, 'users', user.uid), data, { merge: true }).catch(() => {});
  A.onAuthStateChanged(auth, async u => {
    const left = user && !u;
    user = u; drawButton();
    // Do not leave one customer's details for the next person on this computer
    if (left) for (const id of ['f-name', 'f-phone', 'f-addr', 'f-msg']) $(id).value = '';
    if (left) { shop.setStep(false); prof = {}; orders = null; if (me.open) me.close(); }
    if (u) fillForm();
  });
  // Lets the shop see who registered. Kept apart from saveProfile so that one failing never stops the other
  function saveAccount(p) {
    if (!user.email || p?.email) return;
    const data = { email: user.email, since: Date.parse(user.metadata.creationTime) || Date.now() };
    if (!p?.name && user.displayName) data.name = user.displayName.slice(0, 100);
    saveProfile(data);
  }
  async function fillForm() {
    try {
      const p = (await F.getDoc(F.doc(db, 'users', user.uid))).data();
      saveAccount(p); prof = p || {};
      if (p) for (const k of ['name', 'phone', 'address']) { const el = $({ name: 'f-name', phone: 'f-phone', address: 'f-addr' }[k]); if (!el.value && p[k]) el.value = p[k]; }
    } catch (e) {}
  }

  async function sendOrder(o) {
    const send = $('send-btn');
    send.disabled = true; send.textContent = s().sending; $('order-fail').hidden = true;
    try {
      const ref = await F.addDoc(F.collection(db, 'orders'), { ...o, uid: user.uid, email: user.email, status: 'new', createdAt: F.serverTimestamp() });
      Object.assign(prof, { name: o.name, phone: o.phone, address: o.address });
      saveProfile({ name: o.name, phone: o.phone, address: o.address });
      doneId = shortNo(ref.id); shop.clear(); $('form').hidden = true; $('done').hidden = false; drawDone(); $('done-title').focus();
    } catch (e) { drawFail(); $('order-fail').hidden = false; }
    send.disabled = false; shop.drawSend();
  }
  function drawDone() {
    const t = s();
    $('done').innerHTML = `<h3 id="done-title" tabindex="-1">${t.done}</h3><p>${t.no}: <strong>${doneId}</strong></p><p>${t.doneText}</p><button type="button" class="main-btn alt-btn" id="see-mine">${t.mine}</button>`;
    $('see-mine').onclick = openProfile;
  }
  function drawFail() {
    $('order-fail').innerHTML = `<p class="err" role="alert">${s().fail}</p><button type="button" class="main-btn alt-btn" id="sms-instead">${s().viaSms}</button>`;
    $('sms-instead').onclick = shop.bySms;
  }

  shop.needLogin = () => { if (user) return false; atGate = true; show('register'); return true; };
  shop.submit = o => { if (!shop.needLogin()) sendOrder(o); };
  shop.onRender = () => { drawButton(); if (box.open) draw(); if (me.open) drawProfile(); drawFail(); drawDone(); };
  await auth.authStateReady();
  user = auth.currentUser;
  shop.redraw();
  if (user) await fillForm();
  if (location.hash === '#profile') syncProfile();
}
