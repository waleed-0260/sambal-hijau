"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart, cartTotals } from "@/context/cart-context";

export function CartSheet() {
  const isOpen = useCart((state) => state.isOpen);
  const close = useCart((state) => state.close);
  const toggle = useCart((state) => state.toggle);
  const lines = useCart((state) => state.lines);
  const setQuantity = useCart((state) => state.setQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const { subtotal, serviceCharge, total } = cartTotals(lines);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? toggle() : close())}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Order</SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" />
            <p className="font-medium">Your order is empty</p>
            <Button render={<Link href="/menu" />} nativeButton={false} onClick={close}>
              Browse Menu
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-4">
              {lines.map((line) => (
                <div key={line.id} className="flex gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                    <Image src={line.image} alt={line.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium">{line.name}</p>
                      <button
                        aria-label={`Remove ${line.name}`}
                        onClick={() => removeItem(line.id)}
                        className="text-muted-foreground hover:text-chili"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      RM {line.price.toFixed(2)}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon-xs"
                        aria-label={`Decrease ${line.name} quantity`}
                        onClick={() => setQuantity(line.id, line.quantity - 1)}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-4 text-center text-xs">{line.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon-xs"
                        aria-label={`Increase ${line.name} quantity`}
                        onClick={() => setQuantity(line.id, line.quantity + 1)}
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <SheetFooter className="border-t border-border">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>RM {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service charge (5%)</span>
                  <span>RM {serviceCharge.toFixed(2)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-heading text-base font-bold">
                  <span>Total</span>
                  <span>RM {total.toFixed(2)}</span>
                </div>
              </div>
              <Button
                render={<Link href="/checkout" />}
                nativeButton={false}
                className="w-full bg-chili text-chili-foreground hover:bg-chili/90"
                onClick={close}
              >
                Proceed to Checkout
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
