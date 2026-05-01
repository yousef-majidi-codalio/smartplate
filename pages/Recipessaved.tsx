import RecipeCard from "../components/RecipeCard";
import React from "react";

export default function Recipessaved() {
  const items = [
    { id: 1, title: 'Saved 1', description: 'Yummy', image: '' },
    { id: 2, title: 'Saved 2', description: 'Delicious', image: '' }
  ];

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="container">
          <h3 className="text-[var(--color-text)] font-semibold">Saved Recipes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {items.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
