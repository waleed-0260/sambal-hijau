"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import {
  reservationSchema,
  type ReservationValues,
  mealTimeSlots,
  busySlots,
} from "@/lib/validations";

const mealTimes = ["Breakfast", "Lunch", "Afternoon Tea", "Dinner"] as const;
const occasions = ["Casual", "Family Gathering", "Birthday", "Other"];

export function ReservationForm() {
  const [submitted, setSubmitted] = useState<ReservationValues | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      mealTime: "Dinner",
    },
  });

  const mealTime = watch("mealTime");

  function onSubmit(values: ReservationValues) {
    // TODO: connect to backend
    setSubmitted(values);
  }

  if (submitted) {
    return (
      <Card className="border-none bg-primary text-primary-foreground">
        <CardContent className="flex flex-col items-center gap-3 text-center">
          <CheckCircle2 className="size-10" />
          <h2 className="font-heading text-xl font-bold">
            Reservation request received
          </h2>
          <p className="text-primary-foreground/90">
            Our team will confirm shortly.
          </p>
          <div className="mt-4 w-full max-w-sm rounded-lg bg-primary-foreground/10 p-4 text-left text-sm">
            <p><strong>Name:</strong> {submitted.fullName}</p>
            <p><strong>Phone:</strong> {submitted.phone}</p>
            <p><strong>Email:</strong> {submitted.email}</p>
            <p><strong>Date:</strong> {format(submitted.date, "PPP")}</p>
            <p><strong>Meal:</strong> {submitted.mealTime} · {submitted.timeSlot}</p>
            <p><strong>Party size:</strong> {submitted.partySize}</p>
            {submitted.occasion && <p><strong>Occasion:</strong> {submitted.occasion}</p>}
            {submitted.specialRequests && (
              <p><strong>Notes:</strong> {submitted.specialRequests}</p>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" {...register("fullName")} />
          {errors.fullName && (
            <p className="text-sm text-chili">{errors.fullName.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" type="tel" {...register("phone")} />
          {errors.phone && (
            <p className="text-sm text-chili">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email && <p className="text-sm text-chili">{errors.email.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Date</Label>
          <Controller
            control={control}
            name="date"
            render={({ field }) => (
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full justify-start font-normal"
                    />
                  }
                >
                  <CalendarIcon className="size-4" />
                  {field.value ? format(field.value, "PPP") : "Pick a date"}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={{ before: new Date() }}
                  />
                </PopoverContent>
              </Popover>
            )}
          />
          {errors.date && <p className="text-sm text-chili">{errors.date.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Party size</Label>
          <Controller
            control={control}
            name="partySize"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select party size" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 9 }, (_, i) => String(i + 1)).map((n) => (
                    <SelectItem key={n} value={n}>
                      {n} {n === "1" ? "guest" : "guests"}
                    </SelectItem>
                  ))}
                  <SelectItem value="10+">10+ — we&apos;ll contact you</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.partySize && (
            <p className="text-sm text-chili">{errors.partySize.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Meal time</Label>
        <Controller
          control={control}
          name="mealTime"
          render={({ field }) => (
            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {mealTimes.map((time) => (
                <Label
                  key={time}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5"
                >
                  <RadioGroupItem value={time} />
                  <span className="text-sm">{time}</span>
                </Label>
              ))}
            </RadioGroup>
          )}
        />
        {errors.mealTime && (
          <p className="text-sm text-chili">{errors.mealTime.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Preferred time slot</Label>
        <Controller
          control={control}
          name="timeSlot"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a time" />
              </SelectTrigger>
              <SelectContent>
                {(mealTimeSlots[mealTime] ?? []).map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                    {busySlots.includes(slot) ? " — Usually busy, book ahead" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.timeSlot && (
          <p className="text-sm text-chili">{errors.timeSlot.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Occasion (optional)</Label>
        <Controller
          control={control}
          name="occasion"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an occasion" />
              </SelectTrigger>
              <SelectContent>
                {occasions.map((occasion) => (
                  <SelectItem key={occasion} value={occasion}>
                    {occasion}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="specialRequests">Special requests (optional)</Label>
        <Textarea
          id="specialRequests"
          placeholder="Spice-level notes, dietary requirements, etc."
          {...register("specialRequests")}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full bg-chili text-chili-foreground hover:bg-chili/90"
      >
        Request Reservation
      </Button>
    </form>
  );
}
