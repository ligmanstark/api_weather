import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateWeatherTables1757742509181 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Таблица кеша погоды
    await queryRunner.query(`
            CREATE TABLE "weather_cache" (
                "id" SERIAL PRIMARY KEY,
                "city" varchar(255) NOT NULL,
                "latitude" float NOT NULL,
                "longitude" float NOT NULL,
                "data" jsonb NOT NULL,
                "created_at" TIMESTAMP WITH TIME ZONE DEFAULT now(),
                "hourBucket" TIMESTAMP WITH TIME ZONE NOT NULL
            );
        `);

    await queryRunner.query(`
            CREATE UNIQUE INDEX "idx_weather_cache_city_hour" 
            ON "weather_cache" ("city", "hourBucket");
        `);

    // Таблица истории погоды
    await queryRunner.query(`
            CREATE TABLE "weather_history" (
                "id" SERIAL PRIMARY KEY,
                "city" varchar(255) NOT NULL,
                "latitude" float NOT NULL,
                "longitude" float NOT NULL,
                "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL,
                "temperature" float,
                "precipitation" float,
                "created_at" TIMESTAMP WITH TIME ZONE DEFAULT now()
            );
        `);

    await queryRunner.query(`
            CREATE UNIQUE INDEX "idx_weather_history_city_timestamp" 
            ON "weather_history" ("city", "timestamp");
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "weather_history";`);
    await queryRunner.query(`DROP TABLE "weather_cache";`);
  }
}
