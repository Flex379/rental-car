import Image from "next/image";

import Navigation from "./Navigation/Navigation";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <Image
        src="/logo.svg"
        alt="RentalCar"
        width={101}
        height={16}
        className={css.logo}
        priority
      />

      <Navigation />
    </header>
  );
}
