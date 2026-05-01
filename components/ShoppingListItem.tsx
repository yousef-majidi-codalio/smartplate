import React from "react";
import { Card, CardBody, Checkbox, Button } from "@heroui/react";
import { PencilIcon } from "@heroicons/react/24/outline";

export default function ShoppingListItem({ item, onCheckItem = () => {}, onEditItem = () => {} }) {
  return (
    <Card className="card">
      <CardBody className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Checkbox checked={item.checked} onCheckedChange={() => onCheckItem(item)} className="text-[var(--color-text)]" />
          <div>
            <div className="text-[var(--color-text)]">{item.name}</div>
            <div className="text-muted text-sm">{item.quantity}</div>
          </div>
        </div>

        <div>
          <Button className="btn-ghost text-[var(--color-text)]" onClick={() => onEditItem(item)}>
            <PencilIcon className="w-4 h-4 text-[var(--color-text)]" />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
