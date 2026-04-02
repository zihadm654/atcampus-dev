import { type NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/app/actions/user";
import prisma from "@/lib/prisma";

export async function GET(_req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let institutionId: string;

    if (user.role === "professor") {
      // For professors, get the organization they belong to via Member relationship
      const member = await prisma.workspaceMember.findFirst({
        where: {
          userId: user.id,
          role: "MEMBER",
        },
        include: {
          workspace: true,
        },
      });

      if (!member?.workspaceId) {
        return NextResponse.json(
          { error: "Professor is not assigned to any organization" },
          { status: 404 }
        );
      }

      // Get the owner of the organization - this will be the institution user
      const organizationOwner = await prisma.workspaceMember.findFirst({
        where: {
          workspaceId: member.workspaceId,
          role: "OWNER",
        },
      });

      if (!organizationOwner?.userId) {
        return NextResponse.json(
          { error: "Organization has no owner" },
          { status: 404 }
        );
      }

      institutionId = organizationOwner.userId;
    } else if (user.role === "institution") {
      // For institutions, use their userId directly
      institutionId = user.id;
    } else {
      return NextResponse.json(
        { error: "User role not supported" },
        { status: 403 }
      );
    }

    // Fetch schools with their faculties
    const schools = await prisma.school.findMany({
      where: {
        institutionId,
        isActive: true,
      },
      include: {
        faculties: {
          where: {
            isActive: true,
          },
          select: {
            id: true,
            name: true,
            shortName: true,
            slug: true,
            description: true,
            isActive: true,
          },
          orderBy: {
            name: "asc",
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(schools);
  } catch (error) {
    console.error("Error fetching user schools and faculties:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
