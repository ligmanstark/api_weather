import { API_GEO_LANGUAGE } from "@/config";
import { NextFunction, Request, Response } from "express";
import { WeatherService } from "./weather.service";

const weatherService = new WeatherService();

export class WeatherController {
  /**
   * Погода по фиксированным координатам (например, Ижевск)
   */
  public async getWeather(req: Request, res: Response, next: NextFunction) {
    try {
      // здесь можно поставить дефолтные координаты Ижевска
      const lat = 56.8498;
      const lon = 53.2045;

      const data = await weatherService.getWeather(
        {
          latitude: lat,
          longitude: lon,
          timezone: "Europe/Samara",
        },
        "Izhevsk",
      );
      res.json(data);
    } catch (err) {
      next(err);
    }
  }

  /**
   * Погода по имени города
   */
  public async getWeatherByCity(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { city, lang } = req.query;

      if (!city || typeof city !== "string") {
        return res.status(400).json({
          success: false,
          error: { code: 400, message: "Укажите параметр city" },
        });
      }

      const language = typeof lang === "string" ? lang : API_GEO_LANGUAGE;

      const cityData = await weatherService.getCityByName(city, language);

      if (!cityData.success) {
        return res.status(500).json(cityData);
      }

      const { latitude, longitude, timezone } = cityData.cityGeo!;
      const weather = await weatherService.getWeather(
        {
          latitude,
          longitude,
          timezone,
        },
        city,
      );

      res.json({
        success: true,
        city: city,
        coords: { latitude, longitude },
        weather,
      });
    } catch (err) {
      next(err);
    }
  }
}
