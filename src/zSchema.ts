import { z } from "zod";
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

export const listingSchema = z
  .object({
    company: z
      .string()
      .trim()
      .min(4, "At least four characters.")
      .max(50, "No real company is more than 50 characters"),
    jobTitle: z
      .string()
      .trim()
      .min(4, "At least four characters.")
      .max(60, "Even scientist job titles don't have 60 characters"),
    city: z
      .string()
      .trim()
      .min(1, "City is Required")
      .regex(/^[a-zA-Z\s'-]+$/, "City name contains invalid characters"),
    dateApplied: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD")
      .refine((date) => date <= today, "Time travelling is not allowed"), //fancy shmancy arrow function
    status: z
      .enum(["Applied", "Interview", "Offer", "Rejected"]),
    interviewDate: z.string().or(z.literal("")),
    salaryMin: z
      .string()
      .regex(/^\d*$/, "Whole numbers, no special characters")
      .or(z.literal("")),
    salaryMax: z
      .string()
      .regex(/^\d*$/, "Whole numbers, no special characters")
      .or(z.literal("")),
    offerAmount: z
      .string()
      .regex(/^\d*$/, "Whole numbers, no special characters")
      .or(z.literal("")),
    contactEmail: z
      .email("Enter their contact email (optional)")
      .or(z.literal("")),
    notes: z
      .string()
      .max(500, "No more than 500 characters.")
      .or(z.literal("")),
  })
  .refine(
    (data) =>
      data.salaryMin === "" ||
      data.salaryMax === "" ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message: "Maximum salary must be at least the minimum salary.",
      path: ["salaryMax"],
    },
  )
  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Enter the interview date",
    path: ["interviewDate"],
  });
export type ListingValues = z.infer<typeof listingSchema>;
