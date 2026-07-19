import { PartyPopper } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";
import { restaurant } from "@/data/restaurant";

export const metadata = {
  title: "Events | Sambal Hijau Restaurant",
  description: "Events and catering page coming soon.",
};

export default function EventsPage() {
  return (
    <ComingSoon
      icon={PartyPopper}
      heading="Events page coming soon"
      supportingLine={`In the meantime, group and catering enquiries can be made by phone at ${restaurant.phone}.`}
      backHref="/our-story"
      backLabel="Back to Our Story"
      backgroundImage="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80&auto=format"
    />
  );
}
