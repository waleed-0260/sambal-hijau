import { Camera } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

export const metadata = {
  title: "Gallery | Sambal Hijau Restaurant",
  description: "Photo gallery coming soon.",
};

export default function GalleryPage() {
  return (
    <ComingSoon
      icon={Camera}
      heading="Gallery coming soon"
      supportingLine="We're putting together photos of our food and the eatery — check back soon."
      backHref="/"
      backLabel="Back to Home"
      backgroundImage="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80&auto=format"
    />
  );
}
