const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'public');

app.use(express.static(publicDir));

app.get('/logo.jpg', (req, res) => {
  const jpgPath = path.join(publicDir, 'logo.jpg');
  const pngPath = path.join(publicDir, 'logo.png');
  if (fs.existsSync(jpgPath)) return res.sendFile(jpgPath);
  if (fs.existsSync(pngPath)) return res.sendFile(pngPath);
  res.status(404).send('Logo not found');
});

app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Supervision Audit server running on port ${PORT}`);
});
