import {
  motion,
} from "framer-motion";

import BottomNavbar from "../components/BottomNavbar";

import {
  FaBookmark,
  FaCheckCircle,
} from "react-icons/fa";

function Saved() {

  // DEMO SAVED POSTS

  const savedPosts = [

    {
      id: 1,

      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",

      name:
        "Advocate Priya Sharma",

      tag:
        "Criminal",

      solved: true,

      text:
        "AI-generated bail strategy successfully helped reduce hearing delay in undertrial case.",
    },

    {
      id: 2,

      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85",

      name:
        "Rahul Verma",

      tag:
        "Property",

      solved: false,

      text:
        "Need legal guidance regarding ancestral land ownership and missing property papers.",
    },

    {
      id: 3,

      image:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216",

      name:
        "Advocate Arjun Rao",

      tag:
        "Cyber Crime",

      solved: true,

      text:
        "Digital evidence reconstruction identified manipulated cyber fraud transaction records.",
    },

  ];

  return (

    <div className="bg-slate-950 min-h-screen text-white pb-32">

      {/* HEADER */}

      <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800">

        <div className="max-w-7xl mx-auto p-5">

          <div className="flex items-center gap-4">

            <div className="bg-yellow-500/20 text-yellow-400 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl">

              <FaBookmark />

            </div>

            <div>

              <h1 className="text-4xl font-bold">

                Saved Posts

              </h1>

              <p className="text-slate-400 mt-1">

                Your bookmarked legal discussions

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* POSTS GRID */}

      <div className="max-w-7xl mx-auto p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {savedPosts.map(
          (post) => (

            <motion.div
              key={post.id}

              initial={{
                opacity: 0,
                y: 20,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              whileHover={{
                y: -5,
              }}

              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
            >

              {/* IMAGE */}

              <img
                src={post.image}
                alt=""
                className="w-full h-64 object-cover"
              />

              {/* CONTENT */}

              <div className="p-6">

                {/* TOP */}

                <div className="flex items-center justify-between gap-4">

                  <h2 className="text-2xl font-bold">

                    {post.name}

                  </h2>

                  {post.solved && (

                    <div className="bg-green-500/20 text-green-400 px-3 py-2 rounded-xl flex items-center gap-2 text-sm">

                      <FaCheckCircle />

                      Solved

                    </div>

                  )}

                </div>

                {/* TAG */}

                <div className="mt-4">

                  <span className="bg-sky-500/20 text-sky-400 px-4 py-2 rounded-xl text-sm">

                    #{post.tag}

                  </span>

                </div>

                {/* TEXT */}

                <p className="text-slate-300 leading-8 mt-5">

                  {post.text}

                </p>

                {/* BUTTON */}

                <button className="mt-6 w-full bg-slate-800 hover:bg-slate-700 transition p-4 rounded-2xl font-semibold">

                  View Discussion

                </button>

              </div>

            </motion.div>

          )
        )}

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Saved;