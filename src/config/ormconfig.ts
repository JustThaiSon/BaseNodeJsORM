import { DataSource } from "typeorm";
import { User } from "../domain/entities/User";
import { Product } from "../domain/entities/Product";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "nodebase",
  synchronize: false, // Use migrations instead of auto-sync
  logging: process.env.NODE_ENV === "development",
  entities: [User, Product],
  migrations: ["dist/infrastructure/migrations/*.js"],
  subscribers: ["dist/infrastructure/subscribers/*.js"],
});