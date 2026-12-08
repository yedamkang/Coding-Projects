/* RE : STORY — mobile prototype logic (vanilla JS, no build) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const won = (n) => n.toLocaleString('ko-KR');

// ---------- data ----------
const ITEMS = {
  sewing: { name: '발재봉틀', era: '80s', eraLong: '1980년대', price: 180000, img: 'sewing.jpg', title: '엄마의 첫 원피스를 만든 재봉틀', quote: '엄마의 첫 원피스를 만든',
    text: '“어머니가 결혼 선물로 받은 재봉틀이에요. 이걸로 제 돌 한복을 지으셨어요. 다시 돌려 줄 사람을 찾고 있어요.”' },
  film: { name: '필름 카메라', era: '80s', eraLong: '1980년대', price: 120000, img: 'camera-film.jpg', title: '신혼여행에서 쓴 필름 카메라', quote: '신혼여행에서 쓴 카메라',
    text: '“제주 신혼여행 사진을 전부 이 카메라로 찍었어요. 아직 셔터 소리가 또렷해요.”' },
  cassette: { name: '카세트 플레이어', era: '90s', eraLong: '1990년대', price: 60000, img: 'ex-cassette.jpg', title: '테이프가 늘어날 때까지 들은 플레이어', quote: '테이프가 늘어날 때까지',
    text: '“고3 때 매일 밤 라디오를 녹음해서 들었어요. 테이프가 늘어날 때까지요.”' },
  jagae: { name: '자개 화장대', era: '70s', eraLong: '1970년대', price: 450000, img: 'jagae.jpg', title: '할머니의 혼수품, 자개 화장대', quote: '할머니의 혼수품',
    text: '“할머니가 시집올 때 가져오신 화장대예요. 서랍마다 할머니 냄새가 나요.”' },
  honsu: { name: '법랑 찻잔 세트', era: '80s', eraLong: '1980년대', price: 80000, img: 'ex-honsu.jpg', title: '명절마다 꺼내던 찻잔 세트', quote: '명절마다 꺼내던',
    text: '“손님이 오시는 날에만 꺼내던 찻잔이에요. 이제는 매일 쓰일 곳으로 보내고 싶어요.”' },
};
const TASTES = [['camera', '카메라'], ['bag', '가방'], ['bowl', '그릇'], ['chair', '가구'], ['disc', 'LP · 음향'], ['shirt', '패션'], ['scissors', '재봉 · 공예'], ['tv', '가전 및 전자기기']];
const FAMILY = [['남', '남동생', '“누나가 알아서 보내도 돼”', true], ['딸', '딸', '“난 안 쓸 것 같아”', true], ['이', '이모', '아직 답이 없어요', false]];
const QUESTIONS = [
  ['이 재봉틀은<br><span class="hl">언제 처음</span> 만났나요?', '1984년에 결혼 선물로 받았어요. 그때는 집에 재봉틀 있는 게 자랑이었지요.'],
  ['이걸로<br><span class="hl">무엇을 만드셨어요</span>?', '딸 돌 한복을 지었어요. 밤새 페달을 밟던 소리가 아직도 기억나요.'],
  ['다음 주인에게<br><span class="hl">하고 싶은 말</span>은요?', '아껴 써 줄 사람이면 좋겠어요. 다시 이 재봉틀이 돌아가는 소리를 듣고 싶어요.'],
];
const APPLICANTS = [
  ['서', '김서연', 27, true, '“엄마와 같이 첫 원피스를 만들고 싶어요”'],
  ['준', '이준호', 31, true, '“아내의 수선 일을 돕고 싶어요”'],
  ['유', '최유나', 24, false, '“패션 전공 졸업 작품에 쓸 거예요”'],
];
const POSTS = [
  ['use', 'chat', '밑실이 자꾸 엉켜요', '질문 · 답변 2'],
  ['fix', 'tool', '벨트 교체 후기', '수리 · 답변 3'],
  ['q', 'chat', '부모님 유품 정리하기가 너무 힘드네요', '질문 · 답변 3'],
  ['use', 'video', '노루발 바꾸는 법 (원래 주인 영상)', '사용법 · 조회 98'],
];

const state = { current: null, stack: [], item: 'sewing', price: 150000, method: '입양', taste: new Set(), learn: true, owner: 0, qi: 0, recording: false };

// ---------- router ----------
function go(id, opts = {}) {
  const next = document.getElementById(id);
  if (!next || id === state.current) return;
  const prev = state.current && document.getElementById(state.current);
  if (prev && !opts.back && !opts.replace) state.stack.push(state.current);
  if (prev) {
    prev.classList.remove('active');
    if (!opts.back && !next.classList.contains('fade')) { prev.classList.add('leave-left'); setTimeout(() => prev.classList.remove('leave-left'), 400); }
  }
  if (opts.back) { next.classList.add('from-left'); next.getBoundingClientRect(); next.classList.remove('from-left'); }
  next.classList.add('active');
  $('.scroll', next) && ($('.scroll', next).scrollTop = 0);
  state.current = id;
  $('#statusbar').classList.toggle('light', next.hasAttribute('data-light'));
  history.replaceState(null, '', '#' + id);
  onEnter[id] && onEnter[id](next);
}
function back() { const id = state.stack.pop(); if (id) go(id, { back: true }); }

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1900); }

// ---------- tab bars ----------
const TABS = [['home', 'home', '홈'], ['explore', 'search', '탐색'], ['closet', 'plus', '보내기'], ['community', 'users', '세대'], ['my', 'user', '마이']];
$$('.tabbar').forEach((nav) => {
  nav.innerHTML = TABS.map(([id, ic, l]) => `<button data-go="${id}" data-tabgo class="${nav.dataset.tab === id ? 'on' : ''}">${icon(ic, 24)}<span>${l}</span></button>`).join('');
});

// ---------- global clicks ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-go],[data-back],[data-toast],[data-item],[data-jump]');
  if (!t) return;
  if (t.matches('[data-jump]')) { state.stack = []; go(t.dataset.jump, { replace: true }); return; }
  if (t.hasAttribute('data-back')) return back();
  if (t.dataset.item) { state.item = t.dataset.item; return go('story'); }
  if (t.dataset.toast) toast(t.dataset.toast);
  if (t.dataset.go) go(t.dataset.go, t.hasAttribute('data-tabgo') ? { replace: true } : {});
});

// single-select groups
$$('[data-single]').forEach((g) => g.addEventListener('click', (e) => {
  const b = e.target.closest('[data-val]'); if (!b) return;
  $$('[data-val]', g).forEach((x) => x.classList.toggle('on', x === b));
  const key = g.dataset.single;
  state[key] = b.dataset.val;
  $$(`[data-need="${key}"]`).forEach((btn) => (btn.disabled = false));
  if (key === 'gtab') renderPosts(b.dataset.val);
  if (key === 'method') state.method = b.dataset.val;
}));

// ---------- onboarding ----------
let splashT;
const onEnter = {
  splash() { clearTimeout(splashT); splashT = setTimeout(() => state.current === 'splash' && go('intro'), 2200); },
  story() { renderStory(); },
  explore() { renderList(); },
  vote() { renderFamily(); },
  capture() { resetCapture(); },
  interview() { resetInterview(); },
  storyedit() { countStory(); },
  review() { renderReview(); },
  choose() { renderApplicants(); },
  group() { renderPosts('all'); },
};

const taste = $('.taste');
taste.innerHTML = TASTES.map(([ic, l]) => `<button class="opt" data-t="${l}"><span class="ti">${icon(ic, 22)}</span><b>${l}</b></button>`).join('');
taste.addEventListener('click', (e) => {
  const b = e.target.closest('.opt'); if (!b) return;
  b.classList.toggle('on');
  b.classList.contains('on') ? state.taste.add(b.dataset.t) : state.taste.delete(b.dataset.t);
  $('[data-need="taste"]').disabled = state.taste.size === 0;
});

// ---------- explore ----------
const ERAS = ['전체', '70s', '80s', '90s'];
let era = '전체';
$('#eras').innerHTML = ERAS.map((x) => `<button class="chip ${x === era ? 'on' : ''}" data-era="${x}">${x}</button>`).join('');
$('#eras').addEventListener('click', (e) => { const b = e.target.closest('[data-era]'); if (!b) return; era = b.dataset.era; $$('#eras .chip').forEach((c) => c.classList.toggle('on', c === b)); renderList(); });
$('#q').addEventListener('input', renderList);
function renderList() {
  const q = $('#q').value.trim();
  const rows = Object.entries(ITEMS).filter(([, it]) => (era === '전체' || it.era === era) && (!q || (it.name + it.quote + it.title).includes(q)));
  $('#list').innerHTML = rows.length ? rows.map(([k, it]) => `<button class="lrow" data-item="${k}"><img src="../assets/img/${it.img}" alt=""><span class="tx"><b>${it.name}</b><small>“${it.quote}”</small></span><span class="badge">${it.era}</span></button>`).join('') : '<p class="empty">찾는 물건이 없어요. 다른 말로 검색해 보세요.</p>';
}

// ---------- story card ----------
let playT, playing = false, elapsed = 0;
const WAVE = [6,10,14,8,16,12,6,14,16,10,8,12,16,10,6,12,14,8,10,14,6,10,12,8,6,10,8,6];
$('#wave').innerHTML = WAVE.map((h) => `<span style="height:${h}px"></span>`).join('');
function renderStory() {
  const it = ITEMS[state.item];
  $('#s-img').src = '../assets/img/' + it.img; $('#s-title').textContent = it.title; $('#s-era').textContent = it.eraLong;
  $('#s-price').textContent = won(it.price) + '원'; $('#s-text').textContent = it.text; $('#s-ai').textContent = 'AI 판별 · ' + it.eraLong;
  stopVoice(); elapsed = 0; paintWave();
}
function paintWave() { $$('#wave span').forEach((s, i) => s.classList.toggle('on', i / WAVE.length < elapsed / 72)); const left = 72 - elapsed; $('#vtime').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; }
function stopVoice() { playing = false; clearInterval(playT); $('#voice').classList.remove('playing'); $('#voice .play').innerHTML = icon('play', 16); }
$('#voice').addEventListener('click', () => {
  if (playing) return stopVoice();
  playing = true; $('#voice').classList.add('playing'); $('#voice .play').innerHTML = icon('pause', 16, 3);
  playT = setInterval(() => { elapsed = Math.min(72, elapsed + 3); paintWave(); if (elapsed >= 72) { stopVoice(); elapsed = 0; } }, 250);
});
$('#like').addEventListener('click', (e) => { e.currentTarget.classList.toggle('on'); toast(e.currentTarget.classList.contains('on') ? '찜 목록에 담았어요' : '찜을 취소했어요'); });

// ---------- apply ----------
$('#plan').addEventListener('input', () => ($('#send-apply').disabled = !$('#plan').value.trim()));
$('#learn').addEventListener('click', (e) => { state.learn = !state.learn; e.currentTarget.classList.toggle('on', state.learn); });
$('#want').addEventListener('input', (e) => { const n = +e.target.value.replace(/\D/g, ''); e.target.value = n ? won(n) : ''; });
$('#send-apply').addEventListener('click', () => {
  $('#my-plan').textContent = '“' + $('#plan').value.trim() + '”';
  $('#my-meta').textContent = `${ITEMS[state.item].name} · 희망 가격 ${$('#want').value || '150,000'}원${state.learn ? ' · 사용법 배우기' : ''}`;
  go('applied');
});

// ---------- family vote ----------
function renderFamily() {
  const done = FAMILY.filter((f) => f[3]).length;
  $('#vcount').textContent = done; $('#vcount2').textContent = done; $('#vbar').style.width = (done / 3) * 100 + '%';
  $('#family').innerHTML = FAMILY.map(([i, n, q, ok]) => `<div class="fam ${ok ? '' : 'wait'}"><span class="av" style="width:44px;height:44px;${ok ? 'background:var(--burg-t)' : ''}">${i}</span><span class="tx"><b>${n}</b><small>${ok ? '동의 완료' : q}</small></span><span class="chk ${ok ? 'on' : ''}">${icon('check', 14, 3)}</span></div>`).join('');
}
$('#reask').addEventListener('click', () => { toast('이모에게 다시 물어봤어요'); setTimeout(() => { FAMILY[2][3] = true; FAMILY[2][2] = '동의 완료'; if (state.current === 'vote') renderFamily(); toast('이모도 동의했어요'); }, 1800); });

// ---------- capture ----------
let shots = 0, aiT;
function resetCapture() {
  shots = 0; renderShots(); $('#cap-next').disabled = true;
  const chip = $('#aichip span'); chip.textContent = 'AI가 알아보는 중…';
  clearTimeout(aiT); aiT = setTimeout(() => (chip.textContent = 'AI가 알아보는 중 · 재봉틀 같아요'), 1400);
}
function renderShots() { $('#shots').innerHTML = Array.from({ length: 4 }, (_, i) => (i < shots ? '<img src="../assets/img/sewing.jpg" alt="">' : `<span>${icon('plus', 20)}</span>`)).join(''); }
$('#shutter').addEventListener('click', () => {
  const vf = $('.viewfinder'); vf.classList.remove('flash'); vf.getBoundingClientRect(); vf.classList.add('flash');
  if (shots < 4) shots++; renderShots(); $('#cap-next').disabled = false;
  if (shots === 1) $('#aichip span').textContent = '발재봉틀 · 1980년대로 보여요';
});

// ---------- interview ----------
let typeT, wavesT;
$('#trwave').innerHTML = Array.from({ length: 22 }, () => '<span style="height:6px"></span>').join('');
function resetInterview() { state.qi = 0; showQ(); }
function showQ() {
  const [q] = QUESTIONS[state.qi];
  $('#qtext').innerHTML = q; $('#qpre').textContent = `AI가 이야기를 물어볼게요 · ${state.qi + 1} / ${QUESTIONS.length}`;
  $('#trtext').textContent = '마이크를 누르고 편하게 말해 주세요'; $('#trtext').classList.add('ph');
  $('#qnext').disabled = true; $('#qnext').textContent = state.qi === QUESTIONS.length - 1 ? '이야기 정리하기' : '다음 질문';
  stopRec();
}
function stopRec() { state.recording = false; $('#mic').classList.remove('rec'); $('#micp').textContent = '눌러서 말하기'; clearInterval(typeT); clearInterval(wavesT); $$('#trwave span').forEach((s) => (s.style.height = '6px')); }
$('#mic').addEventListener('click', () => {
  if (state.recording) { stopRec(); return; }
  state.recording = true; $('#mic').classList.add('rec'); $('#micp').textContent = '듣고 있어요 · 다 말하면 다시 눌러 주세요';
  const full = '“' + QUESTIONS[state.qi][1] + '”'; let i = 0;
  $('#trtext').classList.remove('ph'); $('#trtext').textContent = '';
  wavesT = setInterval(() => $$('#trwave span').forEach((s) => (s.style.height = 6 + Math.random() * 20 + 'px')), 120);
  typeT = setInterval(() => { i += 2; $('#trtext').textContent = full.slice(0, i); if (i >= full.length) { stopRec(); $('#qnext').disabled = false; } }, 55);
});
$('#redo').addEventListener('click', () => showQ());
$('#qnext').addEventListener('click', () => {
  if (state.qi < QUESTIONS.length - 1) { state.qi++; showQ(); }
  else { $('#sbody').value = QUESTIONS.map((q) => q[1]).join(' '); go('storyedit'); }
});

// ---------- story edit ----------
function countStory() { $('#scount').textContent = $('#sbody').value.length; }
$('#sbody').addEventListener('input', countStory);

// ---------- price ----------
function setPrice(v) { state.price = Math.max(120000, Math.min(180000, v)); $('#pval').textContent = won(state.price) + '원'; $('#prange').value = state.price; const p = (state.price - 120000) / 60000 * 100; $('#prange').style.background = ''; }
$('#minus').addEventListener('click', () => setPrice(state.price - 5000));
$('#plus').addEventListener('click', () => setPrice(state.price + 5000));
$('#prange').addEventListener('input', (e) => setPrice(+e.target.value));

// ---------- review ----------
function renderReview() {
  $('#rv-method').textContent = state.method; $('#rv-badge').textContent = state.method + ' · 발재봉틀';
  $('#rv-title').textContent = $('#stitle').value; $('#rv-price').textContent = won(state.price); $('#rv-body').textContent = $('#sbody').value;
  $('#publish').textContent = state.method + ' 글 등록하기';
}
$('#publish').addEventListener('click', () => { toast('입양 글이 올라갔어요. 신청이 오면 알려 드릴게요'); state.stack = []; setTimeout(() => go('notif', { replace: true }), 900); });

// ---------- choose owner ----------
function renderApplicants() {
  $('#applicants').innerHTML = APPLICANTS.map(([i, n, a, learn, q], k) => `<button class="opt applicant ${k === state.owner ? 'on' : ''}" data-val="${k}"><span class="ini">${i}</span><span class="tx"><span class="nm"><b>${n}</b><small>${a}</small>${learn ? '<span class="badge" style="background:#fff">사용법 배우기 희망</span>' : ''}</span><p>${q}</p></span><span class="chk">${icon('check', 14, 3)}</span></button>`).join('');
}
$('#applicants').addEventListener('click', (e) => { const b = e.target.closest('[data-val]'); if (!b) return; state.owner = +b.dataset.val; $('#pick').textContent = APPLICANTS[state.owner][1] + ' 님에게 보내기'; });
$('#pick').addEventListener('click', () => { toast(APPLICANTS[state.owner][1] + ' 님에게 보내기로 했어요'); $$('#notif .nrow')[0].classList.add('read'); setTimeout(back, 900); });

// ---------- news reply sheet ----------
const sheet = (on) => { $('#sheet').classList.toggle('show', on); $('#sheetbg').classList.toggle('show', on); };
$('#reply').addEventListener('click', () => sheet(true));
$('#sheetbg').addEventListener('click', () => sheet(false));
$('#sheetclose').addEventListener('click', () => sheet(false));
$('#sendreply').addEventListener('click', () => {
  const txt = $('#replytext').value.trim(); if (!txt) return;
  $('#reply-box').innerHTML = `<div class="card reply-card"><b style="font-size:13px;color:var(--burg)">내 답장</b><p style="margin-top:6px;line-height:1.6">${txt.replace(/</g, '&lt;')}</p></div>`;
  sheet(false); toast('답장을 보냈어요');
});

// ---------- community ----------
function renderPosts(k) {
  const list = POSTS.filter((p) => k === 'all' || p[0] === k);
  $('#posts').innerHTML = list.map(([, ic, t, m]) => `<button class="row" data-toast="글을 여는 중이에요"><span class="ti2" style="width:52px;height:52px">${icon(ic, 22)}</span><span class="tx"><b>${t}</b><small>${m}</small></span>${icon('chev', 20)}</button>`).join('') || '<p class="empty">아직 글이 없어요</p>';
}
$('#video').addEventListener('click', () => toast('영상을 재생해요 · 실 거는 법 3:20'));

// ---------- shop / settings ----------
$('#book').addEventListener('click', () => toast(`${state.store || '성수'} 샵인샵 · 토요일 오후 2시로 예약했어요`));
$('#bigtext').addEventListener('click', (e) => { e.currentTarget.classList.toggle('on'); $('#phone').classList.toggle('big-text', e.currentTarget.classList.contains('on')); });
$$('[data-tg]').forEach((b) => b.addEventListener('click', () => b.classList.toggle('on')));

// ---------- scale the device to fit the window ----------
function fit() {
  const d = $('#device'); if (innerWidth <= 500) { d.style.transform = ''; return; }
  const s = Math.min(1, (innerHeight - 40) / 898); d.style.transform = `scale(${s})`; d.style.margin = `${(898 * s - 898) / 2}px ${(426 * s - 426) / 2}px`;
}
addEventListener('resize', fit); fit();

hydrateIcons();
renderShots();
go(location.hash.slice(1) && document.getElementById(location.hash.slice(1)) ? location.hash.slice(1) : 'splash', { replace: true });
