import Image from "next/image";
import Link from "next/link";

import type { Car } from "@/types/cars";
import css from "./CarCard.module.css";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <article className={css.card}>
      <Image
        src={car.img}
        alt={`${car.brand} ${car.model}`}
        width={244}
        height={268}
        unoptimized
        className={css.image}
      />

      <div className={css.info}>
        <div className={css.titleRow}>
          <h2>
            {car.brand} <span>{car.model}</span>, {car.year}
          </h2>

          <span className={css.price}>${car.rentalPrice}</span>
        </div>

        <div className={css.details}>
          <div className={css.detailsRow}>
            <span>{car.location.city}</span>
            <span>{car.location.country}</span>
            <span>{car.rentalCompany}</span>
          </div>

          <div className={css.detailsRow}>
            <span>{car.type}</span>
            <span>{car.mileage.toLocaleString("uk-UA")} km</span>
          </div>
        </div>
      </div>

      <Link
        href={`/catalog/${car.id}`}
        target="_blank"
        rel="noopener noreferrer"
        className={css.button}
      >
        Read more
      </Link>
    </article>
  );
}
