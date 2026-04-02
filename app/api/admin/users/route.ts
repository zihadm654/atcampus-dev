import { NextResponse } from "next/server";
import { getCurrentUser } from "@/app/actions/user";
import { UserRole } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();

  if (!user || user.role !== UserRole.ADMIN) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
      },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error("Failed to fetch users:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
