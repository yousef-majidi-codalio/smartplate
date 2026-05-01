import RecipeCard from "../components/RecipeCard";
import { Button, Card, CardBody, Checkbox, Select } from "@heroui/react";
import React from "react";

export default function Recipesbrowse() {
  const items = Array.from({ length: 6 }).map((_, i) => ({ id: i, title: `Recipe ${i + 1}`, description: 'Tasty', image: '' }));

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="container">
          <Card className="card">
            <CardBody>
              <div className="flex flex-col gap-3">
                <label className="text-[var(--color-text)] font-semibold">Cuisine</label>
                <Select selectedKeys={[]} onSelectionChange={() => {}} classNames={{ trigger: "w-48" }}>
                  {/* options would go here */}
                </Select>
                <div className="flex gap-3">
                  <Checkbox className="text-[var(--color-text)]">Vegetarian</Checkbox>
                  <Checkbox className="text-[var(--color-text)]">Gluten-free</Checkbox>
                </div>
                <div className="flex justify-end">
                  <Button className="btn-ghost">Apply</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </section>

        <section className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
