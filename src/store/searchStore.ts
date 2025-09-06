
import { create } from 'zustand';


interface SearchState {
    query: string;
    year: string;
    page: number;
    setQuery: (query: string) => void;
    setYear: (year: string) => void;
    setPage: (page: number) => void;
}


const initialState = {
    query: "",
    year: "",
    page: 1,
};


export const useSearchStore = create<SearchState>((set) => ({
    ...initialState,
    setQuery: (query) => set({ query }),
    setYear: (year) => set({ year }),
    setPage: (page) => set({ page }),
}));