const express = require("express");
const router = express.Router();
const { loginUser, getCandidateData } = require("../controllers/f11");

router.post("/login", loginUser);
router.get("/candidate/:id", getCandidateData);

module.exports = router;