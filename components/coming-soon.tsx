import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ComingSoon({
  icon: Icon,
  heading,
  supportingLine,
  backHref,
  backLabel,
  backgroundImage,
}: {
  icon: LucideIcon;
  heading: string;
  supportingLine: string;
  backHref: string;
  backLabel: string;
  backgroundImage: string;
}) {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <Image
        src={backgroundImage}
        alt=""
        fill
        className="object-cover opacity-10"
        priority
      />
      <div className="relative z-10 flex flex-col items-center gap-4 px-4 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-turmeric text-turmeric-foreground">
          <Icon className="size-8" />
        </span>
        <h1 className="font-heading text-3xl font-extrabold text-foreground">
          {heading}
        </h1>
        <p className="max-w-md text-muted-foreground">{supportingLine}</p>
        <Button
          render={<Link href={backHref} />}
          nativeButton={false}
          className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {backLabel}
        </Button>
      </div>
    </div>
  );
}
