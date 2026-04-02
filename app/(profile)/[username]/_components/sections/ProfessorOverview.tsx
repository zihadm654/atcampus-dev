import Course from "@/components/courses/Course";
import BlurImage from "@/components/shared/blur-image";
import { Icons } from "@/components/shared/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProfilePermissions } from "@/types/profile-types";
import type { CourseData, UserData } from "@/types/types";

interface ProfessorOverviewProps {
  courses: any;
  isOwnProfile: boolean;
  permissions: ProfilePermissions;
  researches: any;
  user: UserData;
}

export default function ProfessorOverview({
  courses,
  researches,
  permissions,
  user,
}: ProfessorOverviewProps) {
  return (
    <div className="space-y-4">
      <div className="grid w-full gap-3 lg:grid-cols-2">
        <Card className="flex-1 rounded-xl shadow-sm">
          <CardHeader className="py-0">
            <CardTitle className="flex items-center font-semibold text-xl">
              Features
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-2">
            {researches.slice(0, 3).map((research: any) => (
              <div key={research.id}>
                <BlurImage
                  alt={research.title}
                  height={150}
                  src={research.user.image || "/_static/avatars/shadcn.jpeg"}
                  width={150}
                />
                <h2 className="font-semibold text-md">{research.title}</h2>
              </div>
            ))}
            <div />
          </CardContent>
        </Card>
        <Card className="flex-1 rounded-xl shadow-sm">
          <CardHeader className="py-0">
            <CardTitle className="flex items-center font-semibold text-xl">
              Basic Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <h1 className="font-semibold text-md">Professor at:</h1>
            <p className="flex items-center gap-2">
              <Icons.email className="size-6" />
              {user.email}
            </p>
            <p className="flex items-center gap-2">
              <Icons.link className="size-6" />
              {user.website}
            </p>
            <p className="flex items-center gap-2">
              <Icons.location className="size-6" />
              {user.location}
            </p>
          </CardContent>
        </Card>
      </div>
      <Card className="rounded-xl border-none p-0 shadow-sm">
        <CardHeader className="py-0">
          <CardTitle className="flex items-center font-semibold text-xl">
            Courses
          </CardTitle>
        </CardHeader>
        <CardContent>
          {courses && courses.length > 0 && (
            <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
              {courses.slice(0, 3)?.map((course: CourseData) => (
                <Course course={course} key={course.id} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
