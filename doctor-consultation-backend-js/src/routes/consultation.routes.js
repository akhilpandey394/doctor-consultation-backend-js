const express = require("express");

const messageController =
require("../controllers/message.controller");

const router = express.Router();

const consultationController =
require("../controllers/consultation.controller");

const authMiddleware =
require("../middleware/auth.middleware");

router.post(
    "/",
    authMiddleware,
    consultationController.create
);

router.get(
    "/",
    authMiddleware,
    consultationController.getAll
);

router.get(
    "/:id",
    authMiddleware,
    consultationController.getById
);

router.patch(
    "/:id/status",
    authMiddleware,
    consultationController.updateStatus
);

router.post(
    "/:id/messages",
    authMiddleware,
    messageController.send
);

router.get(
    "/:id/messages",
    authMiddleware,
    messageController.getAll
);

module.exports = router;