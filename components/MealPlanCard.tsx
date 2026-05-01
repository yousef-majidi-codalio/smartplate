import React from "react";
import { Card, CardBody, Button } from "@heroui/react";
import { PencilSquareIcon } from "@heroicons/react/24/outline";

export default function MealPlanCard({ plan, onEdit = () => {} }) {
  return (
    <Card className="card transition-smooth">
      <CardBody>
        <div className="flex flex-col gap-2">
          <h4 className="text-[var(--color-text)] font-semibold">{plan.title}</h4>
          <p className="text-[var(--color-text)] text-sm">{plan.summary}</p>

          <div className="flex items-center justify-end">
            <Button className="btn-ghost text-[var(--color-text)]" onClick={() => onEdit(plan)}>
              <PencilSquareIcon className="w-4 h-4 text-[var(--color-text)] mr-2" />Edit
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
