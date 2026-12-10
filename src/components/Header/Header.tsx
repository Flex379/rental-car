import Image from "next/image";
import Link from "next/link";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <Link href="/" className={css.logo}>
        <Image
          src="/logo.svg"
          alt="RentalCar"
          width={101}
          height={16}
          priority
        />
      </Link>

      <nav className={css.navigation}>
        <Link href="/" className={`${css.link} ${css.active}`}>
          Home
        </Link>
        <Link href="/catalog" className={`${css.link} ${css.inactive}`}>
          Catalog
        </Link>
      </nav>
    </header>
  );
}
