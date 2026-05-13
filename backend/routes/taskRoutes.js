const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createTask, acceptTask, releaseStars, getAllTasks } = require('../controllers/taskController');

router.post('/create', auth, createTask);
router.put('/accept/:id', auth, acceptTask);
router.put('/release/:id', auth, releaseStars);
router.get('/all', getAllTasks);

module.exports = router;