import { firebaseConfig } from './firebase-config.js';

const $ = id => document.getElementById(id);
const only = id => ['off', 'login', 'denied', 'main'].forEach(x => { $(x).hidden = x !== id; });
if (firebaseConfig) start(); else only('off');

async function start() {
  const V = 'https://www.gstatic.com/firebasejs/13.5.1/';
  const [{ initializeApp }, A, F] = await Promise.all([
    import(V + 'firebase-app.js'), import(V + 'firebase-auth.js'), import(V + 'firebase-firestore.js')
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app), db = F.getFirestore(app);

  const STATUS = { new: 'Шинэ', confirmed: 'Баталгаажсан', delivered: 'Хүргэгдсэн', cancelled: 'Цуцлагдсан' };
  const options = cur => Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${k === cur ? ' selected' : ''}>${v}</option>`).join('');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const day = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const time = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const shortNo = id => id.slice(0, 6).toUpperCase();
  const title = document.title;
  let orders = [], stop = null, unseen = 0;

  $('filter').insertAdjacentHTML('beforeend', options());
  $('from').value = day(new Date(Date.now() - 30 * 864e5));

  $('login').onsubmit = async e => {
    e.preventDefault(); $('login-err').hidden = true;
    try { await A.signInWithEmailAndPassword(auth, $('mail').value.trim(), $('pass').value); $('pass').value = ''; }
    catch (err) {
      $('login-err').textContent = err.code === 'auth/network-request-failed' ? 'Интернэт холболтоо шалгана уу.'
        : err.code === 'auth/too-many-requests' ? 'Хэт олон удаа оролдлоо. Түр хүлээнэ үү.' : 'Имэйл эсвэл нууц үг буруу байна.';
      $('login-err').hidden = false;
    }
  };
  $('google').onclick = () => A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(err => {
    if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(err.code)) return;
    $('login-err').textContent = 'Google-ээр нэвтэрч чадсангүй. Дахин оролдоно уу.'; $('login-err').hidden = false;
  });
  $('logout').onclick = () => A.signOut(auth);
  $('recheck').onclick = () => enter(auth.currentUser);
  A.onAuthStateChanged(auth, enter);

  async function enter(user) {
    if (stop) { stop(); stop = null; }
    orders = []; $('list').textContent = ''; $('logout').hidden = !user; $('people').textContent = ''; $('tabs').hidden = true;
    if (!user) return only('login');
    let admin = false;
    try { admin = (await F.getDoc(F.doc(db, 'admins', user.uid))).exists(); } catch (e) {}
    if (auth.currentUser !== user) return;
    if (!admin) { $('uid').textContent = user.uid; return only('denied'); }
    only('main'); $('tabs').hidden = false; tab('orders'); listen();
  }

  // Live list for the chosen dates. Firestore pushes every new order and change here.
  function listen() {
    if (stop) stop();
    const parts = [F.collection(db, 'orders'), F.orderBy('createdAt', 'desc')];
    if ($('from').value) parts.push(F.where('createdAt', '>=', new Date($('from').value + 'T00:00')));
    if ($('to').value) { const end = new Date($('to').value + 'T00:00'); end.setDate(end.getDate() + 1); parts.push(F.where('createdAt', '<', end)); }
    let first = true;
    $('err').hidden = true; $('sum').textContent = 'Ачаалж байна…';
    stop = F.onSnapshot(F.query(...parts), snap => {
      orders = snap.docs.map(d => ({ id: d.id, ...d.data(), date: d.data().createdAt.toDate() }));
      const added = first ? 0 : snap.docChanges().filter(c => c.type === 'added').length;
      first = false; draw();
      if (added) alertNew(added);
    }, () => fail('Захиалгыг ачаалж чадсангүй. Хуудсыг дахин нээнэ үү.'));
  }
  // Two views: the orders, and everyone who registered with what they ordered
  function tab(name) {
    $('orders-tab').hidden = name !== 'orders'; $('people-tab').hidden = name !== 'people';
    $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === name));
    if (name === 'people') loadPeople();
  }
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.tab); };
  async function loadPeople() {
    const me = auth.currentUser;
    $('people-err').hidden = true; $('people-sum').textContent = 'Ачаалж байна…';
    let users = [], all;
    try { all = (await F.getDocs(F.collection(db, 'orders'))).docs.map(d => ({ id: d.id, ...d.data(), date: d.data().createdAt.toDate() })); }
    catch (e) { all = null; }
    try { users = (await F.getDocs(F.collection(db, 'users'))).docs.map(d => ({ uid: d.id, ...d.data() })); }
    catch (e) {
      $('people-err').textContent = e.code === 'permission-denied' ? 'Firebase-ийн дүрмийг (Rules) шинэчлээгүй тул зөвхөн захиалга өгсөн хүмүүс харагдаж байна.' : 'Жагсаалтыг бүрэн ачаалж чадсангүй. Дахин нээнэ үү.';
      $('people-err').hidden = false;
    }
    if (auth.currentUser !== me) return;
    if (!all) { $('people-sum').textContent = ''; $('people-err').textContent = 'Жагсаалтыг ачаалж чадсангүй. Дахин нээнэ үү.'; $('people-err').hidden = false; return; }
    all.sort((a, b) => b.date - a.date);
    const map = new Map(users.map(u => [u.uid, { ...u, orders: [] }]));
    for (const o of all) {
      if (!map.has(o.uid)) map.set(o.uid, { uid: o.uid, orders: [] });
      const p = map.get(o.uid); p.orders.push(o);
      for (const k of ['name', 'phone', 'address', 'email']) p[k] ||= o[k];
    }
    const last = p => Math.max(p.since || 0, p.orders[0] ? +p.orders[0].date : 0);
    const people = [...map.values()].sort((a, b) => last(b) - last(a));
    $('people-sum').innerHTML = `<strong>${people.length}</strong> хүн, үүнээс <strong>${people.filter(p => p.orders.length).length}</strong> нь захиалга өгсөн`;
    $('people').innerHTML = people.length ? people.map(p => `<article class="order person">
<div><small>Бүртгүүлсэн</small><p>${p.since ? day(new Date(p.since)) : '-'}</p></div>
<div class="who"><strong>${esc(p.name || 'Нэр бичээгүй')}</strong>${p.phone ? `<p><a href="tel:${esc(p.phone.replace(/[^\d+]/g, ''))}">${esc(p.phone)}</a></p>` : ''}${p.address ? `<p>${esc(p.address)}</p>` : ''}<small>${esc(p.email || '')}</small></div>
<div class="what">${p.orders.map(o => `<div><small>${shortNo(o.id)}, ${day(o.date)}, ${STATUS[o.status] || esc(o.status)}</small>${o.items.map(i => `<p>${esc(i.name)}: <strong>${i.qty} ш</strong></p>`).join('')}</div>`).join('') || '<small>Захиалга өгөөгүй</small>'}</div>
<div><small>${p.orders.length} захиалга</small><p class="total">${money(p.orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0))}</p></div></article>`).join('') : '<p>Бүртгүүлсэн хүн алга.</p>';
  }
  $('from').onchange = $('to').onchange = listen;
  $('filter').onchange = draw;
  function fail(message) { $('err').textContent = message; $('err').hidden = false; }

  const shown = () => orders.filter(o => !$('filter').value || o.status === $('filter').value);
  // The browser sends the prices, so compare them with the shop's own list before trusting a total
  const listTotal = o => o.items.reduce((sum, i) => sum + (PRODUCTS[i.no - 1]?.price ?? 0) * i.qty, 0);

  function draw() {
    const list = shown(), active = list.filter(o => o.status !== 'cancelled');
    $('sum').innerHTML = `<strong>${list.length}</strong> захиалга, нийт <strong>${money(active.reduce((s, o) => s + o.total, 0))}</strong>${active.length < list.length ? ' (цуцлагдсаныг оруулаагүй)' : ''}`;
    $('excel').disabled = !list.length;
    $('list').innerHTML = list.length ? list.map(o => `<article class="order ${o.status === 'new' ? 'new' : ''}" data-id="${esc(o.id)}">
<div><strong>${shortNo(o.id)}</strong><p>${day(o.date)}<br>${time(o.date)}</p></div>
<div class="who"><strong>${esc(o.name)}</strong><p><a href="tel:${esc(o.phone.replace(/[^\d+]/g, ''))}">${esc(o.phone)}</a></p><p>${esc(o.address) || '<small>Хаяг бичээгүй</small>'}</p><small>${esc(o.email)}</small></div>
<div class="what">${o.items.map(i => `<p>${esc(i.name)}: <strong>${i.qty} ш</strong></p>`).join('')}${o.note ? `<p><small>${esc(o.note)}</small></p>` : ''}</div>
<div><p class="total">${money(o.total)}</p>${o.status === 'new' && listTotal(o) !== o.total ? `<p class="err">Одоогийн үнээр ${money(listTotal(o))}</p>` : ''}</div>
<div><select aria-label="Төлөв, ${shortNo(o.id)}">${options(o.status)}</select></div></article>`).join('') : '<p>Энэ хугацаанд захиалга алга.</p>';
  }
  $('list').onchange = async e => {
    $('err').hidden = true;
    try { await F.updateDoc(F.doc(db, 'orders', e.target.closest('.order').dataset.id), { status: e.target.value }); }
    catch (err) { fail('Төлөв хадгалагдсангүй. Дахин оролдоно уу.'); draw(); }
  };

  // New order: short sound, and a count in the tab title while the tab is in the background
  function alertNew(n) {
    if (document.hidden) { unseen += n; document.title = `(${unseen}) Шинэ захиалга`; }
    try {
      const ac = new AudioContext(), osc = ac.createOscillator(), gain = ac.createGain();
      gain.gain.value = 0.15; osc.frequency.value = 880; osc.connect(gain).connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + 0.25); osc.onended = () => ac.close();
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { unseen = 0; document.title = title; } });

  $('excel').onclick = async () => {
    const head = v => ({ value: v, fontWeight: 'bold', backgroundColor: '#E6F2EA', wrap: true });
    const num = v => ({ value: v, type: Number, format: '#,##0' });
    const rows = shown().map(o => [shortNo(o.id), day(o.date), time(o.date), o.name, o.phone, o.address, o.email,
      ...PRODUCTS.map((_, i) => { const it = o.items.find(x => x.no === i + 1); return it ? num(it.qty) : null; }),
      num(o.total), STATUS[o.status] || o.status, o.note].map(v => v === '' ? null : v));
    const data = [['Дугаар', 'Огноо', 'Цаг', 'Нэр', 'Утас', 'Хаяг', 'Имэйл', ...PRODUCTS.map(p => p.name + ', ш'), 'Нийт дүн, ₮', 'Төлөв', 'Тайлбар'].map(head), ...rows];
    const columns = [10, 12, 8, 20, 14, 36, 26, ...PRODUCTS.map(() => 14), 14, 14, 36].map(width => ({ width }));
    try { await writeXlsxFile(data, { columns, sheet: 'Захиалга', stickyRowsCount: 1 }).toFile(`dentiste-zahialga-${day(new Date())}.xlsx`); }
    catch (e) { fail('Excel файл үүсгэж чадсангүй. Дахин оролдоно уу.'); }
  };
}
