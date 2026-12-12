import Image from "next/image";

import CarDetails from "@/components/CarDetails/CarDetails";
import { fetchCarById } from "@/services/cars";

import css from "./CarPage.module.css";
import BookingForm from "@/components/BookingForm/BookingForm";

interface CarPageProps {
  params: Promise<{
    carId: string;
  }>;
}

export default async function CarPage({ params }: CarPageProps) {
  const { carId } = await params;

  const car = await fetchCarById(carId);

  return (
    <main className={css.page}>
      <div className={css.container}>
        <div className={css.leftColumn}>
          <Image
            src={car.img}
            alt={`${car.brand} ${car.model}, ${car.year}`}
            width={640}
            height={512}
            className={css.carImage}
            priority
          />

          <BookingForm carId={car.id} />
        </div>

        <CarDetails car={car} />
      </div>
    </main>
  );
}
