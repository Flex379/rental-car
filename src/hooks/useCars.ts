import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";

import { fetchCars } from "@/services/cars";
import type { CarsParams } from "@/types/cars";

export default function useCars(params: CarsParams = {}) {
  return useInfiniteQuery({
    queryKey: ["cars", params],
    queryFn: ({ pageParam }) =>
      fetchCars({
        ...params,
        page: pageParam,
        perPage: 12,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page >= lastPage.totalPages) {
        return undefined;
      }

      return lastPage.page + 1;
    },
    placeholderData: keepPreviousData,
  });
}
