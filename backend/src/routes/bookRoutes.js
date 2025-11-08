const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');
const { createBookSchema } = require('../validators/bookValidator');

router.use(authMiddleware);

router.post('/', validateMiddleware(createBookSchema), bookController.createBook);
router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);
router.put('/:id', bookController.updateBook);
router.delete('/:id', bookController.deleteBook);
router.get('/search/google', bookController.searchGoogleBooks);

module.exports = router;