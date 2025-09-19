import "reflect-metadata";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { config } from "./config";
import { swaggerSpec } from "./config/swagger";
import { responseMiddleware } from "./interfaces/middlewares/response.middleware";
import { errorMiddleware } from "./interfaces/middlewares/error.middleware";

// Routes
import authRoutes from "./interfaces/routes/auth.routes";
import userRoutes from "./interfaces/routes/user.routes";
import productRoutes from "./interfaces/routes/product.routes";

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: config.cors.origin,
  credentials: true
}));

// Logging middleware
app.use(morgan("combined"));

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Custom middleware
app.use(responseMiddleware);

// Swagger documentation (only in development)
if (config.nodeEnv === 'development') {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "Node.js Clean Architecture API",
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      docExpansion: 'none',
      filter: true,
      showExtensions: true,
      showCommonExtensions: true
    }
  }));
  
  console.log(`📚 Swagger UI available at: http://localhost:${config.port}/api-docs`);
} else {
  // In production, return 404 for swagger routes
  app.use("/api-docs*", (req, res) => {
    res.status(404).json({
      success: false,
      message: "API documentation not available in production"
    });
  });
}

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Error handling middleware (must be last)
app.use(errorMiddleware);

export default app;