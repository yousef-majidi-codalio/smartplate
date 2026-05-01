import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Input, Button, Avatar } from "@heroui/react";
import { IconButton } from "../heroui-sandpack-shims.jsx"
import { MagnifyingGlassIcon, BellIcon } from "@heroicons/react/24/outline";

export default function AppHeader() {
  const [search, setSearch] = React.useState("");

  return (
    <Navbar className="backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border border-[var(--color-border)] rounded-2xl shadow-sm p-3">
      <div className="flex items-center gap-3">
        <Link to="/" className="text-[var(--color-text)] font-bold">SmartPlate</Link>
      </div>

      <div className="mx-4 flex-1 max-w-lg">
        <Input
          value={search}
          onValueChange={setSearch}
          placeholder="Search recipes"
          classNames={{ input: "text-[var(--color-text)]", inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl" }}
          startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
        />
      </div>

      <div className="flex items-center gap-3">
        <IconButton className="text-[var(--color-text)]" onClick={() => {}} aria-label="Notifications">
          <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
        </IconButton>
        <Avatar src="https://picsum.photos/seed/profile/40/40" className="w-8 h-8" />
      </div>
    </Navbar>
  );
}
