const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const doctorRoutes = require("./routes/doctor.routes");
const consultationRoutes = require("./routes/consultation.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Doctor Consultation Backend API 🚀"
    });
});

// Routes
app.use("/auth", authRoutes);
app.use("/doctors", doctorRoutes);
app.use("/consultations", consultationRoutes);

const errorMiddleware =
require("./middleware/error.middleware");

app.use(errorMiddleware);


module.exports = app;