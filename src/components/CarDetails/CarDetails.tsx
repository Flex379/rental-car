import Image from "next/image";

import type { Car } from "@/types/cars";

import css from "./CarDetails.module.css";

interface CarDetailsProps {
  car: Car;
}

export default function CarDetails({ car }: CarDetailsProps) {
  return (
    <section className={css.details}>
      <div className={css.header}>
        <div className={css.titleGroup}>
          <h1>
            {car.brand} {car.model}, {car.year}
          </h1>

          <span className={css.carId}>ID: {car.id}</span>
        </div>
      </div>

      <div className={css.location}>
        <Image src="/location.svg" alt="" width={16} height={16} />

        <span>
          {car.location.city}, {car.location.country}
        </span>
      </div>

      <p className={css.price}>${car.rentalPrice}</p>

      <p className={css.description}>{car.description}</p>

      <div className={css.section}>
        <h2>Rental Conditions:</h2>

        <ul>
          {car.rentalConditions.map((condition) => (
            <li key={condition}>
              <Image src="/check-circle.svg" alt="" width={16} height={16} />
              <span>{condition}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={css.section}>
        <h2>Car Specifications:</h2>

        <ul>
          <li>
            <Image src="/calendar.svg" alt="" width={16} height={16} />
            <span>Year: {car.year}</span>
          </li>

          <li>
            <Image src="/car.svg" alt="" width={16} height={16} />
            <span>Type: {car.type}</span>
          </li>

          <li>
            <Image src="/fuel.svg" alt="" width={16} height={16} />
            <span>Fuel consumption: {car.fuelConsumption}</span>
          </li>

          <li>
            <Image src="/engine.svg" alt="" width={16} height={16} />
            <span>Engine: {car.engine}</span>
          </li>

          <li>
            <Image src="/mileage.svg" alt="" width={16} height={16} />
            <span>Mileage: {car.mileage.toLocaleString("en-US")} km</span>
          </li>
        </ul>
      </div>

      <div className={css.section}>
        <h2>Accessories and functionalities:</h2>

        <ul>
          {car.features.map((feature) => (
            <li key={feature}>
              <Image src="/check-circle.svg" alt="" width={16} height={16} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
