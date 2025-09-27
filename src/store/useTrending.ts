import { create } from "zustand";
import axios from "axios";

interface Movie {
    id: number;
    title: string;
    poster_path: string;
}

interface TrendingState {
    movies: Movie[];
    loading: boolean;
    error: string | null;
    fetchTrending: () => Promise<void>;
}

export const useTrending = create<TrendingState>((set) => ({
    movies: [],
    loading: false,
    error: null,
    fetchTrending: async () => {
        set({ loading: true, error: null });
        try {
            const res = await axios.get(
            `https://api.themoviedb.org/3/movie/popular`,
            {
                params: { api_key: process.env.NEXT_PUBLIC_TMDB_API_KEY },
            }
            );
            set({ movies: res.data.results, loading: false });
        } catch (err: any) {
            set({ error: err.message, loading: false });
        }
    },
}));
