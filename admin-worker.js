
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // =================================
    // 0. CORS
    // =================================
    const corsHeaders = {
      "Access-Control-Allow-Origin": "https://page.csoda.workers.dev",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders
      });
    }

    // =================================
    // 1. ADMIN DASHBOARD
    // =================================
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(`<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cream s♡︎da Admin</title>

<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 25px 15px;
  background: #fff5fa;
  color: #779ab4;
  font-family: Arial, sans-serif;
}

.container {
  max-width: 520px;
  margin: 35px auto;
  background: white;
  padding: 28px;
  border-radius: 22px;
  box-shadow: 0 5px 25px #e8cbdc55;
}

h1 {
  text-align: center;
  margin-bottom: 5px;
}

.subtitle {
  text-align: center;
  font-size: 12px;
  margin-bottom: 25px;
  letter-spacing: 2px;
}

label {
  display: block;
  margin: 17px 0 7px;
  font-weight: bold;
}

input, select, textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ffd9e9;
  border-radius: 10px;
  font: inherit;
  color: #779ab4;
  background: #fffafd;
}

textarea {
  min-height: 100px;
  resize: vertical;
}

button {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 12px;
  background: #ffd9e9;
  color: #779ab4;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 18px;
}

button:hover {
  background: #ffc8df;
}

.secondary {
  background: #e8f5ff;
}

.important-box {
  margin-top: 25px;
  padding: 16px;
  border: 1px solid #ffc8df;
  background: #fff7fb;
  border-radius: 15px;
}

.important-title {
  font-weight: bold;
  letter-spacing: 1px;
  font-size: 14px;
}

.important-description {
  font-size: 12px;
  color: #a5b5c3;
  line-height: 1.6;
  margin-top: 6px;
}

.status {
  margin-top: 15px;
  text-align: center;
  font-size: 14px;
  white-space: pre-wrap;
}

.hidden {
  display: none;
}

.note {
  font-size: 12px;
  color: #a5b5c3;
  text-align: center;
  margin-top: 20px;
}
</style>
</head>

<body>

<div class="container">

  <h1>Cream s♡︎da</h1>
  <div class="subtitle">ADMIN DASHBOARD ♡</div>

  <section id="login">

    <label>รหัสผ่านเจ้าของร้าน</label>

    <input
      id="password"
      type="password"
      placeholder="กรอกรหัสผ่าน"
    >

    <button id="loginBtn" onclick="login()">
      เข้าสู่ระบบ ♡
    </button>

    <div id="loginStatus" class="status"></div>

  </section>

  <section id="dashboard" class="hidden">

    <label>สถานะการรับคิว</label>

    <select id="status">
      <option value="open">เปิดรับคิว</option>
      <option value="closed">ปิดรับคิว</option>
    </select>

    <label>วันที่เปิดรับคิว</label>
    <input type="date" id="bookingDate">

    <label>วันที่คาดว่าจะส่งงาน</label>
    <input type="date" id="deliveryDate">

    <label>ข้อความแจ้งลูกค้า</label>

    <textarea
      id="message"
      placeholder="พิมพ์ข้อความแจ้งลูกค้า..."
    ></textarea>

    <div class="important-box">

      <div class="important-title">
        IMPORTANT UPDATE ♡
      </div>

      <div class="important-description">
        พื้นที่ประกาศสำคัญสำหรับลูกค้า
        สามารถแก้ไขข้อความได้ตลอดเวลา
      </div>

      <label>ข้อความประกาศสำคัญ</label>

      <textarea
        id="importantUpdate"
        placeholder="เช่น ช่วงนี้คิวค่อนข้างเยอะ ระยะเวลารอรับงานอาจนานกว่าปกติน้า ♡"
      ></textarea>

    </div>

    <button onclick="saveData()">
      บันทึกข้อมูล ♡
    </button>

    <button class="secondary" onclick="loadData()">
      โหลดข้อมูลล่าสุด
    </button>

    <button class="secondary" onclick="logout()">
      ออกจากระบบ
    </button>

    <div id="saveStatus" class="status"></div>

  </section>

  <div class="note">
    Cream s♡︎da · Queue Management System
  </div>

</div>

<script>
let adminPassword = "";

async function api(data) {
  const response = await fetch("/api/queue", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "เกิดข้อผิดพลาด");
  }

  return result;
}

// =================================
// LOGIN
// =================================
async function login() {
  const password =
    document.getElementById("password").value;

  const status =
    document.getElementById("loginStatus");

  if (!password) {
    status.textContent = "กรุณากรอกรหัสผ่านนะคะ";
    return;
  }

  status.textContent = "กำลังตรวจสอบ...";

  try {
    await api({
      action: "login",
      password
    });

    adminPassword = password;

    document.getElementById("login")
      .classList.add("hidden");

    document.getElementById("dashboard")
      .classList.remove("hidden");

    await loadData();

  } catch (error) {
    status.textContent =
      error.message === "Incorrect password"
        ? "รหัสผ่านไม่ถูกต้องนะคะ"
        : error.message;
  }
}

// =================================
// LOAD DATA
// =================================
async function loadData() {
  const status =
    document.getElementById("saveStatus");

  status.textContent = "กำลังโหลดข้อมูล...";

  try {
    const response = await fetch("/api/queue", {
      cache: "no-store"
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data.error || "โหลดข้อมูลไม่สำเร็จ");
    }

    document.getElementById("status").value =
      data.status;

    document.getElementById("bookingDate").value =
      data.booking_date || "";

    document.getElementById("deliveryDate").value =
      data.delivery_date || "";

    document.getElementById("message").value =
      data.message || "";

    document.getElementById("importantUpdate").value =
      data.important_update || "";

    status.textContent =
      "โหลดข้อมูลเรียบร้อยแล้ว ♡";

  } catch (error) {
    status.textContent = error.message;
  }
}

// =================================
// SAVE DATA
// =================================
async function saveData() {
  const status =
    document.getElementById("saveStatus");

  const data = {
    action: "update",
    password: adminPassword,

    status:
      document.getElementById("status").value,

    booking_date:
      document.getElementById("bookingDate").value,

    delivery_date:
      document.getElementById("deliveryDate").value,

    message:
      document.getElementById("message").value,

    important_update:
      document.getElementById("importantUpdate").value
  };

  if (!data.booking_date || !data.delivery_date) {
    status.textContent =
      "กรุณาเลือกวันที่ให้ครบก่อนนะคะ";
    return;
  }

  status.textContent = "กำลังบันทึก...";

  try {
    await api(data);

    status.textContent =
      "บันทึกข้อมูลเรียบร้อยแล้ว ♡";

  } catch (error) {
    status.textContent = error.message;
  }
}

// =================================
// LOGOUT
// =================================
function logout() {
  adminPassword = "";

  document.getElementById("password").value = "";

  document.getElementById("dashboard")
    .classList.add("hidden");

  document.getElementById("login")
    .classList.remove("hidden");

  document.getElementById("saveStatus").textContent = "";
  document.getElementById("loginStatus").textContent = "";
}
</script>

</body>
</html>`, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });
    }

    // =================================
    // 2. GET QUEUE DATA
    // =================================
    if (url.pathname === "/api/queue" && request.method === "GET") {
      if (!env.DB) {
        return json({
          error: "Database not configured"
        }, 500);
      }

      try {
        const result = await env.DB.prepare(`
          SELECT
            status,
            booking_date,
            delivery_date,
            message,
            important_update,
            updated_at
          FROM queue_settings
          WHERE id = 1
        `).first();

        return json(
          result || { error: "Queue data not found" }
        );

      } catch (error) {
        return json({
          error: "Database query failed"
        }, 500);
      }
    }

    // =================================
    // 3. POST / UPDATE QUEUE DATA
    // =================================
    if (url.pathname === "/api/queue" && request.method === "POST") {

      if (!env.DB || !env.ADMIN_PASSWORD) {
        return json({
          error: "Database or password not configured"
        }, 500);
      }

      let data;

      try {
        data = await request.json();
      } catch {
        return json({
          error: "Invalid JSON"
        }, 400);
      }

      if (data.password !== env.ADMIN_PASSWORD) {
        return json({
          error: "Incorrect password"
        }, 401);
      }

      // LOGIN
      if (data.action === "login") {
        return json({
          success: true
        });
      }

      // UPDATE
      if (data.action === "update") {

        const {
          status,
          booking_date,
          delivery_date,
          message,
          important_update
        } = data;

        if (!["open", "closed"].includes(status)) {
          return json({
            error: "Invalid status"
          }, 400);
        }

        const validDate = value =>
          typeof value === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(value) &&
          !Number.isNaN(Date.parse(value + "T00:00:00Z")) &&
          new Date(value + "T00:00:00Z")
            .toISOString()
            .startsWith(value);

        if (
          !validDate(booking_date) ||
          !validDate(delivery_date)
        ) {
          return json({
            error: "Invalid date"
          }, 400);
        }

        if (
          typeof message !== "string" ||
          message.length > 1000
        ) {
          return json({
            error: "Invalid message"
          }, 400);
        }

        if (
          typeof important_update !== "string" ||
          important_update.length > 2000
        ) {
          return json({
            error: "Invalid important update"
          }, 400);
        }

        try {
          const result = await env.DB.prepare(`
            UPDATE queue_settings
            SET
              status = ?,
              booking_date = ?,
              delivery_date = ?,
              message = ?,
              important_update = ?,
              updated_at = CURRENT_TIMESTAMP
            WHERE id = 1
          `).bind(
            status,
            booking_date,
            delivery_date,
            message,
            important_update
          ).run();

          if (result.meta?.changes === 0) {
            return json({
              error: "Queue record not found"
            }, 404);
          }

          return json({
            success: true,
            message: "Queue updated"
          });

        } catch (error) {
          return json({
            error: "Database update failed"
          }, 500);
        }
      }

      return json({
        error: "Invalid action"
      }, 400);
    }

    // =================================
    // 4. NOT FOUND
    // =================================
    return json({
      error: "Not found"
    }, 404);
  }
};
