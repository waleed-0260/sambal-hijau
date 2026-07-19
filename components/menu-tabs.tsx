"use client";

import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DishCard } from "@/components/dish-card";
import { menuCategories, getItemsByCategory } from "@/data/menu";
import { useCart, cartTotals } from "@/context/cart-context";

export function MenuTabs() {
  const lines = useCart((state) => state.lines);
  const { itemCount, total } = cartTotals(lines);

  return (
    <>
      <Tabs defaultValue={menuCategories[0]}>
        <TabsList className="mb-8 flex h-auto flex-wrap justify-center gap-2 bg-transparent p-0">
          {menuCategories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              className="rounded-full border border-border px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        {menuCategories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {getItemsByCategory(category).map((item) => (
                <DishCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {itemCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-primary p-4 text-primary-foreground shadow-lg md:hidden">
          <Link
            href="/checkout"
            className="mx-auto flex max-w-md items-center justify-between font-medium"
          >
            <span>View Order ({itemCount} items · RM {total.toFixed(2)})</span>
            <span>→</span>
          </Link>
        </div>
      )}
    </>
  );
}
