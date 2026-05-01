import { Avatar, Button, Card, CardBody } from "@heroui/react";
import React from "react";

export default function Profile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          return (
      <section className="container">
      <Card className="card">
      <CardBody className="flex items-center gap-4">
      <Avatar src="https://picsum.photos/seed/profile/80/80" className="w-16 h-16" />
      <div>
      <h3 className="text-[var(--color-text)] font-semibold">Jane Doe</h3>
      <p className="text-[var(--color-text)] text-sm">Member since 2024</p>
      </div>
      <div className="ml-auto">
      <Button className="btn-ghost">Edit profile</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      );
  return (
      <section className="container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="card">
      <CardBody>
      <h4 className="text-[var(--color-text)] font-semibold">Preferences</h4>
      <p className="text-[var(--color-text)] text-sm mt-2">Your saved dietary preferences.</p>
      <div className="mt-3">
      <Button className="btn-ghost">Edit preferences</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="card">
      <CardBody>
      <h4 className="text-[var(--color-text)] font-semibold">Settings</h4>
      <p className="text-[var(--color-text)] text-sm mt-2">Manage account settings.</p>
      <div className="mt-3">
      <Button className="btn-ghost">Open settings</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      );
      </div>
    </div>
  );
}
