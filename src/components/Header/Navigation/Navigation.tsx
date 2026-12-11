"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import css from "./Navigation.module.css";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className={css.navigation}>
      <Link
        href="/"
        className={`${css.link} ${
          pathname === "/" ? css.active : css.inactive
        }`}
      >
        Home
      </Link>

      <Link
        href="/catalog"
        className={`${css.link} ${
          pathname.startsWith("/catalog") ? css.active : css.inactive
        }`}
      >
        Catalog
      </Link>
    </nav>
  );
}
