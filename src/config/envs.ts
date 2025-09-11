import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 3000;
export const TIMEZONE = process.env.TZ || "UTC";
export const LAT_IZSH = process.env.LAT_IZSH;
export const LON_IZSH = process.env.LON_IZSH;
export const API_METEO = process.env.API_METEO;
export const API_GEO = process.env.API_GEO;
export const API_GEO_LANGUAGE = process.env.API_GEO_LANGUAGE;
export const API_GEO_FORMAT = process.env.API_GEO_FORMAT;
export const API_GEO_COUNT = process.env.API_GEO_COUNT;
