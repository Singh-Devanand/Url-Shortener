const express = require("express");
const router = express.Router();

const {
    handleNewGeneratedShortUrl,
    handleGetAnylatic,
} = require("../controller/url");

router.post("/", handleNewGeneratedShortUrl);

router.get("/analytics/:shortId", handleGetAnylatic);

module.exports = router;