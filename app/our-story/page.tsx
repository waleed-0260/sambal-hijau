import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StampBadge } from "@/components/stamp-badge";
import { Clock3, Wallet, Users, Flame } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export const metadata = {
  title: "Our Story | Sambal Hijau Restaurant",
  description: "The story behind Sambal Hijau's signature green chili sambal.",
};

const amenities = [
  { icon: Wallet, label: "Affordable pricing", detail: "RM 1–20 per person" },
  { icon: Users, label: "Local favourite", detail: "4.1★ · 6,293 reviews" },
  { icon: Flame, label: "Signature sambal", detail: "Made fresh, daily" },
  { icon: Clock3, label: "High turnover", detail: "Fast-moving, always busy" },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1600&q=80&auto=format"
          alt="Sambal hijau plated dish"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charred/70" />
        <div className="relative z-10 mx-auto max-w-2xl px-4 text-center text-background sm:px-6">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-3 text-background/90">
            The legacy behind Kuala Lumpur&apos;s favourite green chili sambal.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-foreground/90 sm:px-6">
          <p>
            Every great sambal starts with a recipe worth protecting, and ours
            began right here in Kampung Sungai Penchala. Our sambal hijau —
            a bright, herbaceous green chili sambal — was built over years of
            balancing heat, freshness, and just the right amount of funk. It
            became the dish people asked for by name, and eventually, the
            name of the restaurant itself.
          </p>
          <p>
            We&apos;ve never chased fine dining. Sambal Hijau is kampung-style
            cooking through and through: honest ingredients, generous
            portions, and prices that mean a full meal doesn&apos;t have to
            break the bank. It&apos;s the kind of place you eat at often, not
            just on special occasions.
          </p>
          <p>
            That philosophy is exactly why we&apos;ve become a local
            favourite — rated {restaurant.rating}★ across{" "}
            {restaurant.reviewCount} reviews, and busy enough most evenings
            that regulars know to plan ahead.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="border-none bg-chili text-chili-foreground">
            <CardContent className="flex flex-col items-center gap-4 text-center">
              <StampBadge className="bg-turmeric text-turmeric-foreground">
                Why People Queue
              </StampBadge>
              <p className="max-w-xl">{restaurant.peakTimesNote}</p>
              <Button
                render={<Link href="/reserve" />}
                nativeButton={false}
                variant="outline"
                className="border-background bg-transparent text-background hover:bg-background/10 hover:text-background"
              >
                Reserve to Skip the Wait
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <p className="font-medium">{label}</p>
                <p className="text-sm text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-primary-foreground">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">
          Come Taste the Legacy
        </h2>
        <Button
          render={<Link href="/reserve" />}
          nativeButton={false}
          size="lg"
          className="mt-6 bg-chili text-chili-foreground hover:bg-chili/90"
        >
          Reserve a Table
        </Button>
      </section>
    </>
  );
}
