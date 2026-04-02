import type { NextRequest } from "next/server";
import { getCurrentUser } from "@/app/actions/user";
import prisma from "@/lib/prisma";
import { getResearchDataInclude, type ResearchesPage } from "@/types/types";

export async function GET(req: NextRequest) {
  try {
    const cursor = req.nextUrl.searchParams.get("cursor") || undefined;

    const pageSize = 10;

    const user = await getCurrentUser();

    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const saveResearches = await prisma.savedResearch.findMany({
      where: {
        userId: user.id,
      },
      include: {
        research: {
          include: getResearchDataInclude(user.id),
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: pageSize + 1,
      cursor: cursor ? { id: cursor } : undefined,
    });

    const nextCursor =
      saveResearches.length > pageSize ? saveResearches[pageSize].id : null;

    const data: ResearchesPage = {
      researches: saveResearches
        .slice(0, pageSize)
        .map((bookmark) => bookmark.research),
      nextCursor,
    };

    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
