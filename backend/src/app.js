// import express from "express";

// import path from "path";
// import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";

// import productRoutes from "./routes/productRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import brandRoutes from "./routes/brandRoutes.js";
// import enquiryRoutes from "./routes/enquiryRoutes.js";
// import authRoutes from "./routes/authRoutes.js";


// const app = express();

// app.use(helmet());

// app.use(cors({
//   origin: "http://localhost:5177",
//   credentials: true
// }));
// app.use(
//   "/uploads",
//   express.static(path.resolve("uploads"))
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(morgan("dev"));

// app.get("/api/health", (req, res) => {
//   res.json({
//     success: true,
//     message: "Rajalakshmi Agency API is running"
//   });
// });

// app.use("/api/products", productRoutes);
// app.use("/api/categories", categoryRoutes);
// app.use("/api/brands", brandRoutes);
// app.use("/api/enquiries", enquiryRoutes);
// app.use("/api/auth", authRoutes);

// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "API endpoint not found"
//   });
// });

// export default app;


import express from "express";
import cors from "cors";
import path from "path";

// API routes
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import brandRoutes from "./routes/brandRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// =====================================================
// CORS CONFIGURATION
// =====================================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests from Postman and server-to-server clients
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error(`CORS blocked for origin: ${origin}`)
      );
    },
    credentials: true,
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

// =====================================================
// BODY PARSING
// =====================================================

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// =====================================================
// STATIC FILE SERVING
// =====================================================

// Product and category uploaded images
app.use(
  "/uploads",
  express.static(path.resolve("uploads"))
);

// =====================================================
// HEALTH CHECK
// =====================================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Rajalakshmi Agency API is running",
    timestamp: new Date().toISOString(),
  });
});

// =====================================================
// API ROUTES
// =====================================================

app.use("/api/products", productRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/brands", brandRoutes);

app.use("/api/enquiries", enquiryRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/banners", bannerRoutes);

// =====================================================
// ROOT ROUTE
// =====================================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Rajalakshmi Agency API",
  });
});

// =====================================================
// 404 HANDLER
// =====================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// =====================================================
// GLOBAL ERROR HANDLER
// =====================================================

app.use((err, req, res, next) => {
  console.error("API Error:", err);

  if (err.message?.startsWith("CORS blocked")) {
    return res.status(403).json({
      success: false,
      message: err.message,
    });
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "File size exceeds the allowed limit.",
    });
  }

  return res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

export default app;
