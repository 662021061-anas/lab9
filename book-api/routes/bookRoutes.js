const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController'); // ใช้ ../ เพื่อถอยออกจากโฟลเดอร์ routes

router.get('/books', bookController.getAllBooks);

module.exports = router;