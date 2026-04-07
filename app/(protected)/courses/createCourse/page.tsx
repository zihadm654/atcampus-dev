import { redirect } from "next/navigation";
import { getCurrentUser } from "@/app/actions/user";
import { CreateCourseForm } from "@/components/forms/create-course";
import type { Course } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";

// Define the type for course with included relations
type CourseWithRelations = Course & {
  instructor: any;
  faculty: any;
  school: any;
};

interface PostCoursePageProps {
  searchParams: { edit?: string };
}

// export async function generateMetadata({ searchParams }: PostCoursePageProps) {
//   const { edit } = await searchParams;
//   const isEdit = !!edit;
//   return constructMetadata({
//     title: isEdit ? "Edit Course - AtCampus" : "Create Course - AtCampus",
//     description: isEdit ? "Edit course information." : "Create a new course.",
//   });
// }

const PostCoursePage = async ({ searchParams }: PostCoursePageProps) => {
  const user = await getCurrentUser();
  if (!user) {
    return redirect("/sign-in");
  }

  const courseId = await searchParams.edit;
  let course: CourseWithRelations | null = null;
  if (courseId) {
    course = (await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: true,
        faculty: true,
        school: true,
      },
    })) as CourseWithRelations | null;

    if (!course) {
      return redirect("/courses");
    }

    // Check if user is the instructor or has permission to edit
    if (course.instructorId !== user.id && user.role !== "institution") {
      return redirect("/courses");
    }
  }

  return (
    <div className="mt-5 w-full">
      <CreateCourseForm course={course} user={user} />
    </div>
  );
};

export default PostCoursePage;
