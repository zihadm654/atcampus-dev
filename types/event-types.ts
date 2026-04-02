import type { ReactNode } from "react";
import type {
  AttendanceStatus,
  EventStatus,
  EventType,
} from "@/generated/prisma/enums";

// Enhanced event data types for comprehensive event management

export interface ExtendedEvent {
  // Counts and stats
  _count: {
    likesUsers: number;
    attendees: number;
    likes: number;
    clubEvents: number;
  };
  agenda?: string | null;
  attendanceStatus?: AttendanceStatus;
  attendeeCount?: number;
  attendees: any;
  availableSpots?: number;
  bannerImage?: string | null;
  capacity: ReactNode;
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
  currency: string;
  description: string;
  endDate: Date;
  faculty?: {
    id: string;
    name: string;
  } | null;
  facultyId?: string | null;
  id: string;
  isActive: boolean;
  isAttending?: boolean;
  isFree: boolean;

  // User-specific data
  isLiked?: boolean;
  isOnline: boolean;
  isPublic: any;
  isRegistrationRequired: boolean;
  likesUsers: boolean;
  location: string;
  maxAttendees: number;
  meetingUrl?: string | null;
  name: string;
  organization: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
  };
  organizationId: string;
  price?: number | null;
  registrationDeadline?: Date | null;
  requirements?: string | null;
  speakers: string[];
  startDate: Date;
  status: EventStatus;
  tags: string[];
  type: EventType;
  updatedAt: Date;
  venue?: string;
  websiteUrl?: string | null;
}

export interface EventAttendee {
  attendedAt?: Date | null;
  createdAt: Date;
  event: {
    id: string;
    name: string;
    startDate: Date;
    endDate: Date;
  };
  eventId: string;
  id: string;
  registeredAt: Date;
  registrationNote?: string | null;
  status: AttendanceStatus;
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

export interface EventLike {
  createdAt: Date;
  event: {
    id: string;
    name: string;
  };
  eventId: string;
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

export interface EventWithDetails extends ExtendedEvent {
  attendees: EventAttendee[];
  clubEvents: Array<{
    club: {
      id: string;
      name: string;
      type: string;
    };
    isFeatured: boolean;
    displayOrder: number;
  }>;
  likes: EventLike[];
}

export interface EventFilterOptions {
  facultyId?: string;
  isFree?: boolean;
  isOnline?: boolean;
  limit?: number;
  organizationId?: string;
  page?: number;
  search?: string;
  startDateFrom?: Date;
  startDateTo?: Date;
  status?: EventStatus;
  tags?: string[];
  type?: EventType;
}

export interface EventStats {
  averageAttendance: number;
  monthlyStats: Array<{
    month: string;
    events: number;
    attendees: number;
  }>;
  pastEvents: number;
  popularTypes: Array<{
    type: EventType;
    count: number;
  }>;
  totalAttendees: number;
  totalEvents: number;
  upcomingEvents: number;
}

export interface EventParticipationData {
  attendedAt?: Date;
  eventId: string;
  registeredAt: Date;
  registrationNote?: string;
  status: AttendanceStatus;
  userId: string;
}

export interface EventCreationData {
  agenda?: string | null;
  bannerImage?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  coverPhoto?: string | null;
  currency: string;
  description: string;
  endDate: Date;
  facultyId?: string | null;
  isFree: boolean;
  isOnline: boolean;
  isRegistrationRequired: boolean;
  location: string;
  maxAttendees: number;
  meetingUrl?: string | null;
  name: string;
  organizationId: string;
  price?: number | null;
  registrationDeadline?: Date | null;
  requirements?: string | null;
  speakers: string[];
  startDate: Date;
  tags: string[];
  type: EventType;
  venue?: string;
  websiteUrl?: string | null;
}

export interface EventUpdateData extends Partial<EventCreationData> {
  isActive?: boolean;
  status?: EventStatus;
}

// Event notification types
export interface EventNotificationData {
  eventDate: Date;
  eventId: string;
  eventName: string;
  message?: string;
  recipientIds: string[];
  type:
    | "EVENT_CREATED"
    | "EVENT_UPDATED"
    | "EVENT_CANCELLED"
    | "EVENT_REMINDER"
    | "REGISTRATION_OPEN"
    | "REGISTRATION_CLOSING";
}

// Event permissions and access control
export interface EventPermissions {
  canCancelRegistration: boolean;
  canCreate: boolean;
  canDelete: boolean;
  canEdit: boolean;
  canLike: boolean;
  canManageAttendees: boolean;
  canRegister: boolean;
  canView: boolean;
}

// Event form data types for UI components
export interface EventFormData {
  agenda: string;
  bannerImage?: File;
  contactEmail: string;
  contactPhone: string;
  coverPhoto?: File;
  currency: string;
  description: string;
  endDate: string; // ISO string for form handling
  facultyId: string;
  isFree: boolean;
  isOnline: boolean;
  isRegistrationRequired: boolean;
  location: string;
  maxAttendees: number;
  meetingUrl: string;
  name: string;
  organizationId: string;
  price: number;
  registrationDeadline: string; // ISO string for form handling
  requirements: string;
  speakers: string[];
  startDate: string; // ISO string for form handling
  tags: string[];
  type: EventType;
  venue: string;
  websiteUrl: string;
}

// Event calendar data for calendar views
export interface EventCalendarData {
  attendeeCount: number;
  coverPhoto?: string;
  end: Date;
  id: string;
  isLiked: boolean;
  isOnline: boolean;
  isRegistrationRequired: boolean;
  location: string;
  maxAttendees: number;
  start: Date;
  status: EventStatus;
  title: string;
  type: EventType;
}

// Event search result type
export interface EventSearchResult {
  events: ExtendedEvent[];
  hasMore: boolean;
  nextCursor?: string;
  totalCount: number;
}

// Event RSVP and attendance tracking
export interface EventRSVPData {
  dietaryRestrictions?: string;
  eventId: string;
  guestCount: number;
  registrationNote?: string;
  specialRequirements?: string;
  status: "ATTENDING" | "NOT_ATTENDING" | "MAYBE";
  userId: string;
}
