const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());

let messages = [
  { id: 1, user: 'Alice', text: 'Hello!' },
  { id: 2, user: 'Bob', text: 'Hi!' },
];

let currentId = 3;

app.get('/', (req, res) => {
  res.send('Chat API is running');
});

app.get('/api/messages', (req, res) => {
  res.json(messages);
});

app.post('/api/messages', (req, res) => {
  const { user, text } = req.body;

  if (!user || !text) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  const newMessage = {
    id: currentId++,
    user,
    text,
  };

  messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.put('/api/messages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { text } = req.body;

  const message = messages.find((m) => m.id === id);

  if (!message) {
    return res.status(404).json({ message: 'Message not found' });
  }

  message.text = text;
  res.json(message);
});

app.delete('/api/messages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  messages = messages.filter((m) => m.id !== id);
  res.json({ message: 'Deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
