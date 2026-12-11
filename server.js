const http = require("http");

const PORT = process.env.PORT || 3000;

const htmlPage = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>تنسيب بوت - لوحة التحكم</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      margin: 0;
      padding: 20px;
    }
    .card {
      max-width: 520px;
      margin: 20px auto;
      background: #1e293b;
      border-radius: 14px;
      padding: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }
    h1 { font-size: 20px; margin-top: 0; color: #38bdf8; }
    p { color: #cbd5e1; line-height: 1.6; font-size: 14px; }
    .badge {
      display: inline-block;
      background: #14532d;
      color: #86efac;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 13px;
      margin-bottom: 12px;
    }
    button {
      width: 100%;
      padding: 12px;
      border: 0;
      border-radius: 10px;
      background: #22c55e;
      color: #052e16;
      font-weight: bold;
      font-size: 15px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">النظام شغال وجاهز</div>
    <h1>لوحة تحكم بوت الملصقات</h1>
    <p>تم تشغيل السيرفر والواجهة بنجاح. الخطوة الجاية ربط حساب واتساب وتفعيل معالجة الملصقات.</p>
    <button onclick="alert('تم حفظ الإعدادات بنجاح')">اختبار الواجهة</button>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ status: "ok", bot: "tansip-bot" }));
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(htmlPage);
});

server.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
