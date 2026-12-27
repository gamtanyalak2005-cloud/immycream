// =========================================
// Cream s♡︎da — Website interactions
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  // -----------------------------------------
  // Mobile navigation
  // -----------------------------------------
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


  // =========================================
  // STYLE DATA
  // =========================================

  const STYLE_DATA = {

    // -----------------------------------------
    // POSTCARD
    // -----------------------------------------
    "Postcard": [
      {
        name: "Japanese magazine",
        tags: "Giveaway · Fanmade Magazine",
        description: "น้องทำได้หลายสไตล์ ไม่มีซ้ำแน่นอน! จะหวาน ๆ น่ารัก สดใส หรือเท่ ๆ ก็ปรับให้เข้ากับคาแรกเตอร์ของแต่ละคนได้หมดเลยดีไซน์สามารถใส่รูปได้หลายรูป พร้อมตกแต่งด้วยข้อความและของจุกจิกน่ารัก ๆ ✿ หรืออยากใส่ ชื่อ / ฉายา / ปีเกิด / คำพูด / ประโยคน่ารัก ๆ หรือข้อความที่มีความหมายกับศิลปินของทุกคนก็ใส่ได้เลยย เหมาะมากสำหรับคนที่อยากได้งานฟีลญี่ปุ่นญี่ใจ",
        image: "images/postcard_sy3.jpg"
      },
      {
        name: "Birthday Project",
        tags: "Idol · Project",
        description: "ดีไซน์เน้นใบหน้าศิลปิน และ ชื่อโปรเจค อยากได้หวาน ๆ ชมพูฟุ้ง ๆ หรือเปลี่ยนเป็นโทนอื่นให้เข้ากับศิลปินก็จัดให้ได้หมดเลยคั้บบ เหมาะมากสำหรับ Birthday Project, Fan Project หรือของแจกในโปรเจกต์ มากกก ✿",
        image: "images/postcard_sy2.jpg"
      },
      {
        name: "Flower Garden",
        tags: "Green · sweet · Rose",
        description: "งานโทนหวาน ๆ ฟุ้ง ๆ ที่ได้รับแรงบันดาลใจมาจากสวนดอกไม้ จะเน้น ดอกไม้ ลายลูกไม้ ซุ้มประตู กรอบวินเทจ มาตกแต่งรอบรูป ให้ฟีลเหมือนอยู่ในสวนดอกไม้เล็ก ๆ ของตัวเอง ใครชอบหวาน ๆ เคะ ๆ อันนี้แหละ ♡",
        image: "images/postcard_sy4.jpg"
      },
      {
        name: "Gothic",
        tags: "Dark · Lolita · Princess",
        description: "งานโทนหวาน ๆ แต่แอบดาร์กนิด ๆ ได้ฟีลคุณหนูเจ้าหญิงที่มีความลึกลับหน่อย ๆ ตกแต่งด้วย ลูกไม้ ไข่มุก โบว์ มงกุฎ กุหลาบ และกรอบลายวินเทจ พร้อมฟอนต์สวย ๆ ที่ช่วยให้งานดูหรูขึ้น",
        image: "images/postcard_sy1.jpg"
      }
    ],


    // -----------------------------------------
    // PHOTOCARD
    // -----------------------------------------
    "Photocard": [
      {
        name: "Otome game style card (การ์ดเกมจีบหนุ่ม)",
        tags: "คู่ชิป · Japanese · Game",
        description: "การ์ดเกมจีบหนุ่มที่สามารถดีไซน์ได้ทั้งแบบ คู่ชิป หรือ เรา × ศิลปิน ♡ มีสถานการณ์น่ารัก ๆ ให้เลือกตอบ พร้อมแสดงสถานะความรักของศิลปิน เหมือนได้เล่นเกมจีบหนุ่มผ่านการ์ดจริง ๆ  เค้าแนะนำให้ทำเป็น คู่ชิป แล้วออกแบบให้ทั้งสองใบเชื่อมกัน จะได้ฟีลเหมือนตัวละครกำลังจีบกันเอง เก๋ปะะะ นี่ว่าเก๋",
        image: "images/photocard_sy1.jpg"
      },
      {
        name: "Oshi style card (การ์ดเกมเลี้ยงศิลปิน)",
        tags: "Idol Collection · Game · Photocard",
        description: "การ์ดเลี้ยงศิลปิน ฟิลเหมือนเล่นทามาก็อตเลยย ในการ์ดจะมี การจำลองความสัมพันธ์ ค่าสถานะ เกจความรัก ระดับความสนิท และข้อความน่ารัก ๆ ให้ความรู้สึกเหมือนกำลังดูแลศิลปินตัวน้อย ๆ ของวกเรา ",
        image: "images/photocard_sy4.jpg"
      },
      {
        name: "Pokémon Card",
        tags: "Idol Collection · Game",
        description: "แรงบันดาลใจจากการ์ดสะสมโปเกมอน มีองค์ประกอบของการ์ดเกม เช่น HP, Level, Ability, Skill และ Status ต่าง ๆ สามารถปรับแต่งชื่อ ค่าสถานะ และรายละเอียดให้เข้ากับศิลปินหรือคาแรกเตอร์ได้ตามใจเลยยยย",
        image: "images/photocard_sy2.jpg"
      },
      {
        name: "Princess fantasy",
        tags: "Sweet · Idol Collection",
        description: "สไตล์เจ้าหญิงและเทพนิยาย เน้นความหวานละมุนและความแฟนตาซี ผสมผสานกรอบที่มีลวดลาย โบว์ ลูกไม้ ดอกไม้ หัวใจ และของตกแต่งน่ารัก ๆ เข้ากับรูปภาพศิลปิน",
        image: "images/photocard_sy3.jpg"
      },
      {
        name: "ID Card",
        tags: "member card · Idol Collection",
        description: "การ์ด ID Card ดีไซน์ในรูปแบบการ์ดประจำตัว สามารถใส่รูปภาพ ชื่อ วันเกิด และรายละเอียดต่าง ๆ ได้ตามต้องการ",
        image: "images/photocard_sy5.jpg"
      }
    ],


    // -----------------------------------------
    // POSTER
    // -----------------------------------------
    "Poster": [
      {
        name: "Editorial",
        tags: "EDITORIAL · BOLD · MODERN",
        description: "จัดองค์ประกอบแบบ Editorial เน้น Typography และภาพหลัก ให้ผลงานดูโดดเด่นและมีคาแรกเตอร์",
        image: ""
      },
     {
        name: "Minimal",
        tags: "MINIMAL · CLEAN · MODERN",
        description: "เรียบง่าย ใช้พื้นที่ว่างและองค์ประกอบเท่าที่จำเป็น เพื่อให้ข้อมูลอ่านง่ายและดูเป็นระเบียบ",
        image: ""
      },
      {
       name: "Dark Fantasy",
        tags: "DARK · DRAMATIC · FANTASY",
        description: "โทนเข้ม เพิ่มแสงเงาและองค์ประกอบแฟนตาซี ให้ความรู้สึกลึกลับและมีมิติ",
        image: ""
      },
      {
        name: "Pop Graphic",
        tags: "POP · BOLD · COLORFUL",
        description: "ใช้สีและกราฟิกที่โดดเด่น ตัวอักษรขนาดใหญ่ และองค์ประกอบที่ดึงสายตา",
       image: ""
      }
    ],


    // -----------------------------------------
    // SLOGAN
    // -----------------------------------------
    "Slogan": [
      {
        name: "Cute Pop",
        tags: "CUTE · POP · COLORFUL",
        description: "ตัวอักษรเด่น อ่านง่ายจากระยะไกล ใช้สีสดและของตกแต่งน่ารัก",
        image: ""
      },
      {
       name: "Dreamy",
        tags: "DREAMY · SOFT · PASTEL",
        description: "ใช้สีพาสเทลและองค์ประกอบฟุ้ง ๆ ให้ข้อความดูนุ่มนวลและโดดเด่น",
        image: ""
      },
      {
        name: "Bold Typography",
        tags: "BOLD · TYPE · STRONG",
        description: "เน้น Typography เป็นหลัก ใช้ตัวอักษรขนาดใหญ่และการจัดวางที่ชัดเจน",
        image: ""
      }
    ],


    // -----------------------------------------
    // Sticker Sheet
    // -----------------------------------------
    "Sticker Sheet": [
      {
        name: "Purikura",
        tags: "STICKER · CUSTOM DESIGN · Purikura,",
        description: "เน้นรูปภาพ 4 เหลี่ยมหลาย ๆ ชิ้นในแผ่น ตกแต่งภาพสไตล์ Purikura หรือสติกเกอร์โฟโต้บูธญี่ปุ่น สามารถปรับแต่งโทนสี ธีม และองค์ประกอบต่าง ๆ ให้เข้ากับรูปภาพหรือศิลปินที่ชื่นชอบได้เต็มมที่เลย",
        image: "images/StickerSheet_sy1.jpg"
      },
      {
        name: "Dicut 50%",
        tags: "STICKER · CUSTOM DESIGN · Dicut 50%",
        description: "ออกแบบได้หลากหลายรูปแบบและหลายทรงคั้บบบ เช่น ตัวอักษร โลโก้ รูป ข้อความ สามารถปรับธีม สีสัน และองค์ประกอบให้เข้ากับศิลปินหรือคอนเซปต์ที่ต้องการได้",
        image: "images/StickerSheet_sy2.jpg"
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      }
    ],


    // -----------------------------------------
    // STICKER DIE-CUT
    // -----------------------------------------
    "Sticker Die-cut": [
      {
        name: "Cream soda style",
        tags: "Pink · Blue · yellow",
        description: "ดีไซน์หลักของเค้าเอง จะเน้นโทนสีพาสเทล ชมพู ฟ้า และเหลือง ผสมผสานความน่ารักสดใสค่ะ สามารถนำไปประยุกต์ใช้กับงานได้หลายประเภทด้วยคั้บ เวลาน้อง ๆ ปริ้นออกมาน่ารักมากกก TT",
        image: "images/StickerDiecut_sy1.jpg"
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      }
    ],


    // -----------------------------------------
    // CUP SLEEVE
    // -----------------------------------------
    "Cup Sleeve": [
      {
        name: "Cafe Kawaii",
        tags: "CAFE · KAWAII · SWEET",
        description: "ออกแบบให้มีบรรยากาศคาเฟ่น่ารัก ใช้สีอ่อนและองค์ประกอบที่ดูอบอุ่น",
        image: ""
      },
      {
        name: "Idol Event",
        tags: "IDOL · EVENT · CUTE",
        description: "เหมาะกับงานวันเกิดและอีเวนต์แฟนเมด เน้นภาพศิลปินและรายละเอียดของงาน",
        image: ""
      },
     {
      name: "Dreamy Cafe",
       tags: "DREAMY · SOFT · PASTEL",
       description: "โทนละมุน เพิ่มดวงดาว เมฆ และองค์ประกอบฟุ้งฝันให้บรรยากาศดูนุ่มนวล",
      image: ""
      }
    ],


    // -----------------------------------------
    // PAPER BAG
    // -----------------------------------------
    "Paper Bag": [
      {
       name: "Cream soda style",
        tags: "Pink · Blue · yellow",
        description: "ดีไซน์หลักของเค้าเอง จะเน้นโทนสีพาสเทล ชมพู ฟ้า และเหลือง ผสมผสานความน่ารักสดใสค่ะ สามารถนำไปประยุกต์ใช้กับงานได้หลายประเภทด้วยคั้บ เวลาน้อง ๆ ปริ้นออกมาน่ารักมากกก TT",
        image: "images/PaperBag_sy1.jpg"
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      }
    ],

    // -----------------------------------------
    // Eco bag
    // -----------------------------------------
    "Eco Bag": [
      {
        name: "Cream soda style",
        tags: "Pink · Blue · yellow",
        description: "ดีไซน์หลักของเค้าเอง จะเน้นโทนสีพาสเทล ชมพู ฟ้า และเหลือง ผสมผสานความน่ารักสดใสค่ะ สามารถนำไปประยุกต์ใช้กับงานได้หลายประเภทด้วยคั้บ เวลาน้อง ๆ ปริ้นออกมาน่ารักมากกก TT",
        image: "images/EcoBag_sy1.jpg"
      },
      {
        name: "Pastel Fabric",
        tags: "Fabric · PATTERN",
        description: "ได้แรงบันดาลใจจากลวดลายผ้าและงานเย็บปะติดปะต่อ ผสมผสานลายตาราง ลายทาง สีพื้น และลวดลายน่ารัก ๆ เข้าด้วยกันนนน เหมาะสำหรับงานออกแบบถุงผ้า ถุงกระดาษ Giveaway อันอื่นก้ทำได้น้าเผื่อใครชอบน้องประมาณนี้บอกเค้าได้เลยย ♡",
        image: "images/EcoBag_sy2.jpg"
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      }
    ],


    // -----------------------------------------
    // UCHIWA
    // -----------------------------------------
    "Uchiwa": [
      {
        name: "Cream soda style",
        tags: "Pink · Blue · yellow",
        description: "ดีไซน์หลักของเค้าเอง จะเน้นโทนสีพาสเทล ชมพู ฟ้า และเหลือง ผสมผสานความน่ารักสดใสค่ะ สามารถนำไปประยุกต์ใช้กับงานได้หลายประเภทด้วยคั้บ เวลาน้อง ๆ ปริ้นออกมาน่ารักมากกก TT",
        image: "images/Uchiwa_sy1.jpg"
      },
      {
        name: "Flower Garden",
        tags: "Green · sweet · Rose",
        description: "งานโทนหวาน ๆ ฟุ้ง ๆ ที่ได้รับแรงบันดาลใจมาจากสวนดอกไม้ จะเน้น ดอกไม้ ลายลูกไม้ ซุ้มประตู กรอบวินเทจ มาตกแต่งรอบรูป ให้ฟีลเหมือนอยู่ในสวนดอกไม้เล็ก ๆ ของตัวเอง ใครชอบหวาน ๆ เคะ ๆ อันนี้แหละ ♡",
        image: "images/Uchiwa_sy2.jpg"
      },
      {
        name: "CUSTOM THEME",
        tags: "",
        description: "",
        image: "images/Uchiwa_sy3.jpg"
      }
    ],

    // -----------------------------------------
    // Card Holder
    // -----------------------------------------
    "Card Holder": [
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      },
      {
        name: "Y2K Pop",
        tags: "Y2K · COLORFUL · FUN",
        description: "ใช้สีสด ตัวอักษรสนุก และกราฟิกแบบยุค 2000 ให้ความรู้สึกซนและโดดเด่น",
        image: ""
      },
      {
        name: "Soft Romantic",
        tags: "SOFT · ROMANTIC · SWEET",
        description: "โทนชมพูอ่อนและสีละมุน เพิ่มหัวใจ ดอกไม้ และรายละเอียดเล็ก ๆ ให้ฟีลโรแมนติก",
        image: ""
      }
    ],


    // -----------------------------------------
    // OTHER MERCHANDISE
    // -----------------------------------------
    "Other Merchandise": [
      {
        name: "Cute Merchandise",
        tags: "CUTE · SWEET · FUN",
        description: "ออกแบบให้เหมาะกับสินค้าหลากหลายประเภท เน้นความน่ารักและจดจำง่าย",
        image: ""
      },
      {
        name: "Brand Minimal",
        tags: "MINIMAL · CLEAN · BRAND",
        description: "เรียบง่ายและเป็นระเบียบ เหมาะกับสินค้าที่ต้องการภาพลักษณ์สะอาด",
        image: ""
      },
      {
        name: "Decorative Pop",
        tags: "POP · COLORFUL · CREATIVE",
        description: "เน้นสีและกราฟิกที่โดดเด่น เพิ่มรายละเอียดให้สินค้าเป็นจุดสนใจ",
        image: ""
      }
    ],


    // -----------------------------------------
    // HEADER / COVER
    // -----------------------------------------
    "Header / Cover": [
      {
        name: "Pastel Cute",
        tags: "PASTEL · CUTE · SWEET",
        description: "โทนพาสเทลหวาน ๆ เหมาะกับ Header และ Cover ที่ต้องการบรรยากาศน่ารัก",
        image: ""
      },
      {
        name: "Dreamy",
        tags: "DREAMY · SOFT · FANTASY",
        description: "ใช้แสง เมฆ ดาว และองค์ประกอบฟุ้งฝันเพื่อสร้างบรรยากาศ",
        image: ""
      },
      {
        name: "Clean Graphic",
        tags: "CLEAN · MODERN · GRAPHIC",
        description: "จัดวางแบบเรียบง่าย เน้นข้อความหรือภาพหลักให้ชัดเจน",
        image: ""
      }
    ],


    // -----------------------------------------
    // LED SCREEN
    // -----------------------------------------
    "LED Screen": [
      {
        name: "Concert Pop",
        tags: "CONCERT · POP · BOLD",
        description: "เน้นข้อความและภาพที่มองเห็นชัดบนจอขนาดใหญ่ พร้อมองค์ประกอบที่ดึงสายตา",
        image: ""
      },
      {
        name: "Sparkle Idol",
        tags: "IDOL · SPARKLE · BRIGHT",
        description: "เพิ่มแสงประกายและองค์ประกอบที่ช่วยสร้างบรรยากาศสำหรับงานแฟนเมด",
        image: ""
      },
      {
        name: "Minimal Motion",
        tags: "MINIMAL · CLEAN · MODERN",
        description: "ใช้กราฟิกเรียบง่ายและองค์ประกอบที่ชัดเจน เหมาะกับการแสดงผลบนจอ",
        image: ""
      }
    ],


    // -----------------------------------------
    // PREVIEW
    // -----------------------------------------
    "Preview": [
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      },
      {
        name: "???",
        tags: "",
        description: "???",
        image: ""
      }
    ],


    // -----------------------------------------
    // OTHER DIGITAL GRAPHIC
    // -----------------------------------------
    "Other Digital Graphic": [
      {
        name: "Kawaii Digital",
        tags: "KAWAII · CUTE · PASTEL",
        description: "งานกราฟิกดิจิทัลโทนน่ารัก ใช้สีพาสเทลและของตกแต่งเล็ก ๆ",
        image: ""
      },
      {
        name: "Dreamy Digital",
        tags: "DREAMY · SOFT · FANTASY",
        description: "เน้นบรรยากาศฟุ้งฝัน ใช้แสง เมฆ ดาว และสีละมุน",
        image: ""
      },
      {
        name: "Modern Graphic",
        tags: "MODERN · CLEAN · GRAPHIC",
        description: "ใช้การจัดวางที่ทันสมัย เน้น Typography และองค์ประกอบที่ชัดเจน",
        image: ""
      }
    ]

  };


  // =========================================
  // STYLE PREVIEW SLIDER
  // =========================================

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


  // =========================================
// COMING SOON
// =========================================

function comingSoonMarkup(name) {
  return `
    <div class="coming-soon-full">
      <span class="coming-soon-star">✦</span>

      <strong>COMING SOON</strong>

      <small>${name}</small>

      <p>
        THIS STYLE IS CURRENTLY<br>
        UNDER DEVELOPMENT
      </p>
    </div>
  `;
}


// =========================================
// RENDER STYLE
// =========================================

function renderStyle() {
  const styles = currentStyles();

  if (!styles.length) return;

  const item = styles[currentIndex];

  const total = styles.length;
  const number = String(currentIndex + 1).padStart(2, "0");
  const totalText = String(total).padStart(2, "0");


  // -----------------------------------------
  // ข้อมูลของ Style
  // -----------------------------------------

  styleTitle.textContent = currentCategory.toUpperCase();

  slideKicker.textContent = `STYLE ${number}`;

  slideName.textContent = item.name;

  slideTags.textContent = item.tags || "";

  // สำคัญมาก — คำอธิบายต้องแสดงตลอด
  slideDescription.textContent = item.description || "";

  counter.textContent = `${number} / ${totalText}`;


  // -----------------------------------------
  // รูปตัวอย่าง
  // -----------------------------------------

  slideImage.innerHTML = "";


  if (item.image) {

    const image = document.createElement("img");

    image.src = item.image;

    image.alt = `${currentCategory} - ${item.name}`;


    // ถ้ามี path แต่รูปโหลดไม่ได้
    // แสดง Coming Soon เฉพาะช่องรูป
    image.onerror = () => {

      slideImage.innerHTML = comingSoonMarkup(item.name);

    };


    slideImage.appendChild(image);


  } else {

    // ยังไม่มีรูป
    // แสดง Coming Soon เฉพาะช่องรูป
    slideImage.innerHTML = comingSoonMarkup(item.name);

  }


  // -----------------------------------------
  // จุดด้านล่าง
  // -----------------------------------------

  progress.innerHTML = "";

  styles.forEach((style, index) => {

    const dot = document.createElement("button");

    dot.type = "button";

    dot.setAttribute(
      "aria-label",
      `ดูสไตล์ที่ ${index + 1}: ${style.name}`
    );

    dot.setAttribute(
      "aria-current",
      String(index === currentIndex)
    );


    dot.addEventListener("click", () => {

      currentIndex = index;

      renderStyle();

    });


    progress.appendChild(dot);

  });


  // -----------------------------------------
  // ปุ่มก่อนหน้า / ถัดไป
  // -----------------------------------------

  previousButton.disabled = currentIndex === 0;

  nextButton.disabled = currentIndex === total - 1;

}
  // =========================================
  // OPEN STYLE
  // =========================================

  function openStyle(category) {

    currentCategory = category;

    currentIndex = 0;

    renderStyle();

    styleModal.classList.add("is-open");

    styleModal.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.classList.add("modal-open");

  }


  // =========================================
  // CLOSE STYLE
  // =========================================

  function closeStyle() {

    styleModal.classList.remove("is-open");

    styleModal.classList.remove("coming-soon-mode");

    styleModal.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.classList.remove("modal-open");

  }


  // =========================================
  // VIEW STYLE BUTTON
  // =========================================

  document
    .querySelectorAll(".style-view-btn")
    .forEach(button => {

      button.addEventListener("click", () => {

        openStyle(
          button.dataset.styleName || "Postcard"
        );

      });

    });


  // =========================================
  // PREVIOUS
  // =========================================

  previousButton.addEventListener("click", () => {

    if (currentIndex > 0) {

      currentIndex -= 1;

      renderStyle();

    }

  });


  // =========================================
  // NEXT
  // =========================================

  nextButton.addEventListener("click", () => {

    if (
      currentIndex <
      currentStyles().length - 1
    ) {

      currentIndex += 1;

      renderStyle();

    }

  });


  // =========================================
  // CLOSE BUTTON
  // =========================================

  document
    .getElementById("styleModalClose")
    .addEventListener("click", closeStyle);


  // คลิกพื้นหลังเพื่อปิด
  styleModal.addEventListener("click", event => {

    if (event.target === styleModal) {

      closeStyle();

    }

  });


  // =========================================
  // BOOKING AGREEMENT POPUP
  // =========================================

  const bookingModal =
    document.getElementById("bookingModal");

  const agreementBox =
    document.getElementById("agreementBox");


  if (agreementBox) {

    agreementBox.innerHTML = `
      <ol>
        <li>
        อย่าลืมแจ้งรายละเอียดงานและขอบเขตการใช้งานให้ครบถ้วนนะคั้บ หากยังไม่รู้ว่าจะบรีฟยังไง เค้ามี How to เบื้องต้นให้ หรือสามารถ DM มาสอบถามเพิ่มเติมได้เลยน้า
        </li>

        <li>
        กรอกฟอร์มแล้วแต่ยังไม่ได้ส่งบรีฟครบถ้วน = ยังไม่นับเป็นการจองคิวนะคั้บ ♡ สำหรับลูกค้าที่จองคิวล่วงหน้า รบกวนส่งบรีฟ รูปภาพ และ Reference ให้ครบถ้วน อย่างน้อย 7 วันก่อนวันใช้งาน นะคะ หากไม่ส่งบรีฟครบตามกำหนด ทางร้านจะยังไม่ดำเนินการเริ่มงานน้าา
        </li>

        <li>
          จะแจ้งยอดชำระประมาณ 4–5 วัน หลังจากได้รับทั้งแบบฟอร์มและบรีฟครบ สามารถเช็กคิวและระยะเวลาคร่าว ๆ ได้ที่ปฏิทินหน้าเว็บไซต์ หรือ DM มาสอบถามได้เลยค่ะ
        </li>
        <li>
          เมื่อได้รับแจ้งยอด สามารถโอนเงินเพื่อยืนยันการเริ่มงานได้เลยนะคะ โดยทางร้านจะเริ่มทำงานหลังได้รับยอดชำระครบถ้วนแล้ว ใช้เวลาทำงานประมาณ 1–3 วัน ขึ้นอยู่กับคิวและจำนวนงานที่สั่ง ♡
        </li>
        <li>
          อย่าลืมเผื่อเวลาสำหรับเดดไลน์และระยะเวลาการผลิตด้วยนะคั้บ จะได้มีเวลาเตรียมงานและไม่พลาดกำหนดใช้งานน้าา
        </li>

        <li>
          การยกเลิกคิว สามารถยกเลิกคิวได้ค้าบ กรอกมาแล้วก็ยกเลิกได้ แจ้งโอนแล้วก็ยกเลิกได้ หากยังไม่มีการส่งตัวอย่างงานให้ตรวจสอบนะคั้บ หากเริ่มส่งงานให้ดูแล้วเพราะถือว่าทำไปแย้วว จะไม่สามารถยกเลิกคิวได้แล้วน้า
        </li>
      </ol>
    `;

  }


  function closeBooking() {

    bookingModal.classList.remove("is-open");

    bookingModal.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.classList.remove("modal-open");

  }


  document
    .querySelectorAll("[data-booking-open]")
    .forEach(button => {

      button.addEventListener("click", () => {

        bookingModal.classList.add("is-open");

        bookingModal.setAttribute(
          "aria-hidden",
          "false"
        );

        document.body.classList.add("modal-open");

      });

    });


  document
    .getElementById("bookingClose")
    .addEventListener("click", closeBooking);


  document
    .getElementById("cancelBooking")
    .addEventListener("click", closeBooking);


  bookingModal.addEventListener("click", event => {

    if (event.target === bookingModal) {

      closeBooking();

    }

  });


  document
    .getElementById("acceptBooking")
    .addEventListener("click", () => {

      window.open(
        "https://forms.gle/c3LGozuV6YFWErnX6"
      );

    });


  // =========================================
  // KEYBOARD
  // =========================================

  document.addEventListener("keydown", event => {

    // ESC
    if (event.key === "Escape") {

      if (
        styleModal.classList.contains("is-open")
      ) {

        closeStyle();

      }

      if (
        bookingModal.classList.contains("is-open")
      ) {

        closeBooking();

      }

    }


    // ลูกศรซ้าย / ขวา
    if (
      styleModal.classList.contains("is-open")
    ) {

      if (
        event.key === "ArrowLeft" &&
        currentIndex > 0
      ) {

        currentIndex -= 1;

        renderStyle();

      }


      if (
        event.key === "ArrowRight" &&
        currentIndex <
        currentStyles().length - 1
      ) {

        currentIndex += 1;

        renderStyle();

      }

    }

  });


  // =========================================
  // YOUR LITTLE QUEUE — COMMISSION POPUP
  // =========================================
  const queueModal = document.getElementById("queueNoticeModal");
  const queueOpen = document.getElementById("queueNoticeOpen");
  const queueClose = document.getElementById("queueNoticeClose");
  const queueRefresh = document.getElementById("queueRefresh");
  const queuePopup = queueModal?.querySelector(".queue-popup");
  const queueStatus = queueModal?.querySelector(".queue-popup-status");
  const queueNotice = queueModal?.querySelector(".queue-popup-notice p");
  const importantUpdateCard = document.getElementById("queue-important-update-card");
  const importantUpdateText = document.getElementById("queue-important-update");
  const queueError = queueModal?.querySelector(".queue-popup-error");
  const bookingDate = document.getElementById("booking-date");
  const deliveryDate = document.getElementById("delivery-date");

  function formatQueueDate(value) {
    if (!value) return "--";
    const parts = value.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return "--";
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Bangkok" }).toUpperCase();
  }

  async function loadQueueData() {
    if (!queuePopup) return;
    queuePopup.classList.add("is-loading");
    if (queueRefresh) { queueRefresh.disabled = true; queueRefresh.textContent = "LOADING YOUR QUEUE..."; }
    if (queueStatus) { queueStatus.textContent = "CHECKING QUEUE..."; queueStatus.classList.remove("is-closed"); }
    if (queueError) { queueError.classList.remove("show"); queueError.textContent = ""; }
    try {
      const response = await fetch("https://creamsoda-admin.littledesign.workers.dev/api/queue", { method: "GET", cache: "no-store" });
      if (!response.ok) throw new Error("Queue API unavailable");
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      if (bookingDate) bookingDate.textContent = formatQueueDate(data.booking_date);
      if (deliveryDate) deliveryDate.textContent = formatQueueDate(data.delivery_date);
      if (queueStatus) {
        const isClosed = data.status === "closed";
        queueStatus.textContent = isClosed ? "CLOSED FOR COMMISSION" : "OPEN FOR COMMISSION";
        queueStatus.classList.toggle("is-closed", isClosed);
      }
      if (queueNotice && typeof data.message === "string") queueNotice.textContent = data.message;
      if (importantUpdateText && importantUpdateCard) {
        const updateText = typeof data.important_update === "string"
          ? data.important_update.trim()
          : "";
        importantUpdateText.textContent = updateText;
        importantUpdateCard.hidden = !updateText;
      }
    } catch (error) {
      console.error("โหลดข้อมูลคิวไม่สำเร็จ:", error);
      if (bookingDate) bookingDate.textContent = "--";
      if (deliveryDate) deliveryDate.textContent = "--";
      if (queueStatus) queueStatus.textContent = "UNABLE TO LOAD QUEUE";
      if (queueError) { queueError.textContent = "ขออภัยน้าา ไม่สามารถโหลดข้อมูลคิวได้ กรุณาลองอีกครั้งค่ะ ♡"; queueError.classList.add("show"); }
    } finally {
      queuePopup.classList.remove("is-loading");
      if (queueRefresh) { queueRefresh.disabled = false; queueRefresh.textContent = "↻ CHECK AGAIN ♡"; }
    }
  }

  function closeQueuePopup() {
    if (!queueModal) return;
    queueModal.classList.remove("is-open");
    queueModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  if (queueModal && queueOpen) {
    queueOpen.addEventListener("click", () => {
      queueModal.classList.add("is-open");
      queueModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      loadQueueData();
    });
    queueRefresh?.addEventListener("click", loadQueueData);
    queueClose?.addEventListener("click", closeQueuePopup);
    queueModal.addEventListener("click", event => { if (event.target === queueModal) closeQueuePopup(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeQueuePopup(); });
  }

  // =========================================
  // OPTIONAL IMAGE SLOTS
  // =========================================

  document
    .querySelectorAll(".urgent-image-slot img")
    .forEach(image => {

      const slot = image.parentElement;

      const hideIfMissing = () => {

        image.style.display = "none";

      };


      image.addEventListener(
        "error",
        hideIfMissing
      );


      if (
        image.complete &&
        image.naturalWidth === 0
      ) {

        hideIfMissing();

      }


      image.addEventListener("load", () => {

        slot.classList.add("has-image");

      });

    });

});
