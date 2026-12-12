require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const db = require("./config/db");
const databaseSelector = require("./middleware/databaseSelectorMiddleware");

// Routes
const authRoutes = require("./routes/authRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const stockRoutes = require("./routes/stockRoutes");
const saleRoutes = require("./routes/saleRoutes");
const customerRoutes = require("./routes/customerRoutes");
const userPermissionRoutes = require("./routes/userPermissionRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const resetDemoDatabase = require("./jobs/resetDemoDatabase");
const systemRoutes = require("./routes/systemRoutes");
const appointmentRoutes =
require("./routes/appointmentRoutes");
const consultationRoutes =
require("./routes/consultationRoutes");
const homeVisitRoutes = require("./routes/homeVisitRoutes");
const homeVisitConsultationRoutes =
require("./routes/homeVisitConsultationRoutes");
const prescriptionRoutes =
require("./routes/prescriptionRoutes");
const patientRoutes = require("./routes/patientRoutes");
const reportAnalyticRoutes = require("./routes/reportAnalyticRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(compression());
app.use(morgan("dev"));
app.use(databaseSelector);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/user-permissions", userPermissionRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/system", systemRoutes);
app.use(

    "/api/appointments",

    appointmentRoutes

);
app.use(
    "/api/consultations",
    consultationRoutes
);
app.use("/api/home-visits", homeVisitRoutes);
app.use(
    "/api/home-visit-consultations",
    homeVisitConsultationRoutes
);

app.use(
    "/api/prescriptions",
    prescriptionRoutes
);
app.use("/api/patients", patientRoutes);
app.use("/api/reports", reportAnalyticRoutes);

// Test Route
app.get("/", async (req, res) => {

    try {

        const [rows] = await db.query("SELECT NOW() AS serverTime");

        res.json({

            success: true,
            message: "StarTech Pharmacy API Running",
            database: "Connected",
            serverTime: rows[0].serverTime

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});

const PORT = process.env.PORT || 5000;
// Start Demo Reset Scheduler
resetDemoDatabase;

app.listen(PORT, () => {

    console.log("======================================");
    console.log("StarTech Pharmacy Server Started");
    console.log(`http://localhost:${PORT}`);
    console.log("======================================");

});