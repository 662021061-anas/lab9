const express = require('express');
const cors = require('cors');
require('dotenv').config();
const bookRoutes = require('./routes/bookRoutes'); // ตรวจสอบจุดนี้ครับ

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', bookRoutes); // เชื่อมต่อเส้นทาง API

app.get('/', (req, res) => {
    res.send('Server is ready!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});