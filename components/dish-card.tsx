"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { Minus, Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/cart-context";
import type { MenuItem } from "@/data/menu";

export function DishCard({ item }: { item: MenuItem }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((state) => state.addItem);

  function handleAdd() {
    addItem(item, quantity);
    toast.success("Added to your order", { description: item.name });
    setQuantity(1);
  }

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {item.badge && (
          <Badge className="absolute top-2 left-2 bg-chili text-chili-foreground">
            {item.badge}
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <span className="font-heading text-lg font-bold text-primary">
          RM {item.price.toFixed(2)}
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Minus className="size-3" />
          </Button>
          <span className="w-4 text-center text-sm" aria-live="polite">
            {quantity}
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <Plus className="size-3" />
          </Button>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleAdd} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          Add to Order
        </Button>
      </CardFooter>
    </Card>
  );
}
