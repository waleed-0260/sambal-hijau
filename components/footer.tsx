import Link from "next/link";
import { Camera, Share2, Music2, MapPin, Phone, Clock } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-border bg-charred text-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-heading text-lg font-extrabold tracking-widest">SAMBAL HIJAU</p>
          <p className="mt-3 max-w-xs text-sm text-background/80">{restaurant.concept}</p>
          <div className="mt-4 flex gap-3">
            <a
              href={restaurant.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full bg-background/10 p-2 hover:bg-background/20"
            >
              <Camera className="size-4" />
            </a>
            <a
              href={restaurant.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="rounded-full bg-background/10 p-2 hover:bg-background/20"
            >
              <Music2 className="size-4" />
            </a>
            <a
              href={restaurant.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-full bg-background/10 p-2 hover:bg-background/20"
            >
              <Share2 className="size-4" />
            </a>
          </div>
        </div>

        <div className="text-sm text-background/80">
          <p className="font-heading text-sm font-bold text-background">Visit Us</p>
          <p className="mt-3 flex gap-2">
            <MapPin className="size-4 shrink-0" />
            <span>{restaurant.address}</span>
          </p>
          <p className="mt-2 flex gap-2">
            <Phone className="size-4 shrink-0" />
            <a href={`tel:${restaurant.phone}`} className="hover:text-background">
              {restaurant.phone}
            </a>
          </p>
          <p className="mt-2 flex gap-2">
            <Clock className="size-4 shrink-0" />
            <span>{restaurant.hours}</span>
          </p>
        </div>

        <div className="text-sm text-background/80">
          <p className="font-heading text-sm font-bold text-background">Explore</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/menu" className="hover:text-background">Menu</Link></li>
            <li><Link href="/our-story" className="hover:text-background">Our Story</Link></li>
            <li><Link href="/reserve" className="hover:text-background">Reserve a Table</Link></li>
            <li><Link href="/gallery" className="hover:text-background">Gallery</Link></li>
            <li><Link href="/events" className="hover:text-background">Events</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs text-background/60">
        © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
      </div>
    </footer>
  );
}
