"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import useCars from "@/hooks/useCars";
import { fetchCarsFilters } from "@/services/cars";
import type { CarsParams } from "@/types/cars";

import Dropdown from "@/components/Dropdown/Dropdown";
import CarCard from "@/components/CarCard/CarCard";
import Loader from "@/components/Loader/Loader";
import EmptyState from "@/components/EmptyState/EmptyState";

import css from "./Catalog.module.css";
import toast from "react-hot-toast";

export default function Catalog() {
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");

  const [appliedFilters, setAppliedFilters] = useState<CarsParams>({});

  const { data: filters } = useQuery({
    queryKey: ["carsFilters"],
    queryFn: fetchCarsFilters,
  });

  const priceOptions = filters
    ? Array.from(
        {
          length: Math.floor((filters.price.max - filters.price.min) / 10) + 1,
        },
        (_, index) => String(filters.price.min + index * 10),
      )
    : [];

  const handleSearch = () => {
    if (minMileage && maxMileage && Number(minMileage) > Number(maxMileage)) {
      toast.error("Minimum mileage cannot exceed maximum mileage.");
      return;
    }

    setAppliedFilters({
      ...(brand && { brand }),
      ...(price && { price: Number(price) }),
      ...(minMileage && { minMileage: Number(minMileage) }),
      ...(maxMileage && { maxMileage: Number(maxMileage) }),
    });
  };
  const handleReset = () => {
    setBrand("");
    setPrice("");
    setMinMileage("");
    setMaxMileage("");
    setAppliedFilters({});
  };

  const {
    data,
    isLoading,
    isFetching,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useCars(appliedFilters);

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];

  return (
    <section className={css.catalog}>
      {isFetching && !isFetchingNextPage && <Loader />}

      <section className={css.filters}>
        <div className={css.filterGroup}>
          <label className={css.filterLabel}>Car brand</label>

          <Dropdown
            options={filters?.brands ?? []}
            value={brand}
            placeholder="Choose a brand"
            onChange={setBrand}
          />
        </div>

        <div className={css.filterGroup}>
          <label className={css.filterLabel}>Price / 1 hour</label>

          <Dropdown
            options={priceOptions}
            value={price}
            displayValue={price ? `To $${price}` : ""}
            placeholder="Choose a price"
            onChange={setPrice}
          />
        </div>

        <div className={css.filterGroup}>
          <label className={css.filterLabel}>Car mileage / km</label>

          <div className={css.mileage}>
            <input
              className={css.mileageField}
              type="number"
              min="0"
              placeholder="From"
              value={minMileage}
              onChange={(event) => setMinMileage(event.target.value)}
            />

            <input
              className={css.mileageField}
              type="number"
              min="0"
              placeholder="To"
              value={maxMileage}
              onChange={(event) => setMaxMileage(event.target.value)}
            />
          </div>
        </div>

        <button
          type="button"
          className={css.searchButton}
          onClick={handleSearch}
        >
          Search
        </button>

        <button type="button" className={css.clearButton} onClick={handleReset}>
          Clear filters
        </button>
      </section>

      {cars.length > 0 && (
        <section className={css.carsList}>
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </section>
      )}

      {!isLoading && !isError && cars.length === 0 && (
        <EmptyState onReset={handleReset} />
      )}

      {isError && (
        <p className={css.error}>
          Something went wrong. Please try again later.
        </p>
      )}

      {hasNextPage && (
        <button
          type="button"
          className={css.loadMore}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      )}
    </section>
  );
}
