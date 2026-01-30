const express = require('express');
const path = require('path');
const app = express();
const PORT = 8181;

// Folder public untuk CSS & JS
app.use(express.static(path.join(__dirname, 'public')));

// Route utama
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`School landing page running at http://localhost:${PORT}`);
});

