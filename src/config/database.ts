import { WeatherCache, WeatherHistory } from "@/database";
import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASS || "postgres",
  database: process.env.DB_NAME || "weather",
  synchronize: false,
  logging: true,
  entities: [WeatherCache, WeatherHistory],
  subscribers: [],
  migrations: ["src/migrations/*.ts"],
});

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected successfully");
    console.log(
      "Entities loaded:",
      AppDataSource.entityMetadatas.map((e) => e.name),
    );
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });
