"use server";

import { revalidatePath } from "next/cache";
import type { UserRole } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { userRoleSchema } from "@/lib/validations/institutional";

export interface FormData {
  role: UserRole;
}

export async function updateUserRole(userId: string, data: FormData) {
  try {
    const session = await getCurrentUser();

    if (!session || session?.id !== userId) {
      throw new Error("Unauthorized");
    }

    const role = userRoleSchema.parse(data);

    // Update the user role.
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        role: role as UserRole,
      },
    });

    revalidatePath("/dashboard/settings");
    return { status: "success" };
  } catch (_error) {
    // console.log(error)
    return { status: "error" };
  }
}
