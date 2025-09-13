import {
  API_GEO,
  API_GEO_COUNT,
  API_GEO_FORMAT,
  API_GEO_LANGUAGE,
  API_METEO,
} from "@/config";
import { AppDataSource } from "@/config/database";
import { WeatherCache, WeatherHistory } from "@/database";
import axios from "axios";
import { CityGeo, CityGeoResponse, WeatherResponse } from "./weather.types";

export class WeatherService {
  public async getCityByName(
    city: string,
    lang: string = API_GEO_LANGUAGE as string,
  ): Promise<CityGeoResponse> {
    try {
      if (!API_GEO || !lang) {
        return {
          success: false,
          error: { code: 500, message: "API_GEO is not defined" },
        };
      }
      const response = await axios.get(API_GEO, {
        params: {
          name: city,
          count: API_GEO_COUNT,
          format: API_GEO_FORMAT,
          language: lang,
        },
      });
      const { latitude, longitude, id, timezone } = response.data.results[0];
      return {
        success: true,
        cityGeo: {
          latitude,
          longitude,
          id,
          timezone,
          raw: response.data.results[0],
        },
      };
    } catch (error) {
      console.error("Error fetching city data:", error);
      throw new Error("Ошибка при получении данных города", error as Error);
    }
  }
  public async getWeather(
    { latitude: lat, longitude: lon, timezone }: CityGeo,
    city: string,
  ): Promise<WeatherResponse> {
    const cacheRepo = AppDataSource.getRepository(WeatherCache);
    const historyRepo = AppDataSource.getRepository(WeatherHistory);
    const now = new Date();
    now.setMinutes(0, 0, 0);

    const hourBucket = new Date(now);

    const cached = await cacheRepo.findOne({
      where: { city, hourBucket },
    });
    if (cached) {
      return cached.data as WeatherResponse;
    }

    try {
      if (!API_METEO) {
        return {
          success: false,
          error: { code: 500, message: "API_METEO or TIMEZONE is not defined" },
        };
      }
      const response = await axios.get(API_METEO, {
        params: {
          latitude: lat,
          longitude: lon,
          timezone: timezone,
          hourly: "temperature_2m,precipitation,wind_speed_10m",
          daily:
            "temperature_2m_max,temperature_2m_min,precipitation_sum,daylight_duration,rain_sum,snowfall_sum",
        },
      });
      const weatherData: WeatherResponse = response.data;
      await cacheRepo.upsert(
        {
          city,
          latitude: lat,
          longitude: lon,
          data: weatherData,
          hourBucket,
        },
        ["city", "hourBucket"],
      );

      const { hourly } = weatherData;
      if (hourly?.time) {
        const historyRecords = hourly.time.map((time: string, idx: number) => ({
          city,
          latitude: lat,
          longitude: lon,
          timestamp: new Date(time),
          temperature: hourly.temperature_2m?.[idx] ?? null,
          precipitation: hourly.precipitation?.[idx] ?? null,
        }));
        await historyRepo.upsert(historyRecords, ["city", "timestamp"]);
      }
      return weatherData;
    } catch (error) {
      return {
        success: false,
        error: {
          code: 500,
          message:
            error instanceof Error
              ? error.message
              : "API_METEO or TIMEZONE is not defined",
        },
      };
    }
  }
}
