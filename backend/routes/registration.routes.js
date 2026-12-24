
const express = require("express");
const router = express.Router();

const {
    createRegistration,
    getRegistrations
} = require("../controllers/registration.controller");

router.post("/", createRegistration);
router.get("/", getRegistrations);

module.exports = router;
