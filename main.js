// =========================================
// Cream s♡︎da — Website interactions
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // -----------------------------------------
  // STYLE DATA — เพิ่ม/ลดสไตล์และคำอธิบายได้ตรงนี้
  // image ใส่ path รูป เช่น "images/styles/postcard-pastel.jpg"
  // -----------------------------------------
  const styleNames = [
    {
      name: "Pastel Kawaii",
      tags: "SWEET · CUTE · PASTEL",
      description: "โทนสีพาสเทลหวาน ๆ เน้นความน่ารัก ใช้ดาว หัวใจ ริบบิ้น และของตกแต่งเล็ก ๆ ให้ภาพดูสดใส เหมาะกับงานที่ต้องการ Mood & Tone อ่อนโยน"
    },
    {
      name: "Dreamy Angel",
      tags: "DREAMY · SOFT · ANGEL",
      description: "สไตล์ฟุ้งฝัน ใช้สีชมพู ฟ้า และขาว เพิ่มปีก เมฆ แสงระยิบระยับ และองค์ประกอบแบบ Angelcore ให้ผลงานดูละมุน"
    },
    {
      name: "Scrapbook Collage",
      tags: "COLLAGE · LAYER · CREATIVE",
      description: "จัดวางภาพซ้อนเลเยอร์ ผสมกระดาษ เทป สติกเกอร์ และตัวอักษร ให้ความรู้สึกเหมือนสมุดสะสม มีรายละเอียดให้มองได้หลายจุด"
    },
    {
      name: "Clean Minimal",
      tags: "SIMPLE · CLEAN · BALANCED",
      description: "เน้นการจัดวางที่เรียบง่าย ใช้พื้นที่ว่างอย่างเหมาะสม เลือกสีและตัวอักษรเท่าที่จำเป็น เพื่อให้งานดูสะอาดและอ่านง่าย"
    }
  ];

  const categories = [
    "Postcard", "Photocard", "Poster", "Slogan", "Sticker A6",
    "Sticker Die-cut", "Cup Sleeve", "Paper Bag", "Uchiwa",
    "Other Merchandise", "Header / Cover", "LED Screen", "Preview",
    "Other Digital Graphic"
  ];

  // ค่าเริ่มต้นของแต่ละประเภทงาน สามารถแก้ชื่อ/คำอธิบาย/รูปภาพแยกกันได้
  const STYLE_DATA = {};
  categories.forEach(category => {
    STYLE_DATA[category] = styleNames.map((style, index) => ({
      name: style.name,
      tags: style.tags,
      description: `${style.description}\n\nแนวทางนี้สามารถนำไปปรับใช้กับงาน ${category} ได้ โดยปรับองค์ประกอบให้เหมาะกับขนาดและรูปแบบการใช้งาน`,
      image: ""
    }));
  });

  // ตัวอย่างการเพิ่มรูปและแก้คำอธิบายให้เฉพาะประเภท:
  // STYLE_DATA["Postcard"][0].image = "images/styles/postcard-pastel.jpg";
  // STYLE_DATA["Postcard"][0].description = "คำอธิบายเฉพาะของ Postcard สไตล์นี้";
  // เพิ่มสไตล์ใหม่โดย push:
  // STYLE_DATA["Postcard"].push({
  //   name: "Y2K Pop",
  //   tags: "COLORFUL · POP · FUN",
  //   description: "คำอธิบายสไตล์ Y2K Pop",
  //   image: "images/styles/postcard-y2k.jpg"
  // });

  // Style preview slider
  const styleModal = document.getElementById("styleModal");
  const styleTitle = document.getElementById("styleModalTitle");
  const slideImage = document.getElementById("styleSlideImage");
  const slideKicker = document.getElementById("styleSlideKicker");
  const slideName = document.getElementById("styleSlideName");
  const slideTags = document.getElementById("styleSlideTags");
  const slideDescription = document.getElementById("styleModalDescription");
  const counter = document.getElementById("styleCounter");
  const progress = document.getElementById("styleProgress");
  const previousButton = document.getElementById("stylePrev");
  const nextButton = document.getElementById("styleNext");

  let currentCategory = "";
  let currentIndex = 0;

  function currentStyles() {
    return STYLE_DATA[currentCategory] || [];
  }

  function renderStyle() {
    const styles = currentStyles();
    if (!styles.length) return;

    const item = styles[currentIndex];
    const total = styles.length;
    const number = String(currentIndex + 1).padStart(2, "0");
    const totalText = String(total).padStart(2, "0");

    styleTitle.textContent = currentCategory.toUpperCase();
    slideKicker.textContent = `STYLE ${number}`;
    slideName.textContent = item.name;
    slideTags.textContent = item.tags || "";
    slideDescription.textContent = item.description || "";
    counter.textContent = `${number} / ${totalText}`;

    slideImage.innerHTML = "";
    if (item.image) {
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = `${currentCategory} - ${item.name}`;
      image.onerror = () => {
        slideImage.innerHTML = fallbackMarkup(item.name);
      };
      slideImage.appendChild(image);
    } else {
      slideImage.innerHTML = fallbackMarkup(item.name);
    }

    progress.innerHTML = "";
    styles.forEach((style, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `ดูสไตล์ที่ ${index + 1}: ${style.name}`);
      dot.setAttribute("aria-current", String(index === currentIndex));
      dot.addEventListener("click", () => {
        currentIndex = index;
        renderStyle();
      });
      progress.appendChild(dot);
    });

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === total - 1;
  }

  function fallbackMarkup(name) {
    return `
      <div class="style-image-fallback">
        <span>✦</span>
        <strong>${name}</strong>
        <small>เพิ่มรูปผลงานจริงได้ใน STYLE_DATA ของ main.js</small>
      </div>`;
  }

  function openStyle(category) {
    currentCategory = category;
    currentIndex = 0;
    renderStyle();
    styleModal.classList.add("is-open");
    styleModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeStyle() {
    styleModal.classList.remove("is-open");
    styleModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll(".style-view-btn").forEach(button => {
    button.addEventListener("click", () => {
      openStyle(button.dataset.styleName || "Postcard");
    });
  });

  previousButton.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderStyle();
    }
  });

  nextButton.addEventListener("click", () => {
    if (currentIndex < currentStyles().length - 1) {
      currentIndex += 1;
      renderStyle();
    }
  });

  document.getElementById("styleModalClose").addEventListener("click", closeStyle);
  styleModal.addEventListener("click", event => {
    if (event.target === styleModal) closeStyle();
  });

  // Booking agreement popup
  const bookingModal = document.getElementById("bookingModal");
  const agreementBox = document.getElementById("agreementBox");

  if (agreementBox) {
    agreementBox.innerHTML = `
      <ol>
        <li>กรุณาระบุประเภทงาน ขนาด และรายละเอียดที่ต้องการให้ชัดเจนก่อนเริ่มงาน</li>
        <li>ราคาอาจเปลี่ยนแปลงตามรายละเอียด ความซับซ้อน และขอบเขตการใช้งาน</li>
        <li>งานเร่งด่วนและงานเพื่อการค้าอาจมีค่าใช้จ่ายเพิ่มเติมตามเงื่อนไขของร้าน</li>
        <li>กรุณาตรวจสอบข้อความและรายละเอียดทั้งหมดก่อนยืนยันแบบ</li>
      </ol>`;
  }

  function closeBooking() {
    bookingModal.classList.remove("is-open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-booking-open]").forEach(button => {
    button.addEventListener("click", () => {
      bookingModal.classList.add("is-open");
      bookingModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    });
  });

  document.getElementById("bookingClose").addEventListener("click", closeBooking);
  document.getElementById("cancelBooking").addEventListener("click", closeBooking);
  bookingModal.addEventListener("click", event => {
    if (event.target === bookingModal) closeBooking();
  });

  document.getElementById("acceptBooking").addEventListener("click", () => {
    window.open("https://forms.gle/c3LGozuV6YFWErnX6");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (styleModal.classList.contains("is-open")) closeStyle();
      if (bookingModal.classList.contains("is-open")) closeBooking();
    }
    if (styleModal.classList.contains("is-open")) {
      if (event.key === "ArrowLeft" && currentIndex > 0) {
        currentIndex -= 1;
        renderStyle();
      }
      if (event.key === "ArrowRight" && currentIndex < currentStyles().length - 1) {
        currentIndex += 1;
        renderStyle();
      }
    }
  });

  // Optional image slots for urgent-work examples.
  document.querySelectorAll(".urgent-image-slot img").forEach(image => {
    const slot = image.parentElement;
    const hideIfMissing = () => { image.style.display = "none"; };
    image.addEventListener("error", hideIfMissing);
    if (image.complete && image.naturalWidth === 0) hideIfMissing();
    image.addEventListener("load", () => slot.classList.add("has-image"));
  });
});
