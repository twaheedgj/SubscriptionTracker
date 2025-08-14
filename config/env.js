import { config } from "dotenv";

config({ path:`.env.${process.env.NODE_ENV|| "development"}.local` });
export const NODE_ENV = process.env.NODE_ENV;
export const PORT = process.env.PORT;
export const DB_URL = process.env.DB_URL;
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;