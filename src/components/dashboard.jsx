// export default function Dashboard() {

//   return (
//     <div className="min-h-screen bg-gray-900">
//       <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
//         <div className="text-xl font-bold">BooksMod</div>
//         <input
//           type="text"
//           id="searchBar"
//           placeholder="Search for a book..."
//           className="border px-4 py-2 rounded"
//         />
//         <nav>
//           <ul className="flex space-x-4">
//             <li>Home</li>
//             <li>Genres</li>
//             <li>Top Rated</li>
//             <li>Year</li>
//           </ul>
//         </nav>
//       </header>

//       <div className="flex justify-center items-center py-10">
//         <h1 className="text-3xl font-bold"></h1>
//       </div>

//       <main>
//         <section className="px-6 py-4">
//           <h2 className="text-lg font-semibold mb-3 text-white">Trending Books</h2>
//           <div className="flex space-x-4 overflow-x-auto pb-4">
//             <div className="flex-shrink-0 w-40">
//               <img src="https://india.oup.com/covers/pdp/9780199479368" alt="Basic Electrical Engineering" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="" alt="" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="" alt="" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="" alt="" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="" alt="Problems Plus in IIT Mathematics" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="" alt="" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//           </div>
//         </section>

//         {/* <section className="px-6 py-4">
//           <h2 className="text-lg font-semibold mb-3">Classic Books</h2>
//           <div className="flex space-x-4 overflow-x-auto pb-4">
//             <div className="flex-shrink-0 w-40">
//               <img src="https://covers.openlibrary.org/b/id/8228691-L.jpg" alt="The King in Yellow" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="https://covers.openlibrary.org/b/id/8231850-L.jpg" alt="The Thirty-Nine Steps" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="https://covers.openlibrary.org/b/id/8232791-L.jpg" alt="Just So Stories" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="https://covers.openlibrary.org/b/id/8233706-L.jpg" alt="Mansfield Park" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="https://covers.openlibrary.org/b/id/8234973-L.jpg" alt="Hard Times" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Read</button>
//             </div>
//             <div className="flex-shrink-0 w-40">
//               <img src="https://covers.openlibrary.org/b/id/8236399-L.jpg" alt="Winesburg, Ohio" className="w-full h-56 object-cover rounded" />
//               <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">Borrow</button>
//             </div>
//           </div>
//         </section> */}
//       </main>
//     </div>
//   );
// }
// export default function Dashboard() {
//   const trendingBooks = [
//     {
//       title: "Basic Electrical Engineering",
//       image: "https://shorturl.at/9t6dZ",
//       alt: "Basic Electrical Engineering",
//     },
//     {
//       title: "Engineering Mathematics",
//       image: "https://shorturl.at/r4dtN", 
//       alt: "Engineering Mathematics",
//     },
//     {
//       title: "Book 3",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Book 3",
//     },
//     {
//       title: "Book 4",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Book 4",
//     },
//     {
//       title: "Problems Plus in IIT Mathematics",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Problems Plus in IIT Mathematics",
//     },
//     {
//       title: "Book 6",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Book 6",
//     },
//     {
//       title: "Basic Electrical Engineering",
//       image: "https://shorturl.at/9t6dZ",
//       alt: "Basic Electrical Engineering",
//     },
//     {
//       title: "Engineering Mathematics",
//       image: "https://shorturl.at/r4dtN", 
//       alt: "Engineering Mathematics",
//     },
//     {
//       title: "Book 3",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Book 3",
//     },
//     {
//       title: "Book 4",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Book 4",
//     },
//     {
//       title: "Problems Plus in IIT Mathematics",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Problems Plus in IIT Mathematics",
//     },
//     {
//       title: "Book 6",
//       image: "https://shorturl.at/9t6dZ", 
//       alt: "Book 6",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-900">
//       <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
//         <div className="text-xl font-bold">BooksMod</div>
//         <input
//           type="text"
//           id="searchBar"
//           placeholder="Search for a book..."
//           className="border px-4 py-2 rounded"
//         />
//         <nav>
//           <ul className="flex space-x-4">
//             <li>Home</li>
//             <li>Genres</li>
//             <li>Top Rated</li>
//             <li>Year</li>
//           </ul>
//         </nav>
//       </header>

//       <div className="flex justify-center items-center py-10">
//         <h1 className="text-3xl font-bold text-white">h</h1>
//       </div>

//       <main>
//         <section className="px-6 py-4">
//           <h2 className="text-lg font-semibold mb-3 text-white">Engineering Books</h2>
//           <div className="flex text-white space-x-4 overflow-x-auto pb-4">
//             {trendingBooks.map((book, index) => (
//               <div key={index} className="flex-shrink-0 w-40 text-white">
               
//                 <img
//                   src={book.image || "https://via.placeholder.com/150x220?text=No+Image"}
//                   alt={book.alt}
//                   className="w-full h-56 object-cover rounded text-white"
//                 />
//                <p  >{book.title}</p>
//                 <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">
//                   Read
//                 </button>
//               </div>
//             ))}
//           </div>
//         </section>

//           <section className="px-6 py-4">
//           <h2 className="text-lg font-semibold mb-3 text-white">Engineering Books</h2>
//           <div className="flex text-white space-x-4 overflow-x-auto pb-4">
//             {trendingBooks.map((book, index) => (
//               <div key={index} className="flex-shrink-0 w-40 text-white">
               
//                 <img
//                   src={book.image || "https://via.placeholder.com/150x220?text=No+Image"}
//                   alt={book.alt}
//                   className="w-full h-56 object-cover rounded text-white"
//                 />
//                <p  >{book.title}</p>
//                 <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">
//                   Read
//                 </button>
//               </div>
//             ))}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";

// export default function Dashboard() {
//   const [trendingBooks, setTrendingBooks] = useState([]);

//   useEffect(() => {


//     // fetch("https://openlibrary.org/subjects/engineering.json?limit=12")
//   fetch("https://openlibrary.org/subjects/engineering.json")
//       .then((res) => res.json())
//       .then((data) => {
//         const books = data.works.map((book) => ({
//           title: book.title,
//           image: book.cover_id
//             ? `https://covers.openlibrary.org/b/id/${book.cover_id}-L.jpg`
//             : "https://via.placeholder.com/150x220?text=No+Image",
//           alt: book.title,
//         }));
//         setTrendingBooks(books);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-900">
//       <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
//         <div className="text-xl font-bold">BooksMod</div>
//         <input
//           type="text"
//           id="searchBar"
//           placeholder="Search for a book..."
//           className="border px-4 py-2 rounded"
//         />
//         <nav>
//           <ul className="flex space-x-4">
//             <li>Home</li>
//             <li>Genres</li>
//             <li>Top Rated</li>
//             <li>Year</li>
//           </ul>
//         </nav>
//       </header>

//       <main>
//         <section className="px-6 py-4">
//           <h2 className="text-lg font-semibold mb-3 text-white">Engineering Books</h2>
//           <div className="flex text-white space-x-4 overflow-x-auto pb-4">
//             {trendingBooks.length > 0 ? (
//               trendingBooks.map((book, index) => (
//                 <div key={index} className="flex-shrink-0 w-40 text-white">
//                   <img
//                     src={book.image}
//                     alt={book.alt}
//                     className="w-full h-56 object-cover rounded"
//                   />
//                   <p className="mt-2">{book.title}</p>
//                   <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">
//                     Read
//                   </button>
//                 </div>
//               ))
//             ) : (
//               <p className="text-white">Loading books...</p>
//             )}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [offset, setOffset] = useState(0);
  const limit = 50;

  const fetchBooks = async () => {
    try {
      const res = await fetch(
        `https://openlibrary.org/subjects/engineering.json?limit=${limit}&offset=${offset}`
      );
      const data = await res.json();

      if (data.works && data.works.length > 0) {
        const books = data.works.map((book) => ({
          title: book.title,
          image: book.cover_id
            ? `https://covers.openlibrary.org/b/id/${book.cover_id}-L.jpg`
            : "https://via.placeholder.com/150x220?text=No+Image",
          alt: book.title,
        }));

        setTrendingBooks((prev) => [...prev, ...books]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [offset]);

  return (
    <div className="min-h-screen bg-gray-900">
      <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <div className="text-xl font-bold">BooksMod</div>
        <input
          type="text"
          id="searchBar"
          placeholder="Search for a book..."
          className="border px-4 py-2 rounded"
        />
        <nav>
          <ul className="flex space-x-4">
            <li>Home</li>
            <li>Genres</li>
            <li>Top Rated</li>
            <li>Year</li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="px-6 py-4">
          <h2 className="text-lg font-semibold mb-3 text-white">
            Engineering Books
          </h2>
          <div className="flex text-white space-x-4 overflow-x-auto pb-4">
            {trendingBooks.length > 0 ? (
              trendingBooks.map((book, index) => (
                <div key={index} className="flex-shrink-0 w-40 text-white">
                  <img
                    src={book.image}
                    alt={book.alt}
                    className="w-full h-56 object-cover rounded"
                  />
                  <p className="mt-2">{book.title}</p>
                  <button className="w-full bg-blue-500 text-white py-2 mt-2 rounded">
                    Read
                  </button>
                </div>
              ))
            ) : (
              <p className="text-white">Loading books...</p>
            )}
          </div>

          <div className="flex justify-center mt-4">
            <button
              onClick={() => setOffset((prev) => prev + limit)}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              Load More
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
