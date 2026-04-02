// Enhanced profile data types according to the design specification

import type { Prisma } from "@/generated/prisma/client";
import type { UserRole } from "@/generated/prisma/enums";

export interface ProfilePermissions {
  canAssignProfessors: boolean;
  canCreateCourses: boolean;
  canCreateFaculties: boolean;
  canCreateJobs: boolean;
  canCreateSchools: boolean;
  canDelete: boolean;
  canEdit: boolean;
  canManageAcademic: boolean;
  canViewPrivate: boolean;
}

export interface ExtendedSchool {
  _count: {
    faculties: number;
    courses: number;
  };
  coverPhoto?: string;
  description?: string;
  faculties: ExtendedFaculty[];
  id: string;
  isActive: boolean;
  logo?: string;
  name: string;
  organizationId: string;
  shortName?: string;
  slug: string;
  website?: string;
}

export interface ExtendedFaculty {
  _count: {
    professors: number;
    courses: number;
    students: number;
  };
  courses: Course[];
  coverPhoto?: string;
  description?: string;
  id: string;
  isActive: boolean;
  logo?: string;
  members: Member[];
  name: string;
  professors: Professor[];
  schoolId: string;
  shortName: any;
  slug: string;
  website?: string;
}

export interface Professor {
  department?: string;
  faculty?: {
    id: string;
    name: string;
  };
  facultyId?: string;
  id: string;
  office?: string;
  researchInterests: string[];
  title?: string;
  user: {
    id: string;
    name: string;
    username: string;
    image?: string;
    email: string;
  };
  userId: string;
  website?: string;
}

export interface Member {
  department?: string;
  faculty?: {
    id: string;
    name: string;
  };
  facultyId?: string;
  id: string;
  office?: string;
  organization: {
    id: string;
    name: string;
  };
  organizationId: string;
  researchInterests: string[];
  role: string;
  title?: string;
  user: {
    id: string;
    name: string;
    username: string;
    image?: string;
    email: string;
  };
  userId: string;
  website?: string;
}

export interface Course {
  _count: {
    enrollments: number;
  };
  code: string;
  credits?: number;
  description?: string;
  faculty: {
    id: string;
    name: string;
  };
  facultyId: string;
  id: string;
  instructor?: {
    id: string;
    name: string;
    username: string;
    image?: string;
  };
  instructorId?: string;
  isActive: boolean;
  semester?: string;
  title: string;
  year?: number;
}

export interface Enrollment {
  course: Course;
  courseId: string;
  enrolledAt: Date;
  grade?: string;
  id: string;
  status: EnrollmentStatus;
  userId: string;
}

export enum EnrollmentStatus {
  PENDING = "PENDING",
  ENROLLED = "ENROLLED",
  COMPLETED = "COMPLETED",
  DROPPED = "DROPPED",
  FAILED = "FAILED",
}

export interface Job {
  _count: {
    applications: number;
  };
  benefits: string[];
  company?: string;
  deadline?: Date;
  description: string;
  id: string;
  isActive: boolean;
  location?: string;
  requirements: string[];
  salary?: string;
  title: string;
  type: JobType;
  user: {
    id: string;
    name: string;
    username: string;
    image?: string;
  };
  userId: string;
}

export enum JobType {
  FULL_TIME = "FULL_TIME",
  PART_TIME = "PART_TIME",
  INTERNSHIP = "INTERNSHIP",
  CONTRACT = "CONTRACT",
  FREELANCE = "FREELANCE",
  VOLUNTEER = "VOLUNTEER",
}

export interface Research {
  _count: {
    collaborators: number;
  };
  abstract?: string;
  collaborators: {
    id: string;
    name: string;
    username: string;
    image?: string;
  }[];
  description: string;
  id: string;
  isPublic: boolean;
  keywords: string[];
  status: ResearchStatus;
  title: string;
  user: {
    id: string;
    name: string;
    username: string;
    image?: string;
  };
  userId: string;
}

export enum ResearchStatus {
  DRAFT = "DRAFT",
  IN_PROGRESS = "IN_PROGRESS",
  UNDER_REVIEW = "UNDER_REVIEW",
  PUBLISHED = "PUBLISHED",
  COMPLETED = "COMPLETED",
}

export interface ProfileUserData {
  _count: {
    posts: number;
    research: number;
    followers: number;
  };
  bio?: string;
  courses: Course[];
  coverImage?: string;
  createdAt: Date;
  currentSemester?: string;
  displayUsername: string;
  email: string;
  emailVerified: boolean;
  enrollments: Enrollment[];
  id: string;
  image?: string;
  instituteId?: string;
  institution?: string;
  jobs: Job[];
  members: Member[];
  name: string;
  research: Research[];
  role: UserRole;
  schools: ExtendedSchool[];
  status: UserStatus;
  username: string;
  userSkills: UserSkill[];
}

export interface UserSkill {
  _count?: {
    endorsements: number;
  };
  id: string;
  skill: {
    name: string;
    category?: string;
    difficulty: SkillLevel;
    yearsOfExperience: number;
  };
  skillId: string;
}

export enum SkillLevel {
  BEGINNER = "BEGINNER",
  INTERMEDIATE = "INTERMEDIATE",
  ADVANCED = "ADVANCED",
  EXPERT = "EXPERT",
}

export enum UserStatus {
  PENDING = "PENDING",
  ACTIVE = "ACTIVE",
  REJECTED = "REJECTED",
  SUSPENDED = "SUSPENDED",
}

export interface ProfileData {
  permissions: ProfilePermissions;
  user: ProfileUserData;
}

// Tab configuration interface
export interface TabConfig {
  disabled?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  permission?: keyof ProfilePermissions;
  roles: UserRole[];
  value: string;
}

// Prisma select queries for profile data
export function getProfileUserDataSelect(_loggedInUserId: string) {
  return {
    id: true,
    username: true,
    displayUsername: true,
    name: true,
    bio: true,
    role: true,
    institution: true,
    instituteId: true,
    status: true,
    currentSemester: true,
    image: true,
    coverImage: true,
    email: true,
    emailVerified: true,
    createdAt: true,
    userSkills: {
      include: {
        skill: {
          select: {
            name: true,
            category: true,
            difficulty: true,
            yearsOfExperience: true,
          },
        },
        _count: {
          select: {
            endorsements: true,
          },
        },
      },
    },
    members: {
      include: {
        organization: {
          select: {
            id: true,
            name: true,
          },
        },
        faculty: {
          select: {
            id: true,
            name: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
            email: true,
          },
        },
      },
    },
    _count: {
      select: {
        posts: true,
        research: true,
        followers: true,
      },
    },
  } satisfies Prisma.UserSelect;
}

export type ProfileUserSelectData = Prisma.UserGetPayload<{
  select: ReturnType<typeof getProfileUserDataSelect>;
}>;
