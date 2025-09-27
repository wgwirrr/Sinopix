"use client"

import React, { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Navbar from "@/components/navbar"
import {
  Card,
} from "@/components/ui/card"
import axios from "axios"

interface MovieDetails {
  id: number
  title: string
  overview: string
  release_date: string
  runtime: number
  vote_average: number
  poster_path: string
  backdrop_path: string
  genres: { id: number; name: string }[]
}

interface Cast {
  id: number
  name: string
  profile_path: string
  character: string
}

function Page() {
  const { id } = useParams()

  const [movie, setMovie] = useState<MovieDetails | null>(null)
  const [cast, setCast] = useState<Cast[]>([])

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}`,
          {
            params: { api_key: process.env.NEXT_PUBLIC_TMDB_API_KEY },
          }
        )
        setMovie(res.data)

        const creditsRes = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}/credits`,
          {
            params: { api_key: process.env.NEXT_PUBLIC_TMDB_API_KEY },
          }
        )
        setCast(creditsRes.data.cast.slice(0, 6)) // ambil 4 cast teratas
      } catch (err) {
        console.error("Error fetching movie details:", err)
      }
    }

    if (id) fetchMovieDetails()
  }, [id])

  return (
    <div className="bg-primary-dark min-h-screen">
      <Navbar />

      {/* Movie Details start */}
      <div className="px-12 flex items-center h-full bg-primary-light gap-10 pt-3">
        <Card className="bg-green-300 flex justify-center items-center overflow-hidden">
          {movie?.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          ) : (
            "Poster"
          )}
        </Card>

        <div className="flex flex-col h-display-poster-lg py-5 gap-7">
          <div className="flex flex-col h-full justify-between">
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-bold text-primary-white">
                  {movie?.title}{" "}
                  <span className="text-4xl font-semibold">
                    ({movie?.release_date?.slice(0, 4)})
                  </span>
                </h1>
                <h2 className="font-medium text-primary-white">
                  ⭐ {movie?.vote_average?.toFixed(1)} |{" "}
                  {movie?.genres?.map((g) => g.name).join(", ")} |{" "}
                  {movie?.runtime}m
                </h2>
              </div>
              <div>
                <p className="text-primary-white">{movie?.overview}</p>
              </div>
            </div>

            {/* Placeholder platforms */}
            {/* <div className="flex gap-3">
              <div className="bg-green-300 h-24 w-24 rounded-md flex items-center justify-center">
                Platform 1
              </div>
              <div className="bg-red-300 h-24 w-24 rounded-md flex items-center justify-center">
                Platform 2
              </div>
              <div className="bg-blue-300 h-24 w-24 rounded-md flex items-center justify-center">
                Platform 3
              </div>
            </div> */}
          </div>
        </div>
      </div>
      {/* Movie Details end */}

      {/* Cast */}
      <div className="px-12 py-2 bg-primary-light flex flex-col gap-2">
        <div className="bg-white p-3 flex flex-col gap-2 rounded-md">
          <h3 className="text-xl font-semibold">Top Billed Cast:</h3>
          <div className="flex gap-3 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200 py-2">
            {cast.map((c) => (
              <Card
                key={c.id}
                className="w-display-poster-sm h-display-poster-sm bg-white overflow-hidden flex-shrink-0"
              >
                {c.profile_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w300${c.profile_path}`}
                    alt={c.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-sm text-gray-500">
                    No Image
                  </div>
                )}
                <div className="p-2 text-center">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-gray-600">as {c.character}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>


      <div className="bg-primary-dark h-50">Footer</div>
    </div>
  )
}

export default Page


// import React from 'react'
// import Navbar from '@/components/navbar'
// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"

// function page() {
//   return (
//     <div className='bg-primary-dark h-screen'>
//       <Navbar />

//       {/* Movie Details start */}
//       <div className='px-12 flex items-center h-full bg-primary-light gap-10'>
//         <Card className='bg-green-300 w-display-poster-lg h-display-poster-lg flex justify-center items-center'>
//           Poster
//         </Card>
//         <div className='flex flex-col h-display-poster-lg py-5 gap-7'>
//           <div className='flex flex-col h-full justify-between'>
//             <div className='flex flex-col gap-7'>
//               <div className='flex flex-col gap-2'>
//                 <h1 className='text-4xl font-bold text-primary-white'>SUPERMAN <span className='text-4xl font-semibold'>(2025)</span></h1>
//                 <h2 className='font-medium text-primary-white'> PG-13 | Adventure, Action, Fiction | 2h 10m </h2>
//               </div>
//               <div>
//                 <p className='text-primary-white'>
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis ligula vel elit tincidunt, non ornare leo eleifend. <br />
//                   Ut rhoncus purus nec lacus finibus, non imperdiet turpis condimentum. Aliquam volutpat mi orci, in commodo metus. <br />
//                   Quisque semper viverra pharetra. Vivamus tincidunt vehicula luctus. Vivamus auctor mollis metus.</p>
//               </div>
//             </div>
//             <div className='flex gap-3'>
//               <div className='bg-green-300 h-24 w-24 rounded-md'>
//                 Platform 1
//               </div>
//               <div className='bg-red-300 h-24 w-24 rounded-md'>
//                 Platform 2
//               </div>
//               <div className='bg-blue-300 h-24 w-24 rounded-md'>
//                 Platform 3
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* Movie Details end */}

//       {/* Cast */}
//       <div className='px-12 py-2 bg-primary-light flex flex-col gap-2'>
//         <div className='bg-white p-3 flex flex-col gap-2 rounded-md'>
//           <h3 className='text-xl font-semibold'>Top Billed Cast:</h3>
//           <div className='flex gap-3'>
//             <Card className='w-display-poster-sm h-display-poster-sm bg-white'>
//               Cast's Pict
//             </Card>
//             <Card className='w-display-poster-sm h-display-poster-sm bg-white'>
//               Cast's Pict
//             </Card>
//             <Card className='w-display-poster-sm h-display-poster-sm bg-white'>
//               Cast's Pict
//             </Card>
//             <Card className='w-display-poster-sm h-display-poster-sm bg-white'>
//               Cast's Pict
//             </Card>
//           </div>
//         </div>
//       </div>

//       <div className='bg-primary-dark h-50'>
//         Footer
//       </div>
//     </div>
//   )
// }

// export default page