import "dotenv/config";
import app from "./app";
import { config } from "./config";

const startServerWithoutDB = async (): Promise<void> => {
  try {
    console.log("🚀 Starting server without database connection...");
    
    // Start server without database connection
    app.listen(config.port, () => {
      console.log(`🚀 Server is running on port ${config.port}`);
      console.log(`📝 Environment: ${config.nodeEnv}`);
      console.log(`🔗 Health check: http://localhost:${config.port}/health`);
      console.log(`⚠️  Note: Database connection is required for full functionality`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServerWithoutDB();