const STORAGE_KEY = 'freshday-foods-v1';
const icons = { '유제품':'🥛', '채소':'🥬', '과일':'🍎', '육류':'🥩', '간편식':'🍱', '기타':'🧺' };
const tips = {
  '유제품':['우유가 보이면?','시리얼이나 따뜻한 코코아에 곁들여 보세요.'],
  '채소':['채소를 먼저 챙겨요','남은 채소를 모아 볶음밥이나 간단한 국에 넣어 보세요.'],
  '과일':['과일을 간식으로','잘 씻은 과일을 간식으로 준비해 두면 편리해요.'],
  '육류':['고기는 보관 방법 확인','포장지의 보관 안내를 확인하고 가능한 한 빨리 요리에 활용해요.'],
  '간편식':['간단하게 한 끼','표시된 보관 방법과 조리 안내를 확인해 주세요.'],
  '기타':['먼저 등록한 재료부터','냉장고 앞쪽에 두면 잊지 않고 챙기기 쉬워요.']
};

const $ = (selector) => document.querySelector(selector);
const grid = $('#food-grid');
const dialog = $('#food-dialog');
let activeFilter = 'all';
let foods = loadFoods();
let photoUrl = null;
let ocrWorker = null;

function dateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function shiftDate(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return dateString(date);
}
function loadFoods() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return JSON.parse(saved);
  } catch (error) { console.warn('저장된 식품 목록을 읽지 못했어요.', error); }
  return [
    { id: 'sample-milk', name: '저지방 우유', category: '유제품', date: shiftDate(1) },
    { id: 'sample-spinach', name: '시금치', category: '채소', date: shiftDate(2) },
    { id: 'sample-strawberry', name: '딸기', category: '과일', date: shiftDate(3) },
    { id: 'sample-egg', name: '달걀', category: '기타', date: shiftDate(6) },
    { id: 'sample-tofu', name: '두부', category: '간편식', date: shiftDate(8) },
    { id: 'sample-carrot', name: '당근', category: '채소', date: shiftDate(12) }
  ];
}
function saveFoods() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(foods)); }
  catch (error) { announce('저장 공간이 부족해요', '이 브라우저에 식품 목록을 저장하지 못했어요.'); }
}
function daysUntil(date) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(`${date}T00:00:00`);
  return Math.round((target - today) / 86400000);
}
function parseDatesFromText(text) {
  const found = new Set();
  const add = (year, month, day) => {
    year = Number(year); month = Number(month); day = Number(day);
    if (year < 100) year += year < 70 ? 2000 : 1900;
    const date = new Date(year, month - 1, day, 12);
    if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day && year >= 2020 && year <= 2099) found.add(dateString(date));
  };
  for (const match of text.matchAll(/\b(20\d{2}|\d{2})\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})\s*(?:일)?/g)) add(match[1], match[2], match[3]);
  for (const match of text.matchAll(/\b(\d{1,2})\s*[.\-/]\s*(\d{1,2})\s*[.\-/]\s*(20\d{2}|\d{2})\b/g)) add(match[3], match[1], match[2]);
  return [...found].sort((a, b) => a.localeCompare(b));
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
}
function announce(title, text) {
  $('#notice-title').textContent = title;
  $('#notice-text').textContent = text;
}
function updateTip(soonest) {
  if (!soonest) {
    $('#idea-title').textContent = '재료를 등록하면 맞춤 팁을 드려요';
    $('#idea-text').textContent = '임박한 재료를 먼저 확인해 보세요.';
    return;
  }
  const [title, text] = tips[soonest.category] || tips['기타'];
  $('#idea-title').textContent = `${soonest.name} 먼저 살펴보기`;
  $('#idea-text').textContent = text;
}
function render() {
  const sorted = [...foods].sort((a, b) => a.date.localeCompare(b.date));
  const soon = sorted.filter(food => daysUntil(food.date) <= 3);
  const safe = sorted.filter(food => daysUntil(food.date) > 3);
  $('#total-count').textContent = foods.length;
  $('#soon-count').textContent = soon.length;
  $('#safe-count').textContent = safe.length;
  $('#list-count').textContent = foods.length;
  $('#filter-all').textContent = foods.length;
  $('#filter-soon').textContent = soon.length;
  $('#filter-fresh').textContent = safe.length;

  const query = $('#search').value.trim().toLocaleLowerCase('ko');
  const visible = sorted.filter(food => {
    const remaining = daysUntil(food.date);
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'soon' ? remaining <= 3 : remaining > 3);
    return matchesFilter && food.name.toLocaleLowerCase('ko').includes(query);
  });
  grid.innerHTML = visible.map(food => {
    const remaining = daysUntil(food.date);
    const state = remaining < 0 ? 'expired' : remaining <= 3 ? 'urgent' : '';
    const label = remaining < 0 ? `${Math.abs(remaining)}일 지남` : remaining === 0 ? '오늘까지' : remaining <= 3 ? `D-${remaining}` : `${remaining}일 남음`;
    const dateLabel = new Date(`${food.date}T00:00:00`).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
    return `<article class="food-card"><div class="food-top"><span class="food-icon" aria-hidden="true">${icons[food.category] || icons['기타']}</span><span class="food-status ${state}">${label}</span></div><p class="food-category">${escapeHTML(food.category)}</p><h3 class="food-name">${escapeHTML(food.name)}</h3><span class="food-date">기한 ${dateLabel}</span><button class="delete-food" data-delete="${escapeHTML(food.id)}" aria-label="${escapeHTML(food.name)} 삭제">×</button></article>`;
  }).join('');
  const empty = foods.length === 0;
  $('#empty-state').classList.toggle('hidden', !empty && visible.length > 0);
  grid.classList.toggle('hidden', empty || visible.length === 0);
  if (!empty && visible.length === 0) {
    $('#empty-state').classList.remove('hidden');
    $('#empty-state h3').textContent = '검색 결과가 없어요';
    $('#empty-state p').textContent = '검색어를 바꾸거나 다른 목록을 선택해 보세요.';
    $('#empty-state .add-button').classList.add('hidden');
  } else {
    $('#empty-state h3').textContent = '아직 등록된 식품이 없어요';
    $('#empty-state p').textContent = '식품과 날짜를 추가하면 냉장고 관리를 시작할 수 있어요.';
    $('#empty-state .add-button').classList.remove('hidden');
  }
  const soonest = soon[0];
  updateTip(soonest);
  if (soonest) {
    const remaining = daysUntil(soonest.date);
    announce(remaining < 0 ? '날짜를 확인해 주세요' : remaining === 0 ? '오늘 날짜가 기한이에요' : '먼저 확인해 보세요', `${soonest.name}의 표시된 날짜가 ${remaining < 0 ? `${Math.abs(remaining)}일 지났어요` : remaining === 0 ? '오늘이에요' : `${remaining}일 남았어요`}. 포장지와 보관 상태를 함께 확인해 주세요.`);
  } else if (foods.length) announce('오늘의 신선 알림', '당장 기한이 가까운 식품이 없어요. 보관 안내를 지키며 신선하게 챙겨 보세요.');
  else announce('오늘의 신선 알림', '식품을 등록하면 먼저 확인할 순서와 간단한 팁을 알려드려요.');
}

function openForm() {
  $('#food-date').value = shiftDate(3);
  $('#food-name').value = '';
  dialog.showModal();
  $('#food-name').focus();
}
function openCamera() { $('#camera-input').click(); }
function clearPhoto() {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = null;
  $('#photo-preview-wrap').classList.add('hidden');
  $('#photo-preview').removeAttribute('src');
  $('#camera-input').value = '';
}
$('#open-form').addEventListener('click', openCamera);
$('#empty-add').addEventListener('click', openCamera);
$('#camera-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  if (!file) return;
  clearPhoto();
  photoUrl = URL.createObjectURL(file);
  $('#photo-preview').src = photoUrl;
  $('#photo-preview-wrap').classList.remove('hidden');
  openForm();
  scanExpirationDate(file);
});
async function scanExpirationDate(file) {
  const status = $('#scan-status');
  status.textContent = '날짜를 인식하는 중이에요. 잠시 기다려 주세요.';
  try {
    if (!window.Tesseract) throw new Error('OCR 도구를 불러오지 못했어요.');
    if (!ocrWorker) ocrWorker = await Tesseract.createWorker('eng');
    const result = await ocrWorker.recognize(file);
    const candidates = parseDatesFromText(result.data.text);
    if (!candidates.length) {
      status.textContent = '날짜를 찾지 못했어요. 아래 칸에 포장지 날짜를 직접 입력해 주세요.';
      return;
    }
    const today = dateString(new Date());
    const future = candidates.filter(date => date >= today);
    const selected = future[0] || candidates[candidates.length - 1];
    $('#food-date').value = selected;
    status.textContent = `날짜 후보 ${selected}을(를) 찾았어요. 포장지와 대조해 확인해 주세요.`;
    updateRemainingPreview();
  } catch (error) {
    console.warn('날짜 인식 실패:', error);
    status.textContent = '자동 인식에 실패했어요. 사진을 선명하게 찍거나 날짜를 직접 입력해 주세요.';
  }
}
window.addEventListener('pagehide', () => { if (ocrWorker) ocrWorker.terminate(); });
function updateRemainingPreview() {
  const date = $('#food-date').value;
  if (!date) { $('#remaining-preview').textContent = ''; return; }
  const remaining = daysUntil(date);
  $('#remaining-preview').textContent = remaining < 0 ? `입력한 날짜가 ${Math.abs(remaining)}일 지났어요.` : remaining === 0 ? '입력한 날짜가 오늘이에요.' : `입력한 날짜까지 ${remaining}일 남았어요.`;
}
$('#food-date').addEventListener('input', updateRemainingPreview);
$('#close-form').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', clearPhoto);
$('#food-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const date = String(form.get('date') || '');
  if (!name || !date) return;
  foods.push({ id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, name, category: String(form.get('category')), date, savedAt: new Date().toISOString() });
  saveFoods();
  render();
  dialog.close();
  announce('식품을 등록했어요', `${name}을(를) 목록에 추가했어요. 날짜가 가까워지면 먼저 보여드릴게요.`);
});
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
  render();
}));
$('#search').addEventListener('input', render);
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-delete]');
  if (!button) return;
  foods = foods.filter(food => food.id !== button.dataset.delete);
  saveFoods();
  render();
});
const today = new Date();
$('#today-label').textContent = today.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
render();
