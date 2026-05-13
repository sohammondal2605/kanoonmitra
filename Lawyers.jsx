import {
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaSearch,
  FaStar,
  FaMapMarkerAlt,
} from "react-icons/fa";

import BottomNavbar from "../components/BottomNavbar";

import {
  useConnection,
} from "../context/ConnectionContext";

function Lawyers() {

  const [search, setSearch] =
    useState("");

  // CONNECTION CONTEXT

  const {
    connections,
    sendRequest,
  } = useConnection();

  // DEMO CUSTOMER ID
  // later from auth system

  const customerId = 101;

  // DEMO LAWYERS

  const lawyers = [

    {
      id: 1,
      name: "Advocate Priya Sharma",
      field: "Criminal Lawyer",
      experience: "8 Years",
      rating: 4.9,
      charge: 499,
      region: "Delhi",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b293f",
    },

    {
      id: 2,
      name: "Advocate Arjun Rao",
      field: "Cyber Crime Specialist",
      experience: "5 Years",
      rating: 4.7,
      charge: 399,
      region: "Bangalore",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },

    {
      id: 3,
      name: "Advocate Neha Kapoor",
      field: "Property Dispute Expert",
      experience: "11 Years",
      rating: 5.0,
      charge: 699,
      region: "Mumbai",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    },

  ];

  // FILTER

  const filteredLawyers =
    lawyers.filter((lawyer) =>
      lawyer.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="min-h-screen bg-slate-950 text-white pb-32">

      {/* TOP */}

      <div className="sticky top-0 z-40 bg-slate-950 border-b border-slate-800 p-4">

        <h1 className="text-3xl font-bold">

          Find Lawyers

        </h1>

        <p className="text-slate-400 mt-1">

          Connect with verified legal professionals

        </p>

        {/* SEARCH */}

        <div className="mt-5 relative">

          <FaSearch className="absolute top-4 left-4 text-slate-400" />

          <input
            type="text"
            placeholder="Search lawyers..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full bg-slate-900 border border-slate-700 pl-12 pr-4 py-4 rounded-2xl outline-none"
          />

        </div>

      </div>

      {/* LAWYERS */}

      <div className="p-4 space-y-5">

        {filteredLawyers.map(
          (lawyer) => {

            // FIND REQUEST

            const existingRequest =
              connections.find(
                (c) =>
                  c.lawyerId ===
                    lawyer.id &&
                  c.customerId ===
                    customerId
              );

            return (

              <motion.div
                key={lawyer.id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
              >

                {/* IMAGE */}

                <img
                  src={lawyer.image}
                  alt=""
                  className="w-full h-56 object-cover"
                />

                {/* INFO */}

                <div className="p-5">

                  <div className="flex items-center justify-between">

                    <div>

                      <h2 className="text-2xl font-bold">

                        {lawyer.name}

                      </h2>

                      <p className="text-slate-400 mt-1">

                        {lawyer.field}

                      </p>

                    </div>

                    <div className="bg-sky-500 px-4 py-2 rounded-2xl flex items-center gap-2">

                      <FaStar />

                      {lawyer.rating}

                    </div>

                  </div>

                  {/* DETAILS */}

                  <div className="mt-5 space-y-2 text-slate-300">

                    <p>

                      Experience:
                      {" "}
                      {lawyer.experience}

                    </p>

                    <p className="flex items-center gap-2">

                      <FaMapMarkerAlt />

                      {lawyer.region}

                    </p>

                  </div>

                  {/* CHARGE */}

                  <div className="mt-6 flex items-center justify-between">

                    <div>

                      <p className="text-slate-400 text-sm">

                        Consultation Charge

                      </p>

                      <h3 className="text-3xl font-bold text-sky-400">

                        ₹{lawyer.charge}

                      </h3>

                    </div>

                    {/* BUTTON */}

                    {!existingRequest ? (

                      <button
                        onClick={() =>
                          sendRequest(
                            lawyer.id,
                            customerId
                          )
                        }
                        className="bg-sky-500 hover:bg-sky-600 transition px-6 py-4 rounded-2xl font-bold"
                      >

                        Connect

                      </button>

                    ) : (

                      <div className="bg-slate-800 px-5 py-4 rounded-2xl font-semibold">

                        {existingRequest.status ===
                          "pending" &&
                          "Request Sent"}

                        {existingRequest.status ===
                          "accepted" &&
                          "Payment Pending"}

                        {existingRequest.status ===
                          "paid" &&
                          "Chat Unlocked"}

                        {existingRequest.status ===
                          "rejected" &&
                          "Rejected"}

                      </div>

                    )}

                  </div>

                </div>

              </motion.div>

            );
          }
        )}

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Lawyers;