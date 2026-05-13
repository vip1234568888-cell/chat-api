const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());

const DB_PATH = path.join(__dirname, 'chat_data.json');

if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify([]));
}

function readChats() {
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data);
}

function writeChats(chats) {
  fs.writeFileSync(DB_PATH, JSON.stringify(chats, null, 2));
}

app.post('/api/send_reply', (req, res) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey !== 'MY_CHAT_APP_SECRET_KEY_2026') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { username, message } = req.body;
  if (!username || !message) {
    return res.status(400).json({ error: 'Missing username or message' });
  }

  const chats = readChats();
  chats.push({
    username,
    message,
    timestamp: new Date().toISOString()
  });
  writeChats(chats);

  res.json({ success: true });
});

app.get('/api/get_chat_list', (req, res) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey !== 'MY_CHAT_APP_SECRET_KEY_2026') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const chats = readChats();
  res.json(chats);
});

const port = process.env.PORT || 10000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

