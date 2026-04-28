const express = require("express");
const path = require("path");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// ===== STATIC FILES =====
app.use(express.static(path.join(__dirname, "public")));

// ===== TEST (for now keep dummy URLs) =====
app.use(
  "/testarena/teachers",
  createProxyMiddleware({
    target: "https://adaptivetestingplatfromteachers-759082157852.asia-south1.run.app",
    changeOrigin: true,
    pathRewrite: {
      "^/testarena/teachers": "",
    },

    onProxyReq: (proxyReq, req, res) => {
      proxyReq.setHeader("x-portal", "teacher");
    },
  })
);

app.use(
  "/testarena/students",
  createProxyMiddleware({
    target: "https://adaptivetestingplatfromstudents-759082157852.asia-south1.run.app",
    changeOrigin: true,
    pathRewrite: {
      "^/testarena/students": "",
    },

    onProxyReq: (proxyReq, req, res) => {
      proxyReq.setHeader("x-portal", "student");
    },
  })
);


// ===== DEFAULT ROUTE =====
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});


const PORT = 8080;
app.listen(PORT, () => console.log(`Gateway running on ${PORT}`));