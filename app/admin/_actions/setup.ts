"use server";

import { randomUUID, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { createSession } from "@/lib/auth";
import { db, describeDbError, exec } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { isEmail, validatePassword } from "./validation";

type SetupState = { error?: string } | undefined;

export async function createFirstAdmin(_previous: SetupState, formData: FormData): Promise<SetupState> {
  const setupToken = String(formData.get("setup_token") ?? "");
  const expectedToken = process.env.ADMIN_SETUP_TOKEN ?? "";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const fullName = String(formData.get("full_name") ?? "").trim().slice(0, 100);
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirm") ?? "");

  if (!expectedToken) return { error: "Set ADMIN_SETUP_TOKEN in the server environment before creating the first admin." };
  const submitted = Buffer.from(setupToken);
  const expected = Buffer.from(expectedToken);
  if (submitted.length !== expected.length || !timingSafeEqual(submitted, expected)) {
    return { error: "The setup token is incorrect." };
  }
  if (!isEmail(email)) return { error: "Enter a valid email address." };
  if (!fullName) return { error: "Enter your name." };
  const passwordProblem = validatePassword(password);
  if (passwordProblem) return { error: passwordProblem };
  if (password !== confirmation) return { error: "The passwords do not match." };

  let connection: PoolConnection | null = null;
  let locked = false;
  let userId = "";
  try {
    connection = await db().getConnection();
    const [lockRows] = await connection.query<Array<RowDataPacket & { acquired: number | string | null }>>(
      "SELECT GET_LOCK(?, 10) AS acquired",
      ["mindlyft_admin_setup"],
    );
    locked = Number(lockRows[0]?.acquired) === 1;
    if (!locked) return { error: "Admin setup is busy. Please try again." };
    const [existing] = await connection.query<Array<RowDataPacket & { id: string }>>(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [email],
    );
    if (existing.length > 0) {
      return { error: "An account with this email already exists. Sign in instead." };
    }

    userId = randomUUID();
    await exec(
      "INSERT INTO users (id, email, full_name, role, password_hash, created_at) VALUES (?, ?, ?, 'admin', ?, ?)",
      [userId, email, fullName, await hashPassword(password), new Date()],
      connection,
    );
  } catch (error) {
    console.error("[admin setup]", error);
    return { error: describeDbError(error) };
  } finally {
    if (connection) {
      try {
        if (locked) await connection.query("SELECT RELEASE_LOCK(?)", ["mindlyft_admin_setup"]);
      } finally {
        connection.release();
      }
    }
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-real-ip") ?? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  await createSession(userId, ip, requestHeaders.get("user-agent") ?? "");
  redirect("/admin/");
}
