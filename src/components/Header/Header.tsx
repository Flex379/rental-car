import Image from "next/image";
import Link from "next/link";

import Navigation from "./Navigation/Navigation";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <Link href="/" aria-label="Go to homepage">
        <Image
          src="/logo.svg"
          alt="RentalCar"
          width={101}
          height={16}
          className={css.logo}
          priority
        />
      </Link>

      <Navigation />
    </header>
  );
}
