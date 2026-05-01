import { useParams } from "react-router-dom";
import { Button, Card, CardBody, Image } from "@heroui/react";
import React from "react";

export default function Recipedetail() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          return (
      <section className="container">
      <Card className="card">
      <CardBody className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
      <div>
      <h2 className="text-[var(--color-text)] font-semibold">Recipe title</h2>
      <p className="text-[var(--color-text)] text-sm mt-2">Short description of the recipe</p>
      <div className="mt-3 flex gap-2">
      <Button className="btn-primary">Add to Plan</Button>
      <Button className="btn-ghost">Favorite</Button>
      </div>
      </div>
      <div>
      <Image src="https://pixabay.com/get/gd9e1f03d07c0ce169acd59590c15eaea9900fed6f274d42acf90d7c74bb25fc0d6a8d53763580c82fe69f32e622f8f82_640.jpg" alt="Dish" className="w-full h-56 object-cover rounded-md" removeWrapper />
      </div>
      </CardBody>
      </Card>
      </section>
      );
  return (
      <section className="container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="card col-span-1 md:col-span-1">
      <CardBody>
      <h4 className="text-[var(--color-text)] font-semibold">Ingredients</h4>
      <ul className="mt-3 text-[var(--color-text)] text-sm list-disc pl-5">
      <li>1 cup ingredient A</li>
      <li>2 tbsp ingredient B</li>
      </ul>
      </CardBody>
      </Card>

      <Card className="card col-span-2 md:col-span-2">
      <CardBody>
      <h4 className="text-[var(--color-text)] font-semibold">Instructions</h4>
      <ol className="mt-3 text-[var(--color-text)] text-sm list-decimal pl-5 space-y-2">
      <li>Step one instructions</li>
      <li>Step two instructions</li>
      </ol>
      </CardBody>
      </Card>
      </div>
      </section>
      );
      </div>
    </div>
  );
}
