type RawData = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id: number;
  admin2_id?: number;
  admin3_id?: number;
  admin4_id?: number;
  timezone: string;
  population: number;
  postcodes: string[];
  country_id: number;
  country: string;
  admin1: string;
  admin2?: string;
  admin3?: string;
  admin4?: string;
};

export type CityGeo = {
  latitude: number;
  longitude: number;
  timezone: string;
};

export type CityGeoWithRaw = CityGeo & {
  id: number;
  raw: RawData;
};

export type CityGeoResponse = {
  success: boolean;
  cityGeo?: CityGeoWithRaw;
  error?: ResponseError;
};

type HourlyData = {
  time: string[];
  temperature_2m: number[];
};

type HourlyUnits = {
  temperature_2m: string;
};

type RawWeatherData = {
  latitude: number;
  longitude: number;
  elevation: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  hourly: HourlyData;
  hourly_units: HourlyUnits;
};

export type HourlyWeather = {
  time: string[];
  temperature_2m?: number[];
  precipitation?: number[];
  wind_speed_10m?: number[];
};

export type ResponseError = {
  code: number;
  message: string;
};

export type WeatherResponse = {
  success: boolean;
  weatherData?: RawWeatherData;
  error?: ResponseError;
  hourly?: HourlyWeather; // 👈 добавляем
  daily?: any; // можно типизировать по API
};
