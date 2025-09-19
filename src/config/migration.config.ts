import { DataSource } from "typeorm";
import { User } from "../domain/entities/User";
import { Product } from "../domain/entities/Product";
import dotenv from "dotenv";

dotenv.config();

export const MigrationDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "postgres", 
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "nodebase",
  synchronize: false,
  logging: true,
  entities: [User, Product],
  migrations: ["src/infrastructure/migrations/*.ts"],
  subscribers: ["src/infrastructure/subscribers/*.ts"],
});