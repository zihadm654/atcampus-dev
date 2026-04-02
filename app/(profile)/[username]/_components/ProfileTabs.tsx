"use client";

import { BookOpen, Building2, Users2 } from "lucide-react";
import { useState } from "react";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserRole } from "@/generated/prisma/enums";
import { calculateProfilePermissions } from "@/lib/permissions";
import type { TabConfig } from "@/types/profile-types";
import type { UserData } from "@/types/types";
import { ClubsTab } from "./tabs/ClubsTab";
import CoursesTab from "./tabs/CoursesTab";
import { EventsTab } from "./tabs/EventsTab";
import JobsTab from "./tabs/JobsTab";
// Import tab content components
import OverviewTab from "./tabs/OverviewTab";
import PostsTab from "./tabs/PostsTab";
import ResearchTab from "./tabs/ResearchTab";
import SchoolsTab from "./tabs/SchoolsTab";

// Enhanced role-based tab configuration with permissions
const TAB_CONFIGURATIONS: Record<UserRole, TabConfig[]> = {
  user: [
    {
      value: "overview",
      label: "Overview",
      icon: Icons.home,
      roles: [UserRole.user],
    },
    {
      value: "posts",
      label: "Posts",
      icon: Icons.post,
      roles: [UserRole.user],
    },
    {
      value: "courses",
      label: "Courses",
      icon: BookOpen,
      roles: [UserRole.user],
    },
    {
      value: "jobs",
      label: "Jobs & Activities",
      icon: Icons.job,
      roles: [UserRole.user],
    },
    {
      value: "research",
      label: "Research",
      icon: Icons.bookMarked,
      roles: [UserRole.user],
    },
  ],
  professor: [
    {
      value: "overview",
      label: "Overview",
      icon: Icons.home,
      roles: [UserRole.professor],
    },
    {
      value: "posts",
      label: "Posts",
      icon: Icons.post,
      roles: [UserRole.professor],
    },
    {
      value: "courses",
      label: "Courses",
      icon: BookOpen,
      roles: [UserRole.professor],
    },
    {
      value: "research",
      label: "Research",
      icon: Icons.bookMarked,
      roles: [UserRole.professor],
    },
  ],
  institution: [
    {
      value: "overview",
      label: "Overview",
      icon: Icons.home,
      roles: [UserRole.institution],
    },
    {
      value: "posts",
      label: "Posts",
      icon: Icons.post,
      roles: [UserRole.institution],
    },
    {
      value: "courses",
      label: "Courses",
      icon: BookOpen,
      roles: [UserRole.institution],
    },
    {
      value: "schools",
      label: "Schools",
      icon: Building2,
      roles: [UserRole.institution],
    },
    // {
    //   value: "clubs",
    //   label: "Clubs",
    //   icon: Icons.chart,
    //   roles: [UserRole.institution],
    // },
    // {
    //   value: "events",
    //   label: "Events",
    //   icon: Icons.settings,
    //   roles: [UserRole.institution],
    // },
    {
      value: "members",
      label: "Members",
      icon: Users2,
      roles: [UserRole.organization],
    },
  ],
  organization: [
    {
      value: "overview",
      label: "Overview",
      icon: Icons.home,
      roles: [UserRole.organization],
    },
    {
      value: "posts",
      label: "Posts",
      icon: Icons.post,
      roles: [UserRole.organization],
    },
    {
      value: "jobs",
      label: "Jobs",
      icon: Icons.job,
      roles: [UserRole.organization],
    },
    {
      value: "research",
      label: "Research",
      icon: Icons.bookMarked,
      roles: [UserRole.organization],
    },
  ],
  admin: [
    {
      value: "overview",
      label: "Overview",
      icon: Icons.home,
      roles: [UserRole.admin],
    },
    {
      value: "posts",
      label: "Posts",
      icon: Icons.post,
      roles: [UserRole.admin],
    },
    {
      value: "courses",
      label: "Courses",
      icon: BookOpen,
      roles: [UserRole.admin],
    },
    {
      value: "schools",
      label: "Schools",
      icon: Building2,
      roles: [UserRole.admin],
    },
    {
      value: "members",
      label: "Members",
      icon: Users2,
      roles: [UserRole.admin],
    },
    {
      value: "jobs",
      label: "Jobs",
      icon: Icons.job,
      roles: [UserRole.admin],
    },
    {
      value: "settings",
      label: "Settings",
      icon: Icons.settings,
      roles: [UserRole.admin],
    },
  ],
};

interface ProfileTabsProps {
  activeTab?: string;
  courses: any;
  jobs: any;
  loading?: {
    jobs?: boolean;
    researches?: boolean;
    courses?: boolean;
  };
  loggedInUserId: string;
  loggedInUserRole: string;
  onTabChange?: (tab: string) => void;
  researches: any;
  user: UserData;
}

// Helper function to get role-based tabs without permission filtering for profile viewing
const getProfileTabs = (role: UserRole): TabConfig[] =>
  TAB_CONFIGURATIONS[role] || TAB_CONFIGURATIONS.user;

export default function ProfileTabs({
  user,
  jobs,
  researches,
  courses,
  loggedInUserId,
  loggedInUserRole,
  activeTab = "overview",
  onTabChange,
  loading,
}: ProfileTabsProps) {
  const [currentTab, setCurrentTab] = useState(activeTab);

  // Calculate permissions based on user relationship and roles
  const permissions = calculateProfilePermissions(
    user.id,
    loggedInUserId,
    user.role as UserRole,
    loggedInUserRole as UserRole
  );

  // Get tabs based on the profile owner's role without permission filtering
  const roleTabs = getProfileTabs(user.role as UserRole);

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    onTabChange?.(tab);
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-sm">
      <Tabs onValueChange={handleTabChange} value={currentTab}>
        <div className="border-b">
          <TabsList className="flex h-auto w-full justify-start bg-transparent p-0">
            {roleTabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <TabsTrigger
                  className="flex items-center gap-2 rounded-none border-transparent border-b-2 px-4 py-3 transition-all data-[state=active]:border-blue-600 data-[state=active]:bg-blue-50/50 data-[state=active]:text-blue-600"
                  key={tab.value}
                  value={tab.value}
                >
                  <IconComponent className="size-4" />
                  <span className="hidden md:block">{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        {/* Tab Contents with proper permission checks and data passing */}
        <TabsContent className="space-y-2 p-3" value="overview">
          <OverviewTab
            courses={courses}
            jobs={jobs}
            loading={loading?.courses || loading?.jobs}
            loggedInUserId={loggedInUserId}
            permissions={permissions}
            researches={researches}
            user={user}
          />
        </TabsContent>

        <TabsContent className="mx-auto w-full max-w-2xl p-6" value="posts">
          <PostsTab permissions={permissions} user={user} />
        </TabsContent>

        <TabsContent className="p-3" value="courses">
          <CoursesTab
            courses={courses}
            isCurrentUser={user.id === loggedInUserId}
            permissions={permissions}
            user={user}
          />
        </TabsContent>

        <TabsContent className="p-4" value="jobs">
          <JobsTab
            jobs={jobs}
            loading={loading?.jobs}
            loggedInUserId={loggedInUserId}
            permissions={permissions}
            userRole={user.role as UserRole}
          />
        </TabsContent>

        <TabsContent className="p-3" value="research">
          <ResearchTab
            loading={loading?.researches}
            loggedInUserId={loggedInUserId}
            permissions={permissions}
            researches={researches}
            user={user}
            userRole={user.role as UserRole} // Pass the user prop
          />
        </TabsContent>

        {/* Institution-specific tabs */}
        <TabsContent className="p-4" value="schools">
          <SchoolsTab
            isCurrentUser={user.id === loggedInUserId}
            permissions={permissions}
            user={user}
          />
        </TabsContent>

        {/* Organization-specific tabs */}
        <TabsContent className="p-3" value="members">
          {/*<MembersTab
            loggedInUserId={loggedInUserId}
            permissions={permissions}
            user={user}
          />*/}
        </TabsContent>

        {/* Additional tabs for institutions */}
        <TabsContent value="clubs">
          <ClubsTab
            isOwnProfile={user.id === loggedInUserId}
            username={user.username || user.id}
            userRole={user.role}
          />
        </TabsContent>

        <TabsContent value="events">
          <EventsTab
            isOwnProfile={user.id === loggedInUserId}
            username={user.username || user.id}
            userRole={user.role}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
