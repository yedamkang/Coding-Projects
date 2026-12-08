/* RE : STORY — shop-in-shop kiosk prototype */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
hydrateIcons();

const QS = [
  ['이 재봉틀은<br><span class="hl">언제 처음</span> 만났나요?', '1984년에 결혼 선물로 받았어요. 이걸로 딸 돌 한복을 지었지요.'],
  ['이걸로<br><span class="hl">무엇을 만드셨어요</span>?', '아이들 옷은 전부 이걸로 만들었어요. 밤마다 페달 소리가 났지요.'],
  ['다음 주인에게<br><span class="hl">하고 싶은 말</span>은요?', '아껴 써 줄 분이면 좋겠어요. 다시 돌아가는 소리를 듣고 싶어요.'],
];
const SAY = {
  k1: '물건에 담긴 이야기를 말로 남겨 보세요. 물건 등록 시작하기를 눌러 주세요.',
  k2: '화면 바로 아래 칸에 물건을 올려 주세요. 카메라가 사진을 찍고 무게와 크기를 재요.',
  k3: '질문에 말로 답해 주세요. 마이크 버튼을 누르고 말씀하시면 돼요.',
  k4: 'AI가 추천 가격을 측정했어요. 추천 가격은 십오만 원이에요.',
  k5: '이 물건을 어떻게 보낼지 골라 주세요. 입양, 바로 판매, 보관과 온라인 전시, 기증이 있어요.',
  k6: '꼬리표가 나오고 있어요. 왼쪽 출력구에서 꼬리표를 받아 물건에 달아 주세요.',
};
let cur = 'k1', method = '입양', price = 150000, timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// step dots
$$('.ksteps').forEach((el) => { const n = +el.dataset.n; el.innerHTML = [1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? 'on' : ''} ${i === n ? 'cur' : ''}"></i>`).join('') + ` ${n} / 5`; });

function go(id) {
  if (id === cur) return;
  clearTimers(); stopRec();
  const prev = $('#' + cur); prev.classList.remove('active'); prev.classList.add('out'); setTimeout(() => prev.classList.remove('out'), 450);
  $('#' + id).classList.add('active'); cur = id;
  enter[id] && enter[id]();
  idle();
}
const enter = {
  k1() { resetHardware(); },
  k2() { capture(); },
  k3() { qi = 0; showQ(); },
  k4() { countUp(); },
  k6() { printTag(); },
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) go(b.dataset.k); idle(); });

let toastT;
function toast(m) { const t = $('#ktoast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2000); }
$('#call').addEventListener('click', () => toast('직원을 불렀어요. 잠시만 기다려 주세요'));
$('#findqr').addEventListener('click', () => toast('꼬리표의 QR을 카메라에 보여 주세요'));

// ---------- hardware ----------
function resetHardware() { $('#item').classList.remove('in'); $('#beam').classList.remove('on'); $('#led').classList.remove('on'); $('#minitag').classList.remove('out'); }

// ---------- K2 capture ----------
function capture() {
  const cam = $('.kcam'), chip = $('#kchip span');
  cam.classList.remove('has'); $('#kbar').style.width = '0'; $('#kshots').textContent = '360° 촬영 · 0 / 8';
  $('#kw').textContent = '– kg'; $('#ks').textContent = '– cm'; chip.textContent = '물건을 기다리고 있어요';
  $('#k2cta').hidden = true; $('#kdown').hidden = false;
  later(() => { $('#item').classList.add('in'); }, 700);
  later(() => { cam.classList.add('has'); $('#led').classList.add('on'); $('#beam').classList.add('on'); $('.kscan').classList.add('on'); chip.textContent = 'AI가 알아보는 중…'; $('#kdown').hidden = true; }, 1500);
  for (let i = 1; i <= 8; i++) later(() => { $('#kbar').style.width = (i / 8) * 100 + '%'; $('#kshots').textContent = `360° 촬영 · ${i} / 8`; }, 1500 + i * 420);
  later(() => { chip.textContent = 'AI가 알아보는 중 · 재봉틀 같아요'; }, 2600);
  later(() => { $('#kw').textContent = '12.4 kg'; }, 3200);
  later(() => { $('#ks').textContent = '38 × 20 × 30 cm'; }, 3800);
  later(() => { chip.textContent = '발재봉틀 · 1980년대로 보여요'; $('#led').classList.remove('on'); $('#beam').classList.remove('on'); $('.kscan').classList.remove('on'); $('#k2cta').hidden = false; }, 5000);
}

// ---------- K3 interview ----------
let qi = 0, rec = false, typeT, waveT;
$('#kwave').innerHTML = Array.from({ length: 26 }, () => '<span></span>').join('');
function showQ() {
  $('#kq').innerHTML = QS[qi][0]; $('#kqpre').textContent = `AI가 물어볼게요 · 질문 ${qi + 1} / 3`;
  $('#ktr').textContent = '마이크를 누르고 말씀해 주세요'; $('#ktr').classList.add('ph');
  $('#knext').disabled = true; $('#knext').textContent = qi === 2 ? '가격 보러 가기' : '다음 질문';
}
function stopRec() { rec = false; $('#kmic').classList.remove('rec'); $('#kmicp').textContent = '눌러서 말하기'; clearInterval(typeT); clearInterval(waveT); $$('#kwave span').forEach((s) => (s.style.height = '12px')); }
$('#kmic').addEventListener('click', () => {
  if (rec) return stopRec();
  rec = true; $('#kmic').classList.add('rec'); $('#kmicp').textContent = '듣고 있어요 · 다 말하면 버튼을 다시 눌러 주세요';
  const full = '“' + QS[qi][1] + '”'; let i = 0; $('#ktr').classList.remove('ph'); $('#ktr').textContent = '';
  waveT = setInterval(() => $$('#kwave span').forEach((s) => (s.style.height = 12 + Math.random() * 48 + 'px')), 110);
  typeT = setInterval(() => { i += 2; $('#ktr').textContent = full.slice(0, i); if (i >= full.length) { stopRec(); $('#knext').disabled = false; } }, 60);
});
$('#kredo').addEventListener('click', showQ);
$('#knext').addEventListener('click', () => { if (qi < 2) { qi++; showQ(); } else go('k4'); });

// ---------- K4 price ----------
function paintPrice() { $('#kpval').textContent = price.toLocaleString('ko-KR') + '원'; const p = ((price - 120000) / 60000) * 100; $('#krfill').style.width = p + '%'; $('#krknob').style.left = p + '%'; }
function countUp() {
  let v = 0; $('#krfill').style.width = '0'; $('#krknob').style.left = '0';
  const step = () => { v = Math.min(price, v + 6000); $('#kpval').textContent = v.toLocaleString('ko-KR') + '원'; if (v < price) timers.push(setTimeout(step, 22)); else paintPrice(); };
  step();
}
$('#kself').addEventListener('click', () => { const on = $('#kminus').hidden; $('#kminus').hidden = $('#kplus').hidden = !on; $('#kself').textContent = on ? '추천 가격으로' : '직접 정하기'; if (!on) { price = 150000; paintPrice(); } });
$('#kminus').addEventListener('click', () => { price = Math.max(120000, price - 5000); paintPrice(); });
$('#kplus').addEventListener('click', () => { price = Math.min(180000, price + 5000); paintPrice(); });

// ---------- K5 method ----------
$('#kopts').addEventListener('click', (e) => { const b = e.target.closest('.kopt'); if (!b) return; $$('.kopt').forEach((x) => x.classList.toggle('on', x === b)); method = b.dataset.v; });

// ---------- K6 tag ----------
function drawQR() {
  const c = $('#qr'), x = c.getContext('2d'), n = 25, s = c.width / n; let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#1f1a1c';
  for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) {
    const finder = (r < 7 && q < 7) || (r < 7 && q >= n - 7) || (r >= n - 7 && q < 7);
    if (!finder && rnd() > 0.5) x.fillRect(q * s, r * s, s, s);
  }
  [[0, 0], [0, n - 7], [n - 7, 0]].forEach(([r, q]) => { x.fillRect(q * s, r * s, 7 * s, 7 * s); x.fillStyle = '#fff'; x.fillRect((q + 1) * s, (r + 1) * s, 5 * s, 5 * s); x.fillStyle = '#1f1a1c'; x.fillRect((q + 2) * s, (r + 2) * s, 3 * s, 3 * s); });
}
function printTag() {
  $('#kmethod').textContent = method.includes('보관') ? '보관 · 온라인 전시' : `${method} · ${price.toLocaleString('ko-KR')}원`;
  $('#ktag').classList.remove('in'); $('#minitag').classList.remove('out');
  later(() => { $('#ktag').classList.add('in'); $('#minitag').classList.add('out'); }, 300);
}
$('#kdone').addEventListener('click', () => { toast('등록이 끝났어요. 고맙습니다!'); later(() => go('k1'), 1500); });

// ---------- accessibility ----------
$('#kbig').addEventListener('click', (e) => { $('#kstage').classList.toggle('big'); e.currentTarget.classList.toggle('on'); });
$('#ksay').addEventListener('click', () => {
  if (!('speechSynthesis' in window)) return toast('이 브라우저는 음성 안내를 지원하지 않아요');
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(SAY[cur]); u.lang = 'ko-KR'; u.rate = 0.95; speechSynthesis.speak(u);
});

// ---------- idle reset (30s) ----------
let idleT;
function idle() { clearTimeout(idleT); idleT = setTimeout(() => { if (cur !== 'k1') { toast('처음 화면으로 돌아갈게요'); setTimeout(() => go('k1'), 1200); } }, 30000); }
document.addEventListener('pointerdown', idle);

// ---------- fit machine to window ----------
function fit() { const m = $('#machine'); const h = m.offsetHeight; const s = Math.min(1, (innerHeight - 40) / h, (innerWidth - 40) / 600); m.style.transform = `scale(${s})`; m.style.margin = `${(h * s - h) / 2}px ${(560 * s - 560) / 2}px`; }
addEventListener('resize', fit); addEventListener('load', fit); fit();

drawQR(); paintPrice(); idle();
