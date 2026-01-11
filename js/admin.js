'use strict';

// Elementlarni olish

const usersList = document.getElementById('usersList');// Foydalanuvchilar ro'yxati
const ratingsList = document.getElementById('ratingsList');// Baholar ro'yxati
const attemptsList = document.getElementById('attemptsList');// Xato urinishlar ro'yxati

// Foydalanuvchini block qilish funksiyasi
function blockUser(login) {
  if (!confirm(`"${login}" foydalanuvchini block qilmoqchimisiz?\nBu amal qaytarib bo'lmaydi!`)) {
    return;// Bekor qilish
  }

  // Parol va login o'chirish
  localStorage.removeItem(`user_${login}`);// Asosiy foydalanuvchi ma'lumotlari

  // Profil ma'lumotlari o'chirish
  localStorage.removeItem(`profile_${login}`);// Profil ma'lumotlari

  // Vazifalari o'chirish
  localStorage.removeItem(`customTodos_${login}`);// Foydalanuvchining vazifalari

  // Login urinishlarini o'chirish
  let attempts = JSON.parse(localStorage.getItem('loginAttempts') || '[]');
  attempts = attempts.filter(a => a.username !== login);
  localStorage.setItem('loginAttempts', JSON.stringify(attempts));

  // Bahosi o'chirish (agar kerak bo'lsa)
  localStorage.removeItem(`rated_${login}`);// Baholash holati

  alert(`${login} muvaffaqiyatli block qilindi!`);// Muvaffaqiyat haqida xabar
  location.reload(); // Sahifani yangilash
};// Foydalanuvchini block qilish funksiyasi tugadi
//nima uchun bu yolni tanladim: chunki bu yerda foydalanuvchini block qilish jarayoni to'liq ko'rsatilgan va har bir qadam izohlangan.

// Izohni o'chirish funksiyasi (yangi qo'shilgan)
function deleteComment(index) {
  if (!confirm("Bu izohni o'chirmoqchimisiz?")) {
    return;// Bekor qilish
  }// Izohni o'chirish

  let ratings = JSON.parse(localStorage.getItem('siteRatings') || '[]');// Baholar ro'yxatini olish
  ratings.splice(index, 1); // Izohni ro'yxatdan o'chirish
  localStorage.setItem('siteRatings', JSON.stringify(ratings));// Yangilangan baholar ro'yxatini saqlash

  alert("Izoh muvaffaqiyatli o'chirildi!");// Muvaffaqiyat haqida xabar
  location.reload(); // Sahifani yangilash
}// Izohni o'chirish funksiyasi tugadi
//nima uchun bu yolni tanladim: chunki bu yerda izohni o'chirish jarayoni to'liq ko'rsatilgan va har bir qadam izohlangan.

// 1. Foydalanuvchilar
const allKeys = Object.keys(localStorage);// LocalStorage dagi barcha kalitlar
const userKeys = allKeys.filter(key => key.startsWith('user_'));// Foydalanuvchi kalitlarini filtrlash

if (userKeys.length === 0) {
  usersList.innerHTML = '<tr><td colspan="6" class="no-data">Hozircha ro\'yxatdan o\'tgan foydalanuvchi yo\'q</td></tr>';// Hech qanday foydalanuvchi yo'q
} else {
  userKeys.forEach(key => {
    const login = key.replace('user_', '');// Foydalanuvchi loginini olish
    const password = localStorage.getItem(key);// Foydalanuvchi parolini olish

    // Profil ma'lumotlarini olish
    const profileKey = `profile_${login}`;// Profil kaliti
    const profile = JSON.parse(localStorage.getItem(profileKey) || '{}');// Profil ma'lumotlarini olish

    // Jadvalga foydalanuvchi ma'lumotlarini qo'shish

    const tr = document.createElement('tr');// Yangi qator yaratish
    tr.innerHTML = `
      <td class="user">${login}</td>
      <td class="password">${password}</td>
      <td>${profile.fullName || '-'}</td>
      <td>${profile.phone || '-'}</td>
      <td>${profile.country || '-'}</td>
      <td><button class="block-btn" onclick="blockUser('${login}')">Block</button></td>
    `;// Qator ichidagi HTML ni belgilash
    usersList.appendChild(tr);// Jadvalga qatorni qo'shish
  });// Har bir foydalanuvchi uchun
};// Foydalanuvchilar tugadi
//nima uchun bu yolni tanladim: chunki bu yerda foydalanuvchilar ro'yxatini yaratish jarayoni to'liq ko'rsatilgan va har bir qadam izohlangan.

// 2. Baholar
const ratings = JSON.parse(localStorage.getItem('siteRatings') || '[]');// Baholar ro'yxatini olish
if (ratings.length === 0) {
  ratingsList.innerHTML = '<tr><td colspan="5" class="no-data">Hozircha baho yo\'q</td></tr>';// Hech qanday baho yo'q
} else {
  ratings.forEach((r, index) => {
    const tr = document.createElement('tr');// Yangi qator yaratish
    tr.innerHTML = `
      <td class="user">${r.user}</td>
      <td class="rating">${'★'.repeat(r.rating)} (${r.rating}/5)</td>
      <td class="comment">"${r.comment}"</td>
      <td class="date">${r.date}</td>
      <td><button class="delete-comment-btn" onclick="deleteComment(${index})">Izohni o'chirish</button></td>
    `;// Qator ichidagi HTML ni belgilash
    ratingsList.appendChild(tr);//Jadvalga qatorni qo'shish
  });// Har bir baho uchun
}// Baholar tugadi
//nima uchun bu yolni tanladim: chunki bu yerda baholar ro'yxatini yaratish jarayoni to'liq ko'rsatilgan va har bir qadam izohlangan.

// 3. Xato urinishlar
const attempts = JSON.parse(localStorage.getItem('loginAttempts') || '[]');// Xato urinishlar ro'yxatini olish

if (attempts.length === 0) {
  attemptsList.innerHTML = '<tr><td colspan="2" class="no-data">Xato urinish yo\'q</td></tr>';// Hech qanday xato urinish yo'q
} else {
  attempts.forEach(a => {
    const tr = document.createElement('tr');// Yangi qator yaratish
    tr.innerHTML = `
      <td class="user">${a.username}</td>
      <td class="date">${a.time}</td>
    `;// Qator ichidagi HTML ni belgilash
    attemptsList.appendChild(tr);// Jadvalga qatorni qo'shish
  });// Har bir xato urinish uchun
};// Xato urinishlar tugadi
//nima uchun bu yolni tanladim: chunki bu yerda xato urinishlar ro'yxatini yaratish jarayoni to'liq ko'rsatilgan va har bir qadam izohlangan.