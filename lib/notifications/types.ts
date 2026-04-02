import type { ReactElement } from "react";

/**
 * Enum of all available email templates
 * These are generic templates suitable for any application
 */
export enum EmailTemplateId {
  // User onboarding
  WORKSPACE_WELCOME = "workspace-welcome",
  EMAIL_VERIFICATION = "email-verification",

  // Workspace management
  WORKSPACE_INVITATION = "workspace-invitation",

  // Authentication
  PASSWORD_RESET = "password-reset",
  MAGIC_LINK = "magic-link",
}

/**
 * Data required for each email template
 */
export type EmailTemplateData = {
  [EmailTemplateId.WORKSPACE_WELCOME]: {
    firstName: string;
    dashboardUrl: string;
  };

  [EmailTemplateId.WORKSPACE_INVITATION]: {
    inviterName: string;
    workspaceName: string;
    inviteeEmail: string;
    acceptUrl: string;
    declineUrl?: string;
  };

  [EmailTemplateId.EMAIL_VERIFICATION]: {
    firstName: string;
    verificationUrl: string;
  };

  [EmailTemplateId.PASSWORD_RESET]: {
    firstName: string;
    resetUrl: string;
    expiresInMinutes: number;
  };

  [EmailTemplateId.MAGIC_LINK]: {
    firstName: string;
    magicLinkUrl: string;
    expiresInMinutes: number;
  };
};

/**
 * Result returned by email template render functions
 */
export interface EmailTemplateRenderResult {
  component: ReactElement;
  previewText: string;
  subject: string;
}

/**
 * Standard email template interface
 */
export interface EmailTemplate<T extends EmailTemplateId> {
  render: (data: EmailTemplateData[T]) => EmailTemplateRenderResult;
}

/**
 * Email send options
 */
export interface SendEmailOptions {
  bcc?: string | string[];
  cc?: string | string[];
  from?: string;
  replyTo?: string;
  tags?: Array<{ name: string; value: string }>;
  to: string | string[];
}

/**
 * Email send result
 */
export interface SendEmailResult {
  error?: string;
  id: string;
  success: boolean;
}
