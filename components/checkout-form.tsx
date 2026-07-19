"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { checkoutSchema, type CheckoutValues, mealTimeSlots } from "@/lib/validations";
import { useCart, cartTotals } from "@/context/cart-context";

const pickupTimeSlots = [
  "11:00am", "11:30am", "12:00pm", "12:30pm", "1:00pm",
  ...mealTimeSlots.Dinner,
];

export function CheckoutForm() {
  const lines = useCart((state) => state.lines);
  const clear = useCart((state) => state.clear);
  const { subtotal, serviceCharge, total } = cartTotals(lines);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fulfillment: "Pickup",
      paymentMethod: "Pay at counter",
    },
  });

  const fulfillment = watch("fulfillment");

  function onSubmit() {
    // TODO: connect to backend / payment gateway
    const number = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(number);
    clear();
  }

  if (orderNumber) {
    return (
      <Card className="border-none bg-primary text-primary-foreground">
        <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
          <CheckCircle2 className="size-10" />
          <h2 className="font-heading text-xl font-bold">Order placed!</h2>
          <p className="text-primary-foreground/90">
            Order number <strong>{orderNumber}</strong>. We&apos;ll contact you
            shortly to confirm.
          </p>
          <Button
            render={<Link href="/menu" />}
            nativeButton={false}
            variant="outline"
            className="mt-2 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
          >
            Back to Menu
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (lines.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="font-medium">Your order is empty</p>
          <Button render={<Link href="/menu" />} nativeButton={false}>
            Browse Menu
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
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

        <div className="space-y-1.5">
          <Label>Fulfillment</Label>
          <Controller
            control={control}
            name="fulfillment"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                className="grid grid-cols-2 gap-3"
              >
                {(["Pickup", "Delivery"] as const).map((option) => (
                  <Label
                    key={option}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5"
                  >
                    <RadioGroupItem value={option} />
                    <span className="text-sm">{option}</span>
                  </Label>
                ))}
              </RadioGroup>
            )}
          />
        </div>

        {fulfillment === "Delivery" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="street">Street address</Label>
              <Input id="street" {...register("street")} />
              {errors.street && (
                <p className="text-sm text-chili">{errors.street.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="unit">Unit (optional)</Label>
              <Input id="unit" {...register("unit")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city">City</Label>
              <Input id="city" {...register("city")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="postcode">Postcode</Label>
              <Input id="postcode" {...register("postcode")} />
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Preferred date</Label>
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
            <Label>Preferred time</Label>
            <Controller
              control={control}
              name="timeSlot"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {pickupTimeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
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
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="instructions">Special instructions (optional)</Label>
          <Textarea
            id="instructions"
            placeholder="e.g. extra spicy, no peanuts"
            {...register("instructions")}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Payment method</Label>
          <Controller
            control={control}
            name="paymentMethod"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                className="grid grid-cols-2 gap-3"
              >
                {(["Pay at counter", "Card on file"] as const).map((option) => (
                  <Label
                    key={option}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5"
                  >
                    <RadioGroupItem value={option} />
                    <span className="text-sm">{option}</span>
                  </Label>
                ))}
              </RadioGroup>
            )}
          />
          {/* TODO: integrate payment gateway */}
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full bg-chili text-chili-foreground hover:bg-chili/90"
        >
          Place Order
        </Button>
      </form>

      <Card className="h-fit lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {lines.map((line) => (
            <div key={line.id} className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                <Image src={line.image} alt={line.name} fill className="object-cover" />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-medium">{line.name}</p>
                <p className="text-muted-foreground">Qty {line.quantity}</p>
              </div>
              <p className="text-sm font-medium">
                RM {(line.price * line.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-1 bg-transparent">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>RM {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Service charge (5%)</span>
            <span>RM {serviceCharge.toFixed(2)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-heading text-base font-bold">
            <span>Total</span>
            <span>RM {total.toFixed(2)}</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
