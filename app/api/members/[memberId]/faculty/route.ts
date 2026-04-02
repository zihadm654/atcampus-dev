import type { NextRequest } from "next/server";
import { getCurrentUser } from "@/app/actions/user";
import prisma from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  const { memberId } = await params;
  try {
    const user = await getCurrentUser();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { facultyId } = await req.json();

    // Get the member we're assigning faculty to
    const memberToUpdate = await prisma.workspaceMember.findUnique({
      where: {
        id: memberId,
      },
      include: {
        workspace: true,
      },
    });

    if (!memberToUpdate) {
      return Response.json({ error: "Member not found" }, { status: 404 });
    }

    // Check if the current user has permission to assign faculty
    // Only organization admins or owners can assign faculty to members
    const currentUserMembership = await prisma.workspaceMember.findFirst({
      where: {
        userId: user.id,
        workspaceId: memberToUpdate.workspaceId,
        role: {
          in: ["ADMIN", "OWNER"],
        },
      },
    });

    if (!currentUserMembership) {
      return Response.json(
        { error: "Insufficient permissions" },
        { status: 403 }
      );
    }

    // Update the member with the faculty assignment
    const updatedMember = await prisma.workspaceMember.update({
      where: {
        id: memberId,
      },
      data: {
        facultyId: facultyId || null,
      },
      include: {
        user: true,
        faculty: true,
        workspace: true,
      },
    });

    return Response.json(updatedMember);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
