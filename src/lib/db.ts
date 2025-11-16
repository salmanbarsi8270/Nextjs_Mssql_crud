import sql from "mssql";
import { env } from "./env";

const config: sql.config = {
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    server: env.DB_SERVER,
    database: env.DB_DATABASE,
    options: { encrypt: env.DB_ENCRYPT === "true", trustServerCertificate: env.DB_TRUST_CERT === "true", },
};

let pool: sql.ConnectionPool | null = null;

export async function getPool() {
    try {
        if (!pool) {
            pool = await sql.connect(config);
            console.log("Connected to SQL Server");
        }
        return pool;
    } catch (err) {
        console.error("Database connection failed:", err);
        throw err;
    }
}
