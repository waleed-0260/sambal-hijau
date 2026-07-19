import { MenuTabs } from "@/components/menu-tabs";

export const metadata = {
  title: "Menu | Sambal Hijau Restaurant",
  description:
    "Kampung cooking, built around our signature green sambal. Browse and order online.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
          The Menu
        </h1>
        <p className="mt-3 text-muted-foreground">
          Kampung cooking, built around our signature green sambal.
        </p>
      </div>
      <div className="mt-10">
        <MenuTabs />
      </div>
    </div>
  );
}
