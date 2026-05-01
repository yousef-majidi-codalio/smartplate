import ShoppingListItem from "../components/ShoppingListItem";
import { Button, Card, CardBody } from "@heroui/react";
import React from "react";

export default function Shoppinglist() {
  const items = [
    { id: 1, name: 'Milk', quantity: '1L', checked: false },
    { id: 2, name: 'Eggs', quantity: '12', checked: true }
  ];

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="container">
          <Card className="card">
            <CardBody className="flex items-center justify-between">
              <h3 className="text-[var(--color-text)] font-semibold">Shopping Lists</h3>
              <Button className="btn-ghost">Share list</Button>
            </CardBody>
          </Card>
        </section>

        <section className="container">
          <div className="flex flex-col gap-3">
            {items.map((it) => (
              <ShoppingListItem key={it.id} item={it} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
