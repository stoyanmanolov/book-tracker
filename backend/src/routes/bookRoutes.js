const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");
const authMiddleware = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validateMiddleware");
const { saveBookSchema } = require("../validators/bookValidator");

router.use(authMiddleware);

router.post("/", validate(saveBookSchema), bookController.saveBook);
router.delete("/:id", bookController.removeBook)
router.get("/", bookController.getAllBooks);
router.post("/:id/rate", bookController.rateBook);
router.patch("/:id/status/:status", bookController.updateBookStatus);
router.get("/search/google", bookController.searchGoogleBooks);

module.exports = router;
