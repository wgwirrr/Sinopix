import React from 'react'
import Navbar from '@/components/navbar'

function page() {
  return (
    <div className='bg-primary-light h-screen w-screen'>
      <Navbar />

      <div className='w-full bg-amber-200 px-12 flex gap-2 mt-12'>
        <div className='bg-red-300 w-1/4 p-2 flex flex-col gap-1 rounded-md'>
          <div className='bg-primary-white p-2 rounded-md'>
            Search Keyword
          </div>

          <div className='bg-primary-white p-2 rounded-md flex flex-col gap-2'>
            <h1 className='bg-amber-200 p-1 rounded-md'>
              TV Shows
            </h1>
            <h1 className='bg-red-200 p-1 rounded-md'>
              Movies
            </h1>
          </div>
        </div>
        <div className='bg-green-300 w-3/4'>
          <div className='bg-primary-white w-full p-2 rounded-md flex gap-2'>
            <div className='bg-gray-400 h-display-poster-sm w-display-poster-sm rounded-md'>
              Poster
            </div>
            <div className='flex flex-col gap-0.5'>
              <h1 className='text-2xl font-semibold '>
                Movie Title (20xx)
              </h1>
              <p>
                Summary
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page