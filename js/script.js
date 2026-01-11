'use strict';

// JAVASCRIPT QISMI – SAYTNING FUNKSIYALARINI BOSHQARADI

// ELEMENTLARNI O‘ZLASHTIRISH – kodning boshida barcha muhim elementlarni o‘zgaruvchiga saqlaydi
const authOverlay = document.getElementById('authOverlay');// Kirish va ro‘yxatdan o‘tish oynasi
const authTitle = document.getElementById('authTitle');// Kirish/ro‘yxatdan o‘tish sarlavhasi
const loginFields = document.getElementById('loginFields');// Kirish maydonlari
const signupFields = document.getElementById('signupFields');// Ro‘yxatdan o‘tish maydonlari
const authSubmit = document.getElementById('authSubmit');// Kirish/ro‘yxatdan o‘tish tugmasi
const toggleLink = document.getElementById('toggleLink');// Rejimni almashtirish havolasi

const mainContainer = document.getElementById('mainContainer');// Asosiy kontent konteyneri
const userInfo = document.getElementById('userInfo');// Foydalanuvchi ma'lumotlari paneli
const usernameDisplay = document.getElementById('usernameDisplay');// Foydalanuvchi nomi ko‘rsatkichi
const logoutBtn = document.getElementById('logoutBtn');// Chiqish tugmasi

// TIMER ELEMENTLARI

const timerDisplay = document.getElementById('timer');// Timer ko‘rsatkichi
const currentTask = document.getElementById('currentTask');// Joriy vazifa ko‘rsatkichi
const progress = document.getElementById('progress');// Progress bar uchun SVG element
const startBtn = document.getElementById('startBtn');// Boshlash tugmasi
const pauseBtn = document.getElementById('pauseBtn');//Pause tugmasi
const resetBtn = document.getElementById('resetBtn');// Reset tugmasi
const alarm = document.getElementById('alarm');// Ogohlantirish ovozi

// VAZIFALAR ELEMENTLARI

const todoInput = document.getElementById('todoInput');// Yangi vazifa kiritish maydoni
const addBtn = document.getElementById('addBtn');// Yangi vazifa qo‘shish tugmasi
const todoList = document.getElementById('todoList');// Vazifalar ro‘yxati

// TIMER TAMOMLANGANDA KO‘RSATILADIGAN OYNA

const completionOverlay = document.getElementById('completionOverlay');// Timer tugaganda ko‘rsatiladigan oynа
const okBtn = document.getElementById('okBtn');// OK tugmasi

// BAHO QO‘YISH ELEMENTLARI

const ratingOverlay = document.getElementById('ratingOverlay');// Baholash oynasi
const stars = document.querySelectorAll('.star-btn');// Yulduz tugmalari
const commentInput = document.getElementById('commentInput');// Izoh kiritish maydoni
const submitRating = document.getElementById('submitRating');// Baholashni yuborish tugmasi

const adminBtn = document.getElementById('adminBtn');// Admin panelga o‘tish tugmasi

// DARK MODE TOGGLI

const darkModeToggle = document.getElementById('darkModeToggle');// Dark mode tugmasi

// GLOBAL O‘ZGARUVCHILAR

let currentUser = null;// Hozirgi foydalanuvchi
let isLoginMode = true;// Kirish rejimi (true - kirish, false - ro‘yxatdan o‘tish)
let timeLeft = 0;// Timer uchun qolgan vaqt (soniya)
let totalTime = 0;// Timer uchun umumiy vaqt (soniya)
let interval = null;// Timer intervali
let audioUnlocked = false;// Ovoz ruxsatini tekshirish
let selectedRating = 0;// Tanlangan baho

// YORDAMCHI FUNKSIYALAR

// Foydalanuvchi ma'lumotlarini shaxsiy saqlash uchun kalit yaratish
function getKey(key) {
  return currentUser ? `${key}_${currentUser}` : key;
}// Foydalanuvchi ma'lumotlarini shaxsiy saqlash uchun kalit yaratish
//nimaga bu yolni tanladim : foydalanuvchi ma'lumotlarini boshqalar bilan aralashmasligi uchun har bir foydalanuvchi uchun alohida kalit yaratish kerak

// Ovoz ruxsatini olish (brauzer cheklovlari uchun)
function unlockAudio() {
  if (!audioUnlocked) {
    alarm.play().catch(() => { });
    alarm.pause();
    audioUnlocked = true;
  }// ovoz ruxsatini olish uchun bo‘sh o‘ynatish va to‘xtatish
}// Ovoz ruxsatini olish (brauzer cheklovlari uchun)
//nimaga bu yolni tanladim : ba'zi brauzerlar avtomatik ovoz ijrosini cheklaydi, shuning uchun foydalanuvchi birinchi marta interaktivlik qilganda ovozni "quyish" kerak

// AUTH – KIRISH VA RO‘YXATDAN O‘TISH
// Tugma bosilganda kirish yoki ro‘yxatdan o‘tishni amalga oshiradi
authSubmit.addEventListener('click', () => {
  const password = document.getElementById('password').value;

  if (isLoginMode) {
    const username = document.getElementById('loginUsername').value.trim();
    if (!username || !password) {
      alert("Login va parolni kiriting!");
      return;
    }// foydalanuvchi nomi va parol bo‘sh emasligini tekshirish

    const savedPass = localStorage.getItem(`user_${username}`);
    if (savedPass === password) {
      loginSuccess(username);
    } else {
      alert("Login yoki parol noto'g'ri!");
    }// foydalanuvchi nomi va parolni tekshirish
  } else {
    const fullName = document.getElementById('fullName').value.trim();// to‘liq ismni olish
    const email = document.getElementById('email').value.trim();// emailni olish
    const phone = document.getElementById('phone').value.trim();// telefon raqamini olish
    const country = document.getElementById('country').value;// mamlakatni olish

    if (!fullName || !email || !phone || !country || !password) {
      alert("Barcha maydonlarni to'ldiring!");
      return;
    }// barcha maydonlar to‘ldirilganligini tekshirish

    if (localStorage.getItem(`user_${email}`)) {
      alert("Bu email allaqachon ro'yxatdan o'tgan!");
      return;
    }// foydalanuvchi allaqachon mavjudligini tekshirish

    localStorage.setItem(`user_${email}`, password);// foydalanuvchi ma'lumotlarini saqlash
    localStorage.setItem(`profile_${email}`, JSON.stringify({ fullName, phone, country }));// foydalanuvchi profil ma'lumotlarini saqlash

    alert("Muvaffaqiyatli ro'yxatdan o'tdingiz!");// muvaffaqiyatli ro‘yxatdan o‘tish haqida xabar
    loginSuccess(email);// muvaffaqiyatli kirish funksiyasini chaqirish
  }
});// Tugma bosilganda kirish yoki ro‘yxatdan o‘tishni amalga oshiradi
//nimaga bu yolni tanladim : foydalanuvchi autentifikatsiyasini boshqarish uchun oddiy va samarali usul, localStorage dan foydalanish qulay va oson

// Rejimni almashtirish tugmasi (Kirish <-> Ro‘yxatdan o‘tish)
toggleLink.addEventListener('click', () => {
  isLoginMode = !isLoginMode;
  if (isLoginMode) {
    authTitle.textContent = "Kirish";
    authSubmit.textContent = "Kirish";
    toggleLink.textContent = "Ro'yxatdan o'tish";
    loginFields.classList.remove('hidden');
    signupFields.classList.add('hidden');
  } else {
    authTitle.textContent = "Ro'yxatdan o'tish";
    authSubmit.textContent = "Ro'yxatdan o'tish";
    toggleLink.textContent = "Kirish";
    loginFields.classList.add('hidden');
    signupFields.classList.remove('hidden');
  }// foydalanuvchi interfeysini yangilash
});// Rejimni almashtirish tugmasi (Kirish <-> Ro‘yxatdan o‘tish)
//nimaga bu yolni tanladim : foydalanuvchiga qulaylik yaratish uchun bitta oynada ikkita rejimni boshqarish imkonini beradi

// Muvaffaqiyatli kirishdan keyin asosiy sahifani ochish
function loginSuccess(username) {
  currentUser = username;// joriy foydalanuvchini o‘rnatish
  localStorage.setItem('currentUser', username);// joriy foydalanuvchini localStorage ga saqlash
  authOverlay.style.display = 'none';// kirish oynasini yashirish
  mainContainer.style.display = 'grid';// asosiy kontentni ko‘rsatish
  userInfo.style.display = 'block';// foydalanuvchi ma'lumotlari panelini ko‘rsatish
  usernameDisplay.textContent = username.split('@')[0] || username;// foydalanuvchi nomini ko‘rsatish
  loadTodos();// foydalanuvchining vazifalarini yuklash
  checkRating();// foydalanuvchidan baho so‘rash
}// Muvaffaqiyatli kirishdan keyin asosiy sahifani ochish
//nimaga bu yolni tanladim : foydalanuvchi tajribasini yaxshilash uchun kirishdan keyin darhol asosiy kontentga o'tish

// Chiqish tugmasi
logoutBtn.addEventListener('click', () => {
  currentUser = null;// joriy foydalanuvchini tozalash
  localStorage.removeItem('currentUser');//joriy foydalanuvchini localStorage dan o‘chirish
  authOverlay.style.display = 'flex';// kirish oynasini ko‘rsatish
  mainContainer.style.display = 'none';// asosiy kontentni yashirish
  userInfo.style.display = 'none';// foydalanuvchi ma'lumotlari panelini yashirish
  resetTimer();// timerni tozalash
});// Chiqish tugmasi
//nimaga bu yolni tanladim : foydalanuvchining sessiyasini boshqarish va xavfsizlikни ta'minlash uchun chiqish imkoniyatни berish

// Sahifa yuklanganda avtomatik kirish
const savedUser = localStorage.getItem('currentUser');// saqlangan foydalanuvchini olish
if (savedUser) {
  const savedPass = localStorage.getItem(`user_${savedUser}`);// saqlangan parolni olish
  if (savedPass) {
    currentUser = savedUser;// joriy foydalanuvchini o‘rnatish
    authOverlay.style.display = 'none';// kirish oynasini yashirish
    mainContainer.style.display = 'grid';// asosiy kontentni ko‘rsatish
    userInfo.style.display = 'block';// foydalanuvchi ma'lumotlari panelini ko‘rsatish
    usernameDisplay.textContent = savedUser.split('@')[0] || savedUser;// foydalanuvchi nomini ko‘rsatish
    loadTodos();// foydalanuvchining vazifalarini yuklash
    checkRating();// foydalanuvchidan baho so‘rash
  }// saqlangan foydalanuvchi va parol mavjudligini tekshirish
};// Sahifa yuklanganda avtomatik kirish
//nimaga bu yolни tanladим : foydalanuvchi qulayligi uchun avvalgi sessiyani saqlash va avtomatik kirish imkoniyatни berish

// TIMER FUNKSİYALARI
// Timer ko‘rsatkichini yangilash
function updateDisplay() {
  const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');// daqiqalarni hisoblash va formatlash
  const secs = (timeLeft % 60).toString().padStart(2, '0');// soniyalarni hisoblash va formatlash
  timerDisplay.textContent = `${mins}:${secs}`;// timer ko‘rsatkichini yangilash

  // Progress bar yangilash
  if (totalTime > 0) {
    const offset = 628 - (628 * (timeLeft / totalTime));// progress bar uchun offset hisoblash
    progress.style.strokeDashoffset = offset;// progress bar ni yangilash
  }// progress bar yangilash

};// Timer ko‘rsatkichini yangilash
//nimaga bu yolni tanladim : foydalanuvchiga qolgan vaqtni aniq va vizual tarzda ko‘rsatish uchun

// Timer ishga tushirish
function startTimer() {
  unlockAudio();// ovoz ruxsatini olish
  if (interval || timeLeft <= 0) return;// agar timer allaqachon ishlayotgan bo‘lsa yoki vaqt tugagan bo‘lsa, hech narsa qilma
  interval = setInterval(() => {
    timeLeft--;// qolgan vaqtni kamaytirish
    updateDisplay();// ko‘rsatkichni yangilash

    // vaqt tugaganligini tekshirish
    if (timeLeft <= 0) {
      clearInterval(interval);// timerni to‘xtatish
      interval = null;// intervalni tozalash
      alarm.play();// ogohlantirish ovozini ijro etish
      completionOverlay.style.display = 'flex';// tugash oynasini ko‘rsatish
    }// agar vaqt tugagan bo‘lsa, timerni to‘xtatish va ogohlantirishni ko‘rsatish
  }, 1000);// har soniyada bajariladigan funksiya

};// Timer ishga tushirish
//nimaga bu yolни tanladим : foydalanuvchiga vaqtni boshqarish imkoniyatни berish va timer tugaganda ogohlantirishни ta'minlash

// Vazifani tanlaganda timer sozlash
function setTimer(minutes, taskName) {
  timeLeft = minutes * 60;// vaqtni sekundlarda o‘rnatish
  totalTime = minutes * 60;// umumiy vaqtni o‘rnatish
  currentTask.textContent = `Joriy vazifa: ${taskName} (${minutes} daqiqa)`;// joriy vazifani yangilash
  updateDisplay();// ko‘rsatkichni yangilash
  startTimer();// timerni boshlash

};// Vazifani tanlaganda timer sozlash
//nimaga bu yolни tanladим : foydalanuvchiga tanlangan vazifa uchun timerni avtomatik sozlash imkoniyatни berish

// Timer tozalash
function resetTimer() {
  clearInterval(interval);// timerni to‘xtatish
  interval = null;// intervalni tozalash
  timeLeft = 0;// qolgan vaqtni tozalash
  totalTime = 0;// umumiy vaqtni tozalash
  updateDisplay();// ko‘rsatkichni yangilash
  currentTask.textContent = "Vazifa tanlanmagan";//joriy vazifani tozalash
};// Timer tozalash
//nimaga bu yolni tanladim : foydalanuvchiga timerni qayta boshlash imkoniyatни berish

// Tugmalar uchun eventlar
startBtn.addEventListener('click', startTimer);// boshlash tugmasi agar bosilsa, timerni boshlash
pauseBtn.addEventListener('click', () => clearInterval(interval));// to‘xtatish tugmasi agar bosilsa, timerni to‘xtatish
resetBtn.addEventListener('click', resetTimer);// reset tugmasi agar bosilsa, timerni tozalash

// Tugmalar uchun eventlar
okBtn.addEventListener('click', () => {
  alarm.pause();// ogohlantirish ovozini to‘xtatish
  alarm.currentTime = 0;// ogohlantirish ovozini boshiga qaytarish
  completionOverlay.style.display = 'none';//tugash oynasini yashirish
  resetTimer();// timerni tozalash
});// Tugmalar uchun eventlar
//nimaga bu yolni tanladim : foydalanuvchiga timerni boshqarish uchun qulaylik yaratish

// VAZIFALAR
// Saqlangan vazifalarni yuklash
function loadTodos() {
  const todos = JSON.parse(localStorage.getItem(getKey('customTodos')) || '[]');// saqlangan vazifalarni olish
  todoList.innerHTML = '';// vazifalar ro‘yxatini tozalash
  todos.forEach(todo => {
    const li = document.createElement('li');// yangi vazifa elementi yaratish
    li.innerHTML = `<div class="task-info"><div class="task-name">${todo.name}</div><div class="task-time">${todo.minutes} daqiqa</div></div><button>✕</button>`;// vazifa nomi va vaqtini qo‘shish
    li.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();// tugma bosilganda voqeani to‘xtatish
      const index = todos.indexOf(todo);// vazifaning indeksini topish
      todos.splice(index, 1);// vazifani ro‘yxatdan o‘chirish
      localStorage.setItem(getKey('customTodos'), JSON.stringify(todos));// yangilangan vazifalarni saqlash
      loadTodos();// vazifalar ro‘yxatini yangilash
    });// o‘chirish tugmasi uchun voqea qo‘shish
    li.addEventListener('click', () => setTimer(todo.minutes, todo.name));// vazifa bosilganda timerni sozlash
    todoList.appendChild(li);// vazifani ro‘yxatga qo‘shish
  });
};// Saqlangan vazifalarni yuklash
//nimaga bu yolни tanladим : foydalanuvchiga o‘z vazifalarini boshqarish va saqlash imkoniyatни berish

// Yangi vazifa qo‘shish
addBtn.addEventListener('click', () => {
  const name = todoInput.value.trim();// foydalanuvchidan vazifa nomini olish
  if (!name) {
    alert("Vazifa nomini kiriting!");// foydalanuvchi nomi bo‘sh emasligini tekshirish
    return;// vazifa nomi bo‘sh emasligini tekshirish
  }// foydalanuvchidan vazifa nomini olish

  const minutesStr = prompt("Necha daqiqa?", "25");// foydalanuvchidan vazifa vaqtini olish
  if (minutesStr === null) return;// foydalanuvchi bekor qilgan bo‘lsa, hech narsa qilma
  const minutes = parseInt(minutesStr);// vaqtni butun songa aylantirish
  if (isNaN(minutes) || minutes <= 0) {
    alert("To'g'ri daqiqa kiriting!");// vaqt to‘g‘ri kiritilganligini tekshirish
    return;// vaqt to‘g‘ri kiritilganligini tekshirish
  }// foydalanuvchidan vazifa vaqtini olish

  const todos = JSON.parse(localStorage.getItem(getKey('customTodos')) || '[]');// mavjud vazifalarni olish
  todos.push({ name, minutes });// yangi vazifani qo‘shish
  localStorage.setItem(getKey('customTodos'), JSON.stringify(todos));// yangilangan vazifalarni saqlash
  todoInput.value = '';// kiritish maydonini tozalash
  loadTodos();// vazifalarni yangilash
});// Yangi vazifa qo‘shish
//nimaga bu yolni tanladim : foydalanuvchiga o‘z vazifalarini qo‘shish va boshqarish imkoniyatни berish

// BAHO QO‘YISH – MAJBURIY BIR MARTA
function checkRating() {
  const ratedKey = `rated_${currentUser}`;// foydalanuvchining baho berganligini tekshirish uchun kalit
  if (!localStorage.getItem(ratedKey)) {
    ratingOverlay.style.display = 'flex';// baholash oynasini ko‘rsatish
    mainContainer.classList.add('blur');// asosiy kontentni blur qilish
  }// foydalanuvchi hali baho bermagan bo‘lsa, baholash oynasini ko‘rsatish
};// BAHO QO‘YISH – MAJBURIY BIR MARTA
//nimaga bu yolni tanladim : foydalanuvchidan saytni baholashni so‘rash orqali xizmat sifatini oshirish

// Yulduz tanlash
stars.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.value);// tanlangan bahoni yangilash
    stars.forEach(s => s.classList.remove('selected'));// barcha yulduzlardan tanlangan klassni o‘chirish
    for (let i = 0; i < selectedRating; i++) stars[i].classList.add('selected');// tanlangan yulduzlarni belgilash
  });// foydalanuvchi yulduzlarni bosganda tanlangan bahoni yangilaydi va vizual ko‘rsatadi
});// Yulduz tanlash
//nimaga bu yolni tanladim : foydalanuvchiga baho berish uchun intuitiv va vizual interfeys taqdim etish

// Bahoni yuborish
submitRating.addEventListener('click', () => {
  const comment = commentInput.value.trim();// izohni olish
  if (selectedRating === 0 || !comment) {
    alert("Yulduz va izoh majburiy!");// foydalanuvchi baho va izoh kiritganligini tekshirish
    return;// foydalanuvchi baho va izoh kiritganligini tekshirish
  }// foydalanuvchi baho va izoh kiritganligini tekshirish

  const ratingData = { user: currentUser, rating: selectedRating, comment, date: new Date().toLocaleString() };// baho ma'lumotlarini tayyorlash
  let allRatings = JSON.parse(localStorage.getItem('siteRatings') || '[]');// mavjud baholarni olish
  allRatings.push(ratingData);// yangi bahoni qo‘shish
  localStorage.setItem('siteRatings', JSON.stringify(allRatings));// baholarni saqlash
  localStorage.setItem(`rated_${currentUser}`, 'true');// foydalanuvchining baho berganligini belgilash

  ratingOverlay.style.display = 'none';// baholash oynasini yopish
  mainContainer.classList.remove('blur');// asosiy kontentni aniq qilish
  alert("Rahmat baho uchun! 🎉");// alertga soz chiqarish
});// Bahoni yuborish
//nimaga bu yolni tanladim : foydalanuvchidan baho va izoh olish orqali saytni yaxshilash imkoniyatни berish

// ADMIN PANELGA O‘TISH
adminBtn.addEventListener('click', () => {
  const password = prompt("Admin parolini kiriting:");
  if (password === "1122") {
    window.location.href = "admin.html";
  } else {
    alert("Xato parol!");
  }// admin parolini tekshirish va admin sahifasiga o‘tish
});// ADMIN PANELGA O‘TISH
//nimaga bu yolni tanladim : sayt ma'muriga maxsus kirish imkoniyatni berish orqali sayt boshqaruvini ta'minlash

// DARK MODE – SAYTNI QORONG‘I/YENGIL REJIMGA O‘TKAZADI
// Saqlangan mode ni yuklash
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark');
  darkModeToggle.textContent = '☀️';
} else {
  darkModeToggle.textContent = '🌙';
}// bu kod foydalanuvchining oldingi tanlovini eslab qoladi va sahifa yuklanganda tegishli rejimni o‘rnatadi

// Tugmani bosganda almashtirish
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    darkModeToggle.textContent = '☀️';
    localStorage.setItem('darkMode', 'enabled');
  } else {
    darkModeToggle.textContent = '🌙';
    localStorage.setItem('darkMode', 'disabled');
  }// foydalanuvchi tugmani bosganda rejimni almashtiradi va tanlovni localStorage ga saqlaydi
});// Tugmani bosganda almashtirish
// Nima uchun shu yo'l tanlandi: localStorage dan foydalanish rejimni saqlash uchun qulay, CSS o'zgaruvchilari bilan oson o'zgartirish mumkin, va oddiy tugma foydalanuvchi uchun intuitiv

function loadRatings() {
  const ratingsList = document.getElementById('ratingsList');// baholar ro‘yxati konteyneri
  ratingsList.innerHTML = ''; // Tozalash

  const ratings = JSON.parse(localStorage.getItem('siteRatings') || '[]');// saqlangan baholarni olish
  if (ratings.length === 0) {
    ratingsList.innerHTML = '<p style="text-align:center; color:#777;">Hali baho yo\'q</p>';// agar baho bo‘lmasa, xabar ko‘rsatish
  } else {
    ratings.forEach(r => {
      const card = document.createElement('div');// baho kartasini yaratish
      card.className = 'rating-card';// kartaga klass qo‘shish
      card.innerHTML = `
        <h3>${r.user}</h3>
        <div class="stars">${'★'.repeat(r.rating)} (${r.rating}/5)</div>
        <p>"${r.comment}"</p>
      `;// kartaning ichki HTML ni sozlash
      ratingsList.appendChild(card);// kartani ro‘yxatga qo‘shish
    });// har bir bahoni ro‘yxatga qo‘shish
  };// baholarni ro‘yxatga qo‘shish
};// Baholarni yuklash funksiyasi

// loadUserData funksiyasiga qo'shing yoki kirishdan keyin chaqiring
loadRatings(); // Kirgandan keyin baholarni yuklash

// Nima uchun shu yo'l tanlandi: foydalanuvchilarga boshqalar tomonidan berilgan baholarni ko‘rsatish orqali ishonch va jamoatchilik fikrini oshirish

// Baho qo‘yish oynasini 1 daqiqadan keyin ko‘rsatish uchun yangi funksiya
function delayedCheckRating() {
  setTimeout(checkRating, 60000); // 1 daqiqa = 60 soniya = 60000 ms
}

// loginSuccess funksiyasida checkRating ni o'rniga delayedCheckRating ni chaqiring
function loginSuccess(username) {
  currentUser = username;
  localStorage.setItem('currentUser', username);
  authOverlay.style.display = 'none';
  mainContainer.style.display = 'grid';
  userInfo.style.display = 'block';
  usernameDisplay.textContent = username.split('@')[0] || username;
  loadTodos();
  delayedCheckRating(); // Yangi: 1 daqiqadan keyin baho oynasini tekshirish
}