"use client"

"use client"
import React, { useState } from "react";
import { useRouter } from "next/navigation";

function Navbar() {
  const [keywords, setKeywords] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keywords.trim()) return;
    router.push(`/results/${encodeURIComponent(keywords.trim())}`);
  };

  return (
    <div className="flex justify-between items-center bg-primary-dark h-12 pl-12 pr-12">
      {/* Nav Menu Start */}
      <div className="flex gap-10 items-center">
        <a href="/" className="font-extrabold text-primary-light text-3xl">
          SINOPIX
        </a>

        {/* Nav Options Start */}
        <div className="flex gap-5">
          <a href="/details" className="text-primary-white">
            Movies
          </a>
          <div className="text-primary-white">TV Shows</div>
          <div className="text-primary-white">Genres</div>
        </div>
        {/* Nav Options End */}
      </div>
      {/* Nav Menu End */}

      {/* Search box */}
      <form onSubmit={handleSearch} className="flex">
        <input
          type="text"
          placeholder="Search"
          className="p-1 outline-none text-black bg-primary-white rounded-l-md"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
        />
        <button
          type="submit"
          className="p-1 text-primary-white bg-primary-light rounded-r-md"
        >
          Search
        </button>
      </form>
    </div>
  );
}

export default Navbar;


// import React, { useState } from "react";

// function Navbar() {
//   const [keywords, setKeywords] = useState("")
//   return (
//     <div className="flex justify-between items-center bg-primary-dark h-12 pl-12 pr-12">
//       {/* Nav Menu Start */}
//       <div className="flex gap-10 items-center">
//         <a href="/" className="font-extrabold text-primary-light text-3xl">
//           SINOPIX
//         </a>

//         {/* Nav Options Start */}
//         <div className="flex gap-5">
//           <a href="/details" className="text-primary-white">
//             Movies
//           </a>
//           <div className="text-primary-white">TV Shows</div>
//           <div className="text-primary-white">Genres</div>
//         </div>
//         {/* Nav Options End */}
//       </div>
//       {/* Nav Menu End */}

//       {/* Search box */}
//       <div className="">
//         <input
//           type="text"
//           placeholder="Search"
//           className="p-1 outline-none text-black bg-primary-white rounded-l-md"
//           onChange={(e) => setKeywords(e.target.value)}
//         />
//         <input
//         type="submit"
//         className="p-1 text-primary-white bg-primary-light rounded-r-md"
//         />
//       </div>
//     </div>
//   );
// }

// export default Navbar;
