import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('FoodyGo Backend is Running! 🚀');
});

app.listen(PORT, () => {
  console.log(`Server is shaking hands at http://localhost:${PORT}`);
});