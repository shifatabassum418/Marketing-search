const express = require('express');
const cors = require('cors');
const multer = require('multer');
const search = require('./search');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Configure multer for multiple file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});
const upload = multer({ storage });

// Upload endpoint
app.post('/upload', upload.array('files', 20), (req, res) => {
  res.json({ files: req.files });
});

// Search endpoint
app.get('/search', (req, res) => {
  const { q } = req.query;
  const results = search(q);
  res.json(results);
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
