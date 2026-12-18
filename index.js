const { createApp } = require('./src/app');

const port = process.env.PORT || 3000;
const app = createApp();

// Uji kegagalan sengaja (Latihan 6 Step 4): syntax error
app.listen(port, () => {
  console.log(`Server berjalan pada port ${port}`
});
