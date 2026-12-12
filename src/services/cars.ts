import type {
  BookingRequest,
  BookingResponse,
  Car,
  CarsFiltersResponse,
  CarsParams,
  CarsResponse,
} from "@/types/cars";
import api from "@/lib/axios";

export async function fetchCars(params: CarsParams) {
  const response = await api.get<CarsResponse>("/cars", { params });
  return response.data;
}

export async function fetchCarsFilters() {
  const response = await api.get<CarsFiltersResponse>("/cars/filters");
  return response.data;
}

export async function fetchCarById(id: string) {
  const response = await api.get<Car>(`/cars/${id}`);
  return response.data;
}

export async function createBookingRequest(
  carId: string,
  data: BookingRequest,
) {
  const response = await api.post<BookingResponse>(
    `/cars/${carId}/booking-requests`,
    data,
  );

  return response.data;
}
