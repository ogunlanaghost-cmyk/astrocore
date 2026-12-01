import {
  BUDGET_RANGE_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  SERVICE_NEEDED_OPTIONS,
} from '../data/astrocore';

export interface ContactFormValues {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  serviceNeeded: string;
  websiteUrl: string;
  projectDetails: string;
  budgetRange: string;
  preferredContactMethod: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

export function createInitialContactValues(
  preselectedService?: string
): ContactFormValues {
  const validService =
    preselectedService &&
    (SERVICE_NEEDED_OPTIONS as readonly string[]).includes(preselectedService)
      ? preselectedService
      : '';

  return {
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    serviceNeeded: validService,
    websiteUrl: '',
    projectDetails: '',
    budgetRange: '',
    preferredContactMethod: 'Email',
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

export function validateContactForm(values: ContactFormValues): ValidationResult {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.serviceNeeded.trim()) {
    errors.serviceNeeded = 'Please select the service you need.';
  }

  if (!isValidOptionalUrl(values.websiteUrl)) {
    errors.websiteUrl = 'Please enter a valid website URL (e.g. yourbusiness.com).';
  }

  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 10) {
    errors.projectDetails =
      'Please share a brief overview of your goals or project (at least 10 characters).';
  }

  if (
    values.budgetRange &&
    !(BUDGET_RANGE_OPTIONS as readonly string[]).includes(values.budgetRange)
  ) {
    errors.budgetRange = 'Please select a valid budget range.';
  }

  if (
    !values.preferredContactMethod ||
    !(CONTACT_METHOD_OPTIONS as readonly string[]).includes(
      values.preferredContactMethod
    )
  ) {
    errors.preferredContactMethod = 'Please choose a preferred contact method.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeInquiryPayload(values: ContactFormValues): ContactFormValues {
  const trimmedUrl = values.websiteUrl.trim();
  const normalizedUrl =
    trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)
      ? `https://${trimmedUrl}`
      : trimmedUrl;

  return {
    fullName: values.fullName.trim(),
    businessName: values.businessName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    serviceNeeded: values.serviceNeeded.trim(),
    websiteUrl: normalizedUrl,
    projectDetails: values.projectDetails.trim(),
    budgetRange: values.budgetRange.trim() || 'Not specified',
    preferredContactMethod: values.preferredContactMethod.trim(),
  };
}
