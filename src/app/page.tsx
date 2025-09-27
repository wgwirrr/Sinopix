"use client"

import React, { useEffect, useState } from 'react'
import Navbar from "@/components/navbar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useTrending } from '@/store/useTrending';
import { useNowPlaying } from '@/store/useNowPlaying';


function page() {
  const { movies: trending, fetchTrending } = useTrending();
  const { movies: nowPlaying, fetchNowPlaying } = useNowPlaying();
  console.log(nowPlaying)

  useEffect(() => {
    fetchTrending()
    fetchNowPlaying()
  }, [fetchTrending, fetchNowPlaying])
  return (
    <div className="bg-primary-dark">

      <Navbar />

      {/* Hero Banner Start */}
      <Carousel className="relative w-full h-[calc(100vh-10rem)] overflow-hidden">
        <CarouselContent className="w-full h-hero !ml-0 !gap-0 px-0">
          {nowPlaying.map((movie) => (
            <CarouselItem key={`now-${movie.id}`} className="w-full h-full basis-full">
              <div className="relative w-full h-full">
                <a href= {`/details/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                  alt={movie.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/65 flex items-center">
                  <div className="px-12 text-white max-w-2xl">
                    <h1 className="text-4xl font-bold">{movie.title}</h1>
                    <p className="mt-4 text-sm">{movie.overview}</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-primary-dark">
                </div>
                </a>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-primary-white" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-primary-white" />
      </Carousel>
      {/* Hero Banner End */}

      {/* Popular Start */}
      <div className="Trending pl-12 pr-12 flex flex-col gap-5 pb-3">
        <h1 className="text-lg font-bold text-primary-white">
          Trending this week:
        </h1>

        <Carousel className="w-full">
          <CarouselContent>
            {trending.map((movie) => (
              <a href={`/details/${movie.id}`} key={`trending-${movie.id}`}>
              <CarouselItem
                
                className="basis-1/6" // 5 poster per slide
              >
                <div className="h-display-poster-sm w-display-poster-sm rounded-md overflow-hidden bg-gray-800">
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </CarouselItem>
              </a>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
      {/* Popular End */}

    </div>
  )
}

export default page
