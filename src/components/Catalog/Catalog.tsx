import css from "./Catalog.module.css";
import Image from "next/image";

export default function Catalog() {
  return (
    <section className={css.catalog}>
      <section className={css.filters}>
        <div className={css.filterGroup}>
          <label className={css.filterLabel}>Car brand</label>
          <div className={css.select}>
            <span>Choose a brand</span>
            <Image src="/down-arrow.svg" alt="" width={16} height={16} />
          </div>
        </div>

        <div className={css.filterGroup}>
          <label className={css.filterLabel}>Price / 1 hour</label>
          <div className={css.select}>
            <span>Choose a price</span>
            <Image src="/down-arrow.svg" alt="" width={16} height={16} />
          </div>
        </div>

        <div className={css.filterGroup}>
          <label className={css.filterLabel}>Car mileage / km</label>
          <div className={css.mileage}>
            <div className={css.mileageField}>From</div>
            <div className={css.mileageField}>To</div>
          </div>
        </div>

        <button type="button" className={css.searchButton}>
          Search
        </button>

        <button type="button" className={css.clearButton}>
          Clear filters
        </button>
      </section>

      <section className={css.carsList}></section>

      <button type="button" className={css.loadMore}>
        Load More
      </button>
    </section>
  );
}
