
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());


const DB_FILE = path.join(__dirname, 'notes.json');
let notes = [];
try {
  if (fs.existsSync(DB_FILE)) {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    notes = JSON.parse(raw) || [];
  }
} catch (err) {
  console.error('Could not read notes.json:', err);
}

function save() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(notes, null, 2));
  } catch (err) {
    console.error('Error saving notes:', err);
  }
}


app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.post('/api/notes', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'text is required' });
  }
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  const note = { id, text, createdAt: new Date().toISOString() };
  notes.push(note);
  save();
  res.status(201).json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  const before = notes.length;
  notes = notes.filter(n => n.id !== id);
  if (notes.length === before) {
    return res.status(404).json({ error: 'not found' });
  }
  save();
  res.json({ success: true });
});


app.use('/', express.static(path.join(__dirname, 'frontend')));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
