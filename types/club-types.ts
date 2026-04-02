import type {
  ClubMemberRole,
  ClubStatus,
  ClubType,
} from "@/generated/prisma/enums";

// Enhanced club data types for comprehensive club management

export interface ExtendedClub {
  // Counts and stats
  _count: {
    members: number;
    likes: number;
    clubEvents: number;
  };
  approvalRequired: boolean;
  availableSpots?: number;
  bannerImage?: string | null;
  categories: string[];
  clubType: {
    ACADEMIC: "ACADEMIC";
    SPORTS: "SPORTS";
    CULTURAL: "CULTURAL";
    TECHNICAL: "TECHNICAL";
    SOCIAL: "SOCIAL";
    HOBBY: "HOBBY";
    PROFESSIONAL: "PROFESSIONAL";
    OTHER: "OTHER";
  };
  contactEmail?: string | null;
  contactPhone?: string | null;
  coverPhoto?: string | null;
  createdAt: Date;

  // Relations
  creator: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
    email: string;
  };
  creatorId: string;
  description: string;
  faculty?: {
    id: string;
    name: string;
  } | null;
  facultyId?: string | null;
  foundedYear?: number | null;
  id: string;
  isActive: boolean;

  // User-specific data
  isLiked?: boolean;
  isMember?: boolean;
  isOpenMembership: boolean;
  location?: string | null;
  logo?: string | null;
  maxMembers?: number | null;
  meetingSchedule?: string | null;
  memberCount?: number;
  memberRole?: ClubMemberRole;
  memberStatus?: "ACTIVE" | "INACTIVE" | "PENDING" | "REJECTED" | "SUSPENDED";
  membershipRequirements?: string | null;
  mission?: string | null;
  name: string;
  organization: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
  };
  organizationId: string;
  socialMedia?: {
    facebook?: string | null;
    instagram?: string | null;
    twitter?: string | null;
    linkedin?: string | null;
    discord?: string | null;
  } | null;
  status: ClubStatus;
  tags: string[];
  type: ClubType;
  updatedAt: Date;
  values: string[];
  vision?: string | null;
  websiteUrl?: string | null;
}

export interface ClubMember {
  applicationMessage?: string | null;
  club: {
    id: string;
    name: string;
    type: string;
  };
  clubId: string;
  createdAt: Date;
  id: string;
  joinedAt: Date;
  notes?: string | null;
  role: ClubMemberRole;
  status: "ACTIVE" | "INACTIVE" | "PENDING" | "REJECTED" | "SUSPENDED";
  updatedAt: Date;

  // Relations
  user: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
    email: string;
  };
  userId: string;
}

export interface ClubLike {
  club: {
    id: string;
    name: string;
  };
  clubId: string;
  createdAt: Date;
  id: string;

  // Relations
  user: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
  };
  userId: string;
}

export interface ClubEvent {
  // Relations
  club: ExtendedClub;
  clubId: string;
  createdAt: Date;
  displayOrder: number;
  event: {
    id: string;
    name: string;
    description: string;
    startDate: Date;
    endDate: Date;
    location: string;
    isOnline: boolean;
    status: string;
  };
  eventId: string;
  id: string;
  isFeatured: boolean;
}

export interface ClubWithDetails extends ExtendedClub {
  clubEvents: ClubEvent[];
  likes: ClubLike[];
  members: ClubMember[];
  upcomingEvents: Array<{
    id: string;
    name: string;
    startDate: Date;
    location: string;
    isFeatured: boolean;
  }>;
}

export interface ClubFilterOptions {
  categories?: string[];
  facultyId?: string;
  isOpenMembership?: boolean;
  limit?: number;
  organizationId?: string;
  page?: number;
  search?: string;
  status?: ClubStatus;
  tags?: string[];
  type?: ClubType;
}

export interface ClubStats {
  activeClubs: number;
  averageMembersPerClub: number;
  monthlyStats: Array<{
    month: string;
    newClubs: number;
    newMembers: number;
  }>;
  popularTypes: Array<{
    type: ClubType;
    count: number;
  }>;
  totalClubs: number;
  totalMembers: number;
}

export interface ClubMembershipData {
  applicationMessage?: string;
  clubId: string;
  joinedAt: Date;
  notes?: string;
  role: ClubMemberRole;
  status: "ACTIVE" | "INACTIVE" | "PENDING" | "REJECTED" | "SUSPENDED";
  userId: string;
}

export interface ClubCreationData {
  approvalRequired: boolean;
  categories: string[];
  contactEmail?: string | null;
  contactPhone?: string | null;
  description: string;
  facultyId?: string | null;
  foundedYear?: number | null;
  isOpenMembership: boolean;
  location?: string | null;
  maxMembers?: number | null;
  meetingSchedule?: string | null;
  membershipRequirements?: string | null;
  mission?: string | null;
  name: string;
  organizationId: string;
  socialMedia?: {
    facebook?: string | null;
    instagram?: string | null;
    twitter?: string | null;
    linkedin?: string | null;
    discord?: string | null;
  } | null;
  tags: string[];
  type: ClubType;
  values: string[];
  vision?: string | null;
  websiteUrl?: string | null;
}

export interface ClubUpdateData extends Partial<ClubCreationData> {
  isActive?: boolean;
  status?: ClubStatus;
}

// Club notification types
export interface ClubNotificationData {
  clubId: string;
  clubName: string;
  eventId?: string;
  eventName?: string;
  memberId?: string;
  memberName?: string;
  message?: string;
  recipientIds: string[];
  type:
    | "CLUB_CREATED"
    | "CLUB_UPDATED"
    | "MEMBER_JOINED"
    | "MEMBER_LEFT"
    | "MEMBER_APPROVED"
    | "MEMBER_REJECTED"
    | "EVENT_LINKED";
}

// Club permissions and access control
export interface ClubPermissions {
  canApproveMembers: boolean;
  canCreate: boolean;
  canDelete: boolean;
  canEdit: boolean;
  canJoin: boolean;
  canLeave: boolean;
  canLike: boolean;
  canLinkEvents: boolean;
  canManageMembers: boolean;
  canView: boolean;
}

// Club form data types for UI components
export interface ClubFormData {
  approvalRequired: boolean;
  bannerImage?: File;
  categories: string[];
  contactEmail: string;
  contactPhone: string;
  coverPhoto?: File;
  description: string;
  facultyId: string;
  foundedYear: number;
  isOpenMembership: boolean;
  location: string;
  logo?: File;
  maxMembers: number;
  meetingSchedule: string;
  membershipRequirements: string;
  mission: string;
  name: string;
  organizationId: string;
  socialMedia: {
    facebook: string;
    instagram: string;
    twitter: string;
    linkedin: string;
    discord: string;
  };
  tags: string[];
  type: ClubType;
  values: string[];
  vision: string;
  websiteUrl: string;
}

// Club directory and discovery
export interface ClubDirectoryData {
  clubs: ExtendedClub[];
  filters: ClubFilterOptions;
  hasMore: boolean;
  nextCursor?: string;
  totalCount: number;
}

// Club member management
export interface ClubMemberApplication {
  applicationMessage?: string;
  appliedAt: Date;
  clubId: string;
  id: string;
  role: ClubMemberRole;
  status: "PENDING";
  user: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
    email: string;
  };
  userId: string;
}

export interface ClubMemberUpdateData {
  notes?: string;
  role?: ClubMemberRole;
  status?: "ACTIVE" | "INACTIVE" | "SUSPENDED";
}

// Club event management
export interface ClubEventLinkData {
  displayOrder: number;
  eventId: string;
  isFeatured: boolean;
}

// Club activity and engagement
export interface ClubActivityData {
  actorId: string;
  actorName: string;
  clubId: string;
  details?: Record<string, any>;
  timestamp: Date;
  type:
    | "MEMBER_JOINED"
    | "EVENT_CREATED"
    | "EVENT_COMPLETED"
    | "DISCUSSION_STARTED";
}

// Club search and discovery
export interface ClubSearchResult {
  clubs: ExtendedClub[];
  hasMore: boolean;
  nextCursor?: string;
  totalCount: number;
}
