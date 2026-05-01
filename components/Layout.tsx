import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Navbar, Avatar, Button, Input, Dropdown } from "@heroui/react";
import { IconButton } from "../heroui-sandpack-shims.jsx"
import { Bars3Icon, MagnifyingGlassIcon, BellIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";

export default function Layout({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [pageTitle, setPageTitle] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((s) => !s);

  const project_name = "SmartPlate";
  const sidebarLinks = [
    { label: "Home", route: "/" },
    { label: "Meal Planner", route: "/meal-planner" },
    { label: "Recipes", route: "/recipes" },
    { label: "Profile", route: "/profile" },
    { label: "Shopping List", route: "/shopping-list" },
  ];

  return (
    <div className="flex min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[var(--color-primary)] text-[var(--color-text)] p-4 gap-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[var(--color-primary-variant)] p-2 text-[var(--color-text)] font-bold">{project_name}</div>
        </div>
        <nav className="flex flex-col gap-2 mt-4">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.route}
              to={link.route}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg transition-smooth text-[var(--color-text)] ${isActive ? "bg-[var(--color-primary-variant)] font-semibold" : "hover:bg-[var(--color-primary-variant)]/40"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto text-sm text-[var(--color-text)] text-muted">Tip: Build smart grocery lists from plans.</div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-h-screen flex flex-col">
        {/* Top header */}
        <header className="flex items-center justify-between gap-4 px-4 py-3 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="flex items-center gap-3">
            <IconButton className="md:hidden text-[var(--color-text)]" onClick={() => setMobileNavOpen(!mobileNavOpen)} aria-label="Open menu">
              <Bars3Icon className="w-5 h-5 text-[var(--color-text)]" />
            </IconButton>

            <div className="hidden md:block">
              <h2 className="text-[var(--color-text)] font-semibold">{pageTitle}</h2>
            </div>
          </div>

          <div className="flex-1 max-w-md">
            <Input
              value={searchValue}
              onValueChange={setSearchValue}
              placeholder="Search recipes, ingredients, plans"
              classNames={{ input: "text-[var(--color-text)]", inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl" }}
              startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
              aria-label="Search"
            />
          </div>

          <div className="flex items-center gap-3">
            <Button className="btn-ghost text-[var(--color-text)]" onClick={toggleTheme} aria-label="Toggle theme">
              {isDark ? <SunIcon className="w-5 h-5 text-[var(--color-text)]" /> : <MoonIcon className="w-5 h-5 text-[var(--color-text)]" />}
            </Button>

            <IconButton className="text-[var(--color-text)]" onClick={() => {}} aria-label="Notifications">
              <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
            </IconButton>

            <Dropdown>
              <Avatar src="https://picsum.photos/seed/user/40/40" className="w-8 h-8" />
            </Dropdown>
          </div>
        </header>

        {/* Mobile nav overlay */}
        {mobileNavOpen && (
          <div className="md:hidden absolute inset-0 z-40 bg-[var(--color-background)]/80 p-4">
            <nav className="flex flex-col gap-2">
              {sidebarLinks.map((link) => (
                <NavLink
                  key={link.route}
                  to={link.route}
                  onClick={() => setMobileNavOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg transition-smooth text-[var(--color-text)] ${isActive ? "bg-[var(--color-primary-variant)] font-semibold" : "hover:bg-[var(--color-primary-variant)]/40"}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}

        <main className="p-6 bg-[var(--color-background)] flex-1 overflow-auto">{children}</main>

        <footer className="px-4 py-6 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="container text-[var(--color-text)] text-sm">© {new Date().getFullYear()} {project_name}. All rights reserved.</div>
        </footer>
      </div>
    </div>
  );
}
