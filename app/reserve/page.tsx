import { MapPin, Phone, Clock3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ReservationForm } from "@/components/reservation-form";
import { restaurant } from "@/data/restaurant";

export const metadata = {
  title: "Reserve a Table | Sambal Hijau Restaurant",
  description: "Skip the wait — reserve your table at Sambal Hijau Restaurant.",
};

export default function ReservePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
          Reserve a Table
        </h1>
        <p className="mt-3 text-muted-foreground">
          Skip the famous wait — book ahead and we&apos;ll have your table ready.
        </p>
      </div>

      <div className="mt-10">
        <ReservationForm />
      </div>

      <Card className="mt-10">
        <CardContent className="space-y-3 text-sm">
          <p className="flex items-center gap-2">
            <Clock3 className="size-4 shrink-0 text-primary" />
            {restaurant.hours}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-primary" />
            <a href={`tel:${restaurant.phone}`} className="hover:underline">
              {restaurant.phone}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-primary" />
            {restaurant.address}
          </p>
          <p className="text-muted-foreground">{restaurant.peakTimesNote}</p>
        </CardContent>
      </Card>
    </div>
  );
}
