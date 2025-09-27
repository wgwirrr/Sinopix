// src/store/useNowPlaying.ts
import { create } from "zustand";
import axios from "axios";

interface Movie {
    id: number;
    title: string;
    backdrop_path: string;
    overview: string;
}

interface NowPlayingState {
    movies: Movie[];
    loading: boolean;
    error: string | null;
    fetchNowPlaying: () => Promise<void>;
}

export const useNowPlaying = create<NowPlayingState>((set) => ({
    movies: [],
    loading: false,
    error: null,
    fetchNowPlaying: async () => {
    set({ loading: true, error: null });
    try {
        const res = await axios.get(
        `https://api.themoviedb.org/3/movie/now_playing`,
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
