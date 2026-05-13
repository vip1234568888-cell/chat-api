const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// 你的专属密钥（可以改成你自己的复杂字符串）
const API_KEY = "MY_CHAT_APP_SECRET_KEY_2026";

// 数据库配置
const db = mysql.createConnection({
  host: 'sql104.infinityfree.com',
  user: 'if0_41892032',
  password: 'XKZBFHnMUeLH',
  database: 'if0_41892032_chat_system'
});

db.connect((err) => {
  if (err) console.error('数据库连接失败:', err);
  else console.log('数据库连接成功');
});

// 获取聊天列表接口
app.get('/api/get_chat_list', (req, res) => {
  if (req.headers['x-api-key'] !== API_KEY) {
    return res.status(403).json({ code: 403, msg: '密钥错误，禁止访问' });
  }
  db.query("SELECT id, username, message, created_at FROM chat_messages ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json({ code: 500, msg: '查询失败' });
    res.json({ code: 200, data: results });
  });
});

// 发送消息接口
app.post('/api/send_reply', (req, res) => {
  if (req.headers['x-api-key'] !== API_KEY) {
    return res.status(403).json({ code: 403, msg: '密钥错误，禁止访问' });
  }
  const { username, message } = req.body;
  db.query("INSERT INTO chat_messages (username, message) VALUES (?, ?)", [username, message], (err) => {
    if (err) return res.status(500).json({ code: 500, msg: '发送失败' });
    res.json({ code: 200, msg: '发送成功' });
  });
});

module.exports = app;

