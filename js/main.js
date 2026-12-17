/* =========================================
   Cream s♡︎da — Main JavaScript
   ========================================= */

/* ส่วนตั้งค่า Google Forms
   ให้นำ URL ของ Google Forms มาใส่ในตัวแปรนี้ภายหลัง */
const GOOGLE_FORM_URL = "";

/* ส่วนข้อตกลงการจองคิว
   แก้ข้อความในรายการนี้ได้โดยไม่ต้องแก้ HTML */
const BOOKING_TERMS = [
  "กรุณาตรวจสอบรายละเอียดงาน ขนาด และประเภทงานให้เรียบร้อยก่อนส่งแบบฟอร์ม",
  "คิวงานจะดำเนินการตามรายละเอียดและเงื่อนไขที่ร้านกำหนดในแบบฟอร์มจองคิว",
  "รายละเอียดราคา ระยะเวลา และค่าใช้จ่ายเพิ่มเติมให้ยึดตามข้อมูลที่ตกลงกับร้าน",
  "หากต้องการแก้ไขรายละเอียดงาน กรุณาแจ้งให้ร้านทราบก่อนเริ่มดำเนินงาน",
  "ข้อตกลงฉบับนี้เป็นพื้นที่สำหรับใส่เงื่อนไขจริงของร้าน สามารถแก้ไขข้อความในไฟล์ main.js ได้"
];

/* ส่วนสร้างดาวบนพื้นหลัง */
const starField = document.getElementById("starField");

function createStars() {
  if (!starField) return;

  const fragment = document.createDocumentFragment();
  const starCount = window.innerWidth < 720 ? 28 : 48;

  for (let i = 0; i < starCount; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 5}s, ${Math.random() * 8}s`;
    star.style.animationDuration = `${3.6 + Math.random() * 3.2}s, ${7 + Math.random() * 5}s`;
    fragment.appendChild(star);
  }

  starField.appendChild(fragment);
}

createStars();

/* ส่วน Mobile Navigation */
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

/* ส่วน Popup ข้อตกลง */
const bookingModal = document.getElementById("bookingModal");
const agreementBox = document.getElementById("agreementBox");
const bookingClose = document.getElementById("bookingClose");
const cancelBooking = document.getElementById("cancelBooking");
const acceptBooking = document.getElementById("acceptBooking");
const bookingButtons = document.querySelectorAll("[data-booking-open]");

function renderAgreement() {
  if (!agreementBox) return;

  agreementBox.innerHTML = "";

  const list = document.createElement("ol");

  BOOKING_TERMS.forEach((term) => {
    const item = document.createElement("li");
    item.textContent = term;
    list.appendChild(item);
  });

  agreementBox.appendChild(list);
}

function openBookingModal() {
  if (!bookingModal) return;

  renderAgreement();
  bookingModal.classList.add("is-open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  bookingClose?.focus();
}

function closeBookingModal() {
  if (!bookingModal) return;

  bookingModal.classList.remove("is-open");
  bookingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

bookingButtons.forEach((button) => {
  button.addEventListener("click", openBookingModal);
});

bookingClose?.addEventListener("click", closeBookingModal);
cancelBooking?.addEventListener("click", closeBookingModal);

bookingModal?.addEventListener("click", (event) => {
  if (event.target === bookingModal) {
    closeBookingModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bookingModal?.classList.contains("is-open")) {
    closeBookingModal();
  }
});

/* ส่วนตรวจสอบก่อนเปิด Google Forms */
acceptBooking?.addEventListener("click", () => {
  if (!GOOGLE_FORM_URL.trim()) {
    window.alert("ยังไม่ได้ใส่ URL ของ Google Forms\n\nให้แก้ตัวแปร GOOGLE_FORM_URL ในไฟล์ js/main.js ก่อนใช้งานจริง");
    return;
  }

  window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
  closeBookingModal();
});
