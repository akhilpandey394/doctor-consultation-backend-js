const express = require("express");

const router = express.Router();

const doctorController =
require("../controllers/doctor.controller");

const authMiddleware =
require("../middleware/auth.middleware");

router.get("/", authMiddleware,
doctorController.getAllDoctors);

router.get("/:id", authMiddleware,
doctorController.getDoctorById);

module.exports = router;