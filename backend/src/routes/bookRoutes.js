const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");
const authMiddleware = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validateMiddleware");
const { createBookSchema } = require("../validators/bookValidator");

router.use(authMiddleware);

router.post("/", validate(createBookSchema), bookController.createBook);
router.get("/", bookController.getAllBooks);
router.get("/:id", bookController.getBookById);
router.put("/:id", bookController.updateBook);
router.delete("/:id", bookController.deleteBook);
router.post("/:id/rate", bookController.rateBook);
router.patch("/:id/status/:status", bookController.updateBookStatus);
router.get("/search/google", bookController.searchGoogleBooks);

module.exports = router;
