const express = require('express');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

const html = (message) => `<html><body><h1>${message}</h1></body></html>`;

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'DevOps Jenkins Task 03 API',
    port: Number(PORT),
    endpoints: ['GET /search', 'GET /view', 'POST /login', 'PUT /updateprofile', 'DELETE /del']
  });
});

// SEARCH API
app.get('/search', (req, res) => {
  res.type('html').send(html('INSIDE SEARCH API..'));
});

// VIEW API
app.get('/view', (req, res) => {
  res.type('html').send(html('INSIDE VIEW API..'));
});

// LOGIN API
app.post('/login', (req, res) => {
  res.type('html').send(html('INSIDE LOGIN API..'));
});

// UPDATE PROFILE API
app.put('/updateprofile', (req, res) => {
  res.type('html').send(html('INSIDE UPDATE PROFILE API..'));
});

// DELETE API
app.delete('/del', (req, res) => {
  res.type('html').send(html('INSIDE DELETE API..'));
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `No API route exists for ${req.method} ${req.path}`
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`EXPRESS Server Started at Port No: ${PORT}`);
  });
}

module.exports = app;
