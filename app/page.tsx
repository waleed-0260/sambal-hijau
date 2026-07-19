import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DishCard } from "@/components/dish-card";
import { StampBadge } from "@/components/stamp-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { getFeaturedItems } from "@/data/menu";
import { restaurant, reviews } from "@/data/restaurant";

export default function Home() {
  const featured = getFeaturedItems();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format"
          alt="Busy Malay eatery scene"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charred via-charred/70 to-charred/30" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-background sm:px-6">
          <StampBadge className="bg-turmeric text-turmeric-foreground">
            The Original Green Sambal
          </StampBadge>
          <h1 className="mt-5 font-heading text-4xl font-extrabold sm:text-6xl">
            Sambal Hijau Restaurant
          </h1>
          <p className="mt-4 text-lg text-background/90">
            Kampung-Style Malay Favourites, Kuala Lumpur&apos;s Local Legend —
            Sungai Penchala
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              render={<Link href="/menu" />}
              nativeButton={false}
              size="lg"
              className="bg-chili text-chili-foreground hover:bg-chili/90"
            >
              Order Online
            </Button>
            <Button
              render={<Link href="/reserve" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="border-2 border-background bg-transparent text-background hover:bg-background/10 hover:text-background"
            >
              Reserve a Table
            </Button>
          </div>
        </div>
      </section>

      {/* Concept strip */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            Fresh, Fiery, and Kampung at Heart
          </h2>
          <p className="mt-4 text-muted-foreground">
            Sambal Hijau is a beloved local eatery built around one thing:
            our signature green chili sambal, made fresh and served
            generously with every plate. It&apos;s no-frills, roadside-eatery
            cooking at prices that keep the whole kampung coming back — which
            is exactly why the queues stretch out the door at peak hours.
          </p>
        </div>
      </section>

      {/* Menu teaser */}
      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Fan Favourites
              </h2>
              <p className="mt-2 text-muted-foreground">
                A few of the dishes people order again and again.
              </p>
            </div>
            <Link
              href="/menu"
              className="hidden shrink-0 font-medium text-primary hover:underline sm:inline"
            >
              View Full Menu →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/menu" className="font-medium text-primary hover:underline">
              View Full Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story teaser */}
      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&q=80&auto=format"
              alt="Casual roadside dining ambiance"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <StampBadge>Our Story</StampBadge>
            <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">
              A Local Legend, Built on Sambal
            </h2>
            <p className="mt-4 text-muted-foreground">
              What started as a humble roadside stall in Kampung Sungai
              Penchala has grown into one of Kuala Lumpur&apos;s
              best-loved eateries — famous for a green chili sambal recipe
              that keeps thousands of regulars coming back, plate after
              plate.
            </p>
            <Button
              render={<Link href="/our-story" />}
              nativeButton={false}
              className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Read Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Reservation CTA banner */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Skip the Wait — Reserve Your Table
          </h2>
          <p className="mt-3 text-primary-foreground/90">
            {restaurant.peakTimesNote} Book ahead and walk straight to your
            seat.
          </p>
          <Button
            render={<Link href="/reserve" />}
            nativeButton={false}
            size="lg"
            className="mt-6 bg-chili text-chili-foreground hover:bg-chili/90"
          >
            Reserve Now
          </Button>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              What Regulars Say
            </h2>
            <p className="mt-2 text-muted-foreground">
              {restaurant.rating}★ · {restaurant.reviewCount} reviews
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.author} className="p-2">
                <CardContent className="flex flex-col gap-3">
                  <Quote className="size-6 text-turmeric" />
                  <p className="text-sm text-foreground/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="text-sm font-medium text-muted-foreground">
                    — {review.author}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
