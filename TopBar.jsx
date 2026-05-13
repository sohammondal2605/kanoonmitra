import {
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  FaSearch,
  FaFilter,
  FaMapMarkerAlt,
  FaGavel,
  FaTimes,
} from "react-icons/fa";

function TopBar() {

  const [openFilter, setOpenFilter] =
    useState(false);

  const [selectedCase, setSelectedCase] =
    useState("All Cases");

  const [selectedRegion, setSelectedRegion] =
    useState("Worldwide");

  // CASE TYPES

  const caseTypes = [

    "All Cases",

    "Criminal",

    "Property",

    "Cyber Crime",

    "Family",

    "Corporate",

    "Consumer",

    "Civil",

  ];

  // REGIONS

  const regions = [

    "Worldwide",

    "India",

    "USA",

    "UK",

    "Canada",

    "Australia",

    "Middle East",

  ];

  return (

    <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800">

      <div className="max-w-7xl mx-auto p-4">

        {/* TOP ROW */}

        <div className="flex items-center gap-4">

          {/* LOGO */}

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="hidden md:flex items-center gap-3"
          >

            <div className="bg-sky-500 w-12 h-12 rounded-2xl flex items-center justify-center">

              <FaGavel className="text-white text-xl" />

            </div>

            <div>

              <h1 className="text-2xl font-bold text-white">

                KanoonMitra

              </h1>

              <p className="text-xs text-slate-400">

                AI Legal Network

              </p>

            </div>

          </motion.div>

          {/* SEARCH */}

          <div className="flex-1 relative">

            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search cases, lawyers, discussions..."
              className="w-full bg-slate-900 border border-slate-800 text-white rounded-2xl pl-14 pr-5 py-4 outline-none focus:border-sky-500 transition"
            />

          </div>

          {/* FILTER */}

          <button
            onClick={() =>
              setOpenFilter(
                !openFilter
              )
            }
            className="bg-slate-900 hover:bg-slate-800 transition border border-slate-800 w-14 h-14 rounded-2xl flex items-center justify-center text-white"
          >

            <FaFilter />

          </button>

        </div>

        {/* ACTIVE FILTERS */}

        <div className="flex gap-3 mt-4 flex-wrap">

          <div className="bg-sky-500/20 text-sky-400 px-4 py-2 rounded-xl text-sm flex items-center gap-2">

            <FaGavel />

            {selectedCase}

          </div>

          <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm flex items-center gap-2">

            <FaMapMarkerAlt />

            {selectedRegion}

          </div>

        </div>

      </div>

      {/* FILTER MODAL */}

      <AnimatePresence>

        {openFilter && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-end"
          >

            {/* PANEL */}

            <motion.div
              initial={{
                x: 400,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: 400,
              }}
              transition={{
                duration: 0.25,
              }}
              className="w-full sm:w-[420px] h-full bg-slate-900 border-l border-slate-800 p-6 overflow-y-auto"
            >

              {/* HEADER */}

              <div className="flex items-center justify-between mb-8">

                <h2 className="text-3xl font-bold text-white">

                  Filters

                </h2>

                <button
                  onClick={() =>
                    setOpenFilter(
                      false
                    )
                  }
                  className="bg-slate-800 hover:bg-slate-700 transition w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                >

                  <FaTimes />

                </button>

              </div>

              {/* CASE TYPES */}

              <div>

                <h3 className="text-xl font-semibold text-white mb-5">

                  Case Category

                </h3>

                <div className="flex flex-wrap gap-3">

                  {caseTypes.map(
                    (type) => (

                      <button
                        key={type}
                        onClick={() =>
                          setSelectedCase(
                            type
                          )
                        }
                        className={`px-5 py-3 rounded-2xl transition ${
                          selectedCase ===
                          type
                            ? "bg-sky-500 text-white"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >

                        {type}

                      </button>

                    )
                  )}

                </div>

              </div>

              {/* REGION */}

              <div className="mt-10">

                <h3 className="text-xl font-semibold text-white mb-5">

                  Region

                </h3>

                <div className="flex flex-wrap gap-3">

                  {regions.map(
                    (region) => (

                      <button
                        key={region}
                        onClick={() =>
                          setSelectedRegion(
                            region
                          )
                        }
                        className={`px-5 py-3 rounded-2xl transition ${
                          selectedRegion ===
                          region
                            ? "bg-green-500 text-white"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >

                        {region}

                      </button>

                    )
                  )}

                </div>

              </div>

              {/* APPLY */}

              <button
                onClick={() =>
                  setOpenFilter(
                    false
                  )
                }
                className="w-full mt-12 bg-sky-500 hover:bg-sky-600 transition p-5 rounded-2xl font-bold text-lg text-white"
              >

                Apply Filters

              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );
}

export default TopBar;