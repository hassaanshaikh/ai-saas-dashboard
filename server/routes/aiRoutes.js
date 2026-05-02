const router = require("express").Router();
const { chat, summarize } = require("../controllers/aiController");

router.post("/chat", chat);
router.post("/summarize", summarize);

module.exports = router;