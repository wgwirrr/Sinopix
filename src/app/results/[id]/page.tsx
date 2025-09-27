"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/navbar";

interface ResultItem {
    id: number;
    title?: string;
    name?: string;
    overview: string;
    poster_path: string | null;
    release_date?: string;
    first_air_date?: string;
}

function Page() {
    const { id } = useParams(); // keyword dari URL
    const [results, setResults] = useState<ResultItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        const fetchResults = async () => {
        try {
            const res = await fetch(
            `https://api.themoviedb.org/3/search/multi?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${id}`
            );
            const data = await res.json();
            setResults(data.results || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
        };
        fetchResults();
    }, [id]);

    return (
        <div className="bg-primary-light min-h-screen w-screen">
        <Navbar />

        <div className="w-full px-12 flex gap-2 mt-12">
            {/* Sidebar */}
            <div className="w-1/4 p-2 flex flex-col gap-1 rounded-md">
            <div className="bg-primary-white p-2 rounded-md">
                Search Keyword: <span className="font-bold">{id}</span>
            </div>

            <div className="bg-primary-white p-2 rounded-md flex flex-col gap-2">
                <h1 className="p-1 rounded-md">TV Shows</h1>
                <h1 className="p-1 rounded-md">Movies</h1>
            </div>
            </div>

            {/* Results */}
            <div className="w-3/4 flex flex-col gap-4">
            {loading ? (
                <div className="text-primary-white">Loading...</div>
            ) : results.length === 0 ? (
                <div className="bg-primary-white p-4 rounded-md">
                No results found for "{id}"
                </div>
            ) : (
                results.map((item) => (
                <div
                    key={item.id}
                    className="bg-primary-white w-full p-2 rounded-md flex gap-2"
                >
                    <div className="bg-gray-400 h-display-poster-sm w-display-poster-sm rounded-md overflow-hidden">
                    {item.poster_path ? (
                        <img
                        src={`https://image.tmdb.org/t/p/w200${item.poster_path}`}
                        alt={item.title || item.name || "poster"}
                        className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-xs">
                        No Poster
                        </div>
                    )}
                    </div>
                    <div className="flex flex-col gap-0.5">
                    <h1 className="text-2xl font-semibold ">
                        {item.title || item.name}{" "}
                        <span className="text-gray-500 text-base">
                        (
                        {item.release_date?.slice(0, 4) ||
                            item.first_air_date?.slice(0, 4) ||
                            "N/A"}
                        )
                        </span>
                    </h1>
                    <p className="text-sm text-gray-700">{item.overview}</p>
                    </div>
                </div>
                ))
            )}
            </div>
        </div>
        </div>
    );
}

export default Page;


// import React from 'react'
// import Navbar from '@/components/navbar'

// function page() {
//     return (
//         <div className='bg-primary-light h-screen w-screen'>
//         <Navbar />

//         <div className='w-full px-12 flex gap-2 mt-12'>
//             <div className='w-1/4 p-2 flex flex-col gap-1 rounded-md'>
//             <div className='bg-primary-white p-2 rounded-md'>
//                 Search Keyword
//             </div>

//             <div className='bg-primary-white p-2 rounded-md flex flex-col gap-2'>
//                 <h1 className='p-1 rounded-md'>
//                 TV Shows
//                 </h1>
//                 <h1 className='p-1 rounded-md'>
//                 Movies
//                 </h1>
//             </div>
//             </div>
//             <div className='w-3/4'>
//             <div className='bg-primary-white w-full p-2 rounded-md flex gap-2'>
//                 <div className='bg-gray-400 h-display-poster-sm w-display-poster-sm rounded-md'>
//                 Poster
//                 </div>
//                 <div className='flex flex-col gap-0.5'>
//                 <h1 className='text-2xl font-semibold '>
//                     Movie Title (20xx)
//                 </h1>
//                 <p>
//                     Summary
//                 </p>
//                 </div>
//             </div>
//             </div>
//         </div>
//         </div>
//     )
// }

// export default page