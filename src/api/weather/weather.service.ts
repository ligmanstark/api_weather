import {
  API_GEO,
  API_GEO_COUNT,
  API_GEO_FORMAT,
  API_GEO_LANGUAGE,
  API_METEO,
} from "@/config";
import axios from "axios";
import { CityGeo, CityGeoResponse, WeatherResponse } from "./weather.types";

export class WeatherService {
  public async getCityByName(
    city: string,
    lang = API_GEO_LANGUAGE,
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
  public async getWeather({
    latitude: lat,
    longitude: lon,
    timezone,
  }: CityGeo): Promise<WeatherResponse> {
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
          hourly: "temperature_2m,precipitation",
          daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
        },
      });
      return response.data;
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
