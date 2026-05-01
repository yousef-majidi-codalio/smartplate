import React from "react";
import { Card, CardBody, Image, Button } from "@heroui/react";
import { HeartIcon } from "@heroicons/react/24/outline";

export default function RecipeCard({ recipe, onOpen = () => {}, onFavorite = () => {} }) {
  return (
    <Card className="card transition-smooth hover:shadow-md hover:scale-[1.01]">
      <CardBody className="p-3">
        <div className="flex flex-col gap-3">
          <Image src={recipe.image} alt={recipe.title} className="w-full h-40 object-cover rounded-md" removeWrapper />
          <div>
            <h3 className="text-[var(--color-text)] font-semibold">{recipe.title}</h3>
            <p className="text-[var(--color-text)] text-sm mt-1">{recipe.description}</p>
          </div>

          <div className="flex items-center justify-between">
            <Button className="btn-ghost text-[var(--color-text)]" onClick={() => onOpen(recipe)}>
              View
            </Button>

            <Button className="btn-ghost text-[var(--color-text)]" onClick={() => onFavorite(recipe)} aria-label="Favorite">
              <HeartIcon className="w-5 h-5 text-[var(--color-text)]" />
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
