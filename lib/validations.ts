import { z } from "zod";

export const reservationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.email("Please enter a valid email"),
  date: z.date({ error: "Please pick a date" }),
  mealTime: z.enum(["Breakfast", "Lunch", "Afternoon Tea", "Dinner"], {
    error: "Please choose a meal time",
  }),
  timeSlot: z.string().min(1, "Please choose a time slot"),
  partySize: z.string().min(1, "Please choose a party size"),
  occasion: z.string().optional(),
  specialRequests: z.string().optional(),
});

export type ReservationValues = z.infer<typeof reservationSchema>;

export const checkoutSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.email("Please enter a valid email"),
    fulfillment: z.enum(["Pickup", "Delivery"]),
    street: z.string().optional(),
    unit: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    date: z.date({ error: "Please pick a date" }),
    timeSlot: z.string().min(1, "Please choose a time slot"),
    instructions: z.string().optional(),
    paymentMethod: z.enum(["Pay at counter", "Card on file"]),
  })
  .refine(
    (data) =>
      data.fulfillment !== "Delivery" ||
      (data.street && data.street.length > 0 && data.city && data.postcode),
    {
      message: "Please fill in your delivery address",
      path: ["street"],
    }
  );

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const mealTimeSlots: Record<string, string[]> = {
  Breakfast: ["8:00am", "8:30am", "9:00am", "9:30am"],
  Lunch: ["12:00pm", "12:30pm", "1:00pm", "1:30pm", "2:00pm"],
  "Afternoon Tea": ["3:00pm", "3:30pm", "4:00pm", "4:30pm"],
  Dinner: [
    "6:00pm",
    "6:30pm",
    "7:00pm",
    "7:30pm",
    "8:00pm",
    "8:30pm",
    "9:00pm",
    "9:30pm",
    "10:00pm",
  ],
};

export const busySlots = ["6:00pm"];
