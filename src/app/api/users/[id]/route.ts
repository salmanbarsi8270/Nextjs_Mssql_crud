import { NextRequest, NextResponse } from "next/server";
import { getPool } from "../../../../lib/db";

// -------------------- UPDATE USER --------------------
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const userId = Number(id);
    const body = await req.json();
    const pool = await getPool();

    // Update
    await pool.request().input("id", userId).input("name", body.name).input("email", body.email).query(`UPDATE Users SET name = @name, email = @email WHERE id = @id`);
    const select = await pool.request().input("id", userId).query("SELECT id, name, email, created_at FROM Users WHERE id = @id");
    const updatedUser = select.recordset?.[0] ?? null;

    return NextResponse.json({ message: `User ${userId} updated`, user: updatedUser }, { status: 200 });
  } catch (err) {
    console.error("Update failed:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

// -------------------- DELETE USER --------------------
export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> } ) {
  try {
    const { id } = await context.params;
    const userId = Number(id);

    const pool = await getPool();
    await pool.request().input("id", userId).query("DELETE FROM Users WHERE id = @id");

    return NextResponse.json({ message: `User ${userId} deleted` });
  } catch (error) {
    console.error("DELETE error:", error);
    return NextResponse.json(
      { error: "Error deleting user" },
      { status: 500 }
    );
  }
}
