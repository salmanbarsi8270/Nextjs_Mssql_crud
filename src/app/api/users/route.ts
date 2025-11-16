import { NextResponse } from "next/server";
import { getPool } from "../../../lib/db";
import { userSchema } from "../../../lib/validation";

export async function GET() {
  const pool = await getPool();
  const result = await pool.request().query("SELECT * FROM Users ORDER BY created_at DESc");
  return NextResponse.json(result.recordset);
}

export async function POST(req: Request) {
  const body = await req.json();

  // Validate
  const parsed:any = userSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  const { name, email, password } = parsed.data;

  const pool = await getPool();
  await pool
    .request()
    .input("name", name)
    .input("email", email)
    .input("password", password)
    .query("INSERT INTO users (name, email, password) VALUES (@name, @email, @password)");

  return NextResponse.json({ message: "User created" });
}
