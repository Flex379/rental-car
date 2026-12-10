import Link from "next/link";
import css from "./Home.module.css";

export default function Home() {
  return (
    <section className={css.hero}>
      <div className={css.content}>
        <div className={css.textWrapper}>
          <h1 className={css.title}>Find your perfect rental car</h1>

          <p className={css.description}>
            Reliable and budget-friendly rentals for any journey
          </p>
        </div>

        <Link href="/catalog" className={css.button}>
          View Catalog
        </Link>
      </div>
    </section>
  );
}
