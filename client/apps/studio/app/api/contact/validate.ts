import { ENQUIRY_TYPES } from "@/constants/site";

// Shared by the form (to switch Submit on) and the API route (to reject bad requests).
export const CONTACT_LIMITS = { fullName: 100, email: 200, companyName: 150, message: 4000 };

const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export interface ContactValues {
  fullName: string;
  email: string;
  companyName: string;
  enquiryType: string;
  agreedToPolicy: boolean;
}

/** Every field except the message is required. Returns one message per invalid field. */
export function validateContact(values: ContactValues) {
  const errors: Partial<Record<keyof ContactValues, string>> = {};
  if (values.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.companyName.trim().length < 2) errors.companyName = "Please enter your company name.";
  if (!ENQUIRY_TYPES.some((type) => type.value === values.enquiryType)) {
    errors.enquiryType = "Please choose a type of enquiry.";
  }
  if (!values.agreedToPolicy) errors.agreedToPolicy = "Please accept the Privacy Policy.";
  return errors;
}
