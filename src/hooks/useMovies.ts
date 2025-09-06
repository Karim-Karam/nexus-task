
import { useQuery, keepPreviousData, type UseQueryResult } from "@tanstack/react-query";
import axiosInstance from "../api/movies";

async function fetchData<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await axiosInstance.get<T>(url, { params });
    return response.data;
}

export function useApi<T>(
    key: (string | number)[],
    url: string,
    params?: Record<string, any>,
    enabled = true
): UseQueryResult<T, unknown> {
    return useQuery<T>({
        queryKey: [...key, params],
        queryFn: () => fetchData<T>(url, params),
        enabled,
        placeholderData: keepPreviousData,
    });
}