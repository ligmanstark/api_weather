import { Router } from "express";
import { WeatherController } from "./weather.controller";

const router = Router();
const weatherController = new WeatherController();

/**
 * @swagger
 * tags:
 *   - name: Weather
 *     description: Weather forecast endpoints
 */

/**
 * @swagger
 * /api/weather/test/:
 *   get:
 *     summary: Get weather forecast for Izhevsk (default city)
 *     tags: [Weather]
 *     responses:
 *       200:
 *         description: Weather data successfully retrieved
 */
router.get("/test/", (req, res, next) =>
  weatherController.getWeather(req, res, next),
);

/**
 * @swagger
 * /api/weather/:
 *   get:
 *     summary: Get weather forecast by city name
 *     tags: [Weather]
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         required: true
 *         description: Name of the city (e.g. "Izhevsk")
 *       - in: query
 *         name: lang
 *         schema:
 *           type: string
 *         required: false
 *         description: Lang of the city (e.g. "ru" or "en"). Default is "en"
 *     responses:
 *       200:
 *         description: Weather data successfully retrieved
 *       400:
 *         description: Missing or invalid city name
 *       500:
 *         description: Error fetching weather data
 */
router.get("/", (req, res, next) =>
  weatherController.getWeatherByCity(req, res, next),
);

export default router;
