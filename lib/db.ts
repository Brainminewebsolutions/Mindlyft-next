import "server-only";
import mysql, { type Pool, type PoolConnection, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

// MySQL / MariaDB credentials come from environment variables only.
// Hostinger may provide DATABASE_URL; otherwise use DB_HOST, DB_PORT,
// DB_NAME, DB_USER, and DB_PASSWORD.
//
// DATETIME columns are stored in UTC. They are read back as plain strings
// (dateStrings) and converted with toIso() so there is no timezone guessing.

declare global {
  var __mindlyftPool: Pool | undefined;
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}. See .env.example.`);
  return value;
}

function createPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;
  const poolOptions = {
    charset: "utf8mb4",
    timezone: "Z" as const,
    dateStrings: true,
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_POOL_SIZE) || 5,
    queueLimit: 50,
    connectTimeout: 10_000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10_000,
    allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== "false",
    ...(process.env.DB_SSL === "true"
      ? {
          ssl: {
            rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
          },
        }
      : {}),
  };

  if (databaseUrl) {
    const url = new URL(databaseUrl);
    const database = decodeURIComponent(url.pathname.replace(/^\/+/, ""));
    if (!["mysql:", "mariadb:"].includes(url.protocol) || !url.hostname || !url.username || !database) {
      throw new Error("DATABASE_URL must be a MySQL URL containing a host, username, and database name.");
    }

    return mysql.createPool({
      ...poolOptions,
      host: url.hostname,
      port: Number(url.port) || 3306,
      database,
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
    });
  }

  const password = process.env.DB_PASSWORD;
  if (password === undefined) {
    throw new Error(
      "Missing environment variable DB_PASSWORD. Set it to an empty value if your local MySQL account has no password."
    );
  }

  return mysql.createPool({
    ...poolOptions,
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    database: required("DB_NAME"),
    user: required("DB_USER"),
    password,
  });
}

// One pool per server process (survives hot reloads in development).
export function db(): Pool {
  if (!globalThis.__mindlyftPool) globalThis.__mindlyftPool = createPool();
  return globalThis.__mindlyftPool;
}

type Param = string | number | boolean | Date | null | Buffer | (string | number)[];

export async function query<T = Record<string, unknown>>(sql: string, params: Param[] = []): Promise<T[]> {
  const [rows] = await db().query<RowDataPacket[]>(sql, params);
  return rows as unknown as T[];
}

export async function queryOne<T = Record<string, unknown>>(sql: string, params: Param[] = []): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}

export async function exec(sql: string, params: Param[] = [], conn?: PoolConnection): Promise<ResultSetHeader> {
  const [result] = await (conn ?? db()).query<ResultSetHeader>(sql, params);
  return result;
}

export async function count(sql: string, params: Param[] = []): Promise<number> {
  const row = await queryOne<{ n: number | string }>(sql, params);
  return Number(row?.n ?? 0);
}

// "2026-11-13 10:05:00" (UTC) -> "2026-11-13T10:05:00.000Z"
export function toIso(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  const d = new Date(value.replace(" ", "T") + "Z");
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

// True when the database is simply unreachable / not set up (used to show a
// friendly message instead of a stack trace).
export function describeDbError(err: unknown): string {
  const e = err as { code?: string; message?: string };
  switch (e?.code) {
    case "ECONNREFUSED":
    case "ENOTFOUND":
    case "ETIMEDOUT":
    case "EHOSTUNREACH":
      return "Cannot reach the database. Check DB_HOST (use \"localhost\" when the site runs on Hostinger; remote access must be enabled to connect from elsewhere).";
    case "ER_ACCESS_DENIED_ERROR":
      return "The database rejected the configured user or password. Check DB_USER / DB_PASSWORD, confirm the MySQL user is assigned to DB_NAME, and allow connections from this server.";
    case "ER_BAD_DB_ERROR":
      return "Database not found (check DB_NAME).";
    case "ER_NO_SUCH_TABLE":
      return "Database tables are missing. Run database/mindlyft_admin.sql in phpMyAdmin.";
    default:
      return e?.message ?? "Database error.";
  }
}
