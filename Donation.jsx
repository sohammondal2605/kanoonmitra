import {
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaHandHoldingHeart,
  FaTrophy,
  FaDonate,
  FaCrown,
  FaPlus,
} from "react-icons/fa";

import BottomNavbar from "../components/BottomNavbar";

function Donation() {

  // DEMO ROLE
  // later from auth

  const role = "Customer";

  // DONATION REQUESTS

  const [requests, setRequests] =
    useState([

      {
        id: 1,

        name: "Rahul Verma",

        reason:
          "Need financial help for property dispute legal documentation.",

        amount: "₹1000",

        raised: "₹450",

        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      },

      {
        id: 2,

        name: "Sneha Kapoor",

        reason:
          "Need support for cyber fraud case legal expenses.",

        amount: "₹2500",

        raised: "₹900",

        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b293f",
      },

    ]);

  // FORM STATES

  const [showForm, setShowForm] =
    useState(false);

  const [name, setName] =
    useState("");

  const [reason, setReason] =
    useState("");

  const [amount, setAmount] =
    useState("");

  // CREATE REQUEST

  const createRequest = () => {

    if (
      !name ||
      !reason ||
      !amount
    )
      return;

    const newRequest = {

      id: Date.now(),

      name,

      reason,

      amount: `₹${amount}`,

      raised: "₹0",

      image:
        "https://i.pravatar.cc/300",
    };

    setRequests([
      newRequest,
      ...requests,
    ]);

    setName("");

    setReason("");

    setAmount("");

    setShowForm(false);

  };

  // TOP DONORS

  const topDonors = [

    {
      name: "Advocate Priya",

      amount: "₹12,000",
    },

    {
      name: "Arjun Rao",

      amount: "₹8,500",
    },

    {
      name: "Rahul Sharma",

      amount: "₹6,200",
    },

  ];

  return (

    <div className="min-h-screen bg-slate-950 text-white pb-32">

      {/* TOP */}

      <div className="sticky top-0 z-40 bg-slate-950 border-b border-slate-800 p-5">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-4xl font-bold">

              Donation Hub

            </h1>

            <p className="text-slate-400 mt-2">

              Help people fight for justice

            </p>

          </div>

          {/* ADD BUTTON */}

          {role === "Customer" && (

            <button
              onClick={() =>
                setShowForm(
                  !showForm
                )
              }
              className="bg-sky-500 hover:bg-sky-600 transition w-14 h-14 rounded-2xl flex items-center justify-center text-xl"
            >

              <FaPlus />

            </button>

          )}

        </div>

      </div>

      <div className="max-w-6xl mx-auto p-5">

        {/* CREATE FORM */}

        {showForm && (

          <motion.div
            initial={{
              opacity: 0,
              y: -30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8"
          >

            <h2 className="text-3xl font-bold mb-6">

              Create Donation Request

            </h2>

            <div className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full bg-slate-800 p-4 rounded-2xl outline-none"
              />

              <textarea
                placeholder="Explain your legal issue..."
                rows="5"
                value={reason}
                onChange={(e) =>
                  setReason(
                    e.target.value
                  )
                }
                className="w-full bg-slate-800 p-4 rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Required Amount"
                value={amount}
                onChange={(e) =>
                  setAmount(
                    e.target.value
                  )
                }
                className="w-full bg-slate-800 p-4 rounded-2xl outline-none"
              />

              <button
                onClick={
                  createRequest
                }
                className="w-full bg-sky-500 hover:bg-sky-600 transition p-4 rounded-2xl font-bold"
              >

                Submit Request

              </button>

            </div>

          </motion.div>

        )}

        {/* LEADERBOARD */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8">

          <div className="flex items-center gap-4 mb-8">

            <FaCrown className="text-yellow-400 text-4xl" />

            <div>

              <h2 className="text-3xl font-bold">

                Monthly Top Donors

              </h2>

              <p className="text-slate-400">

                Resets every month

              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {topDonors.map(
              (donor, index) => (

                <motion.div
                  whileHover={{
                    y: -5,
                  }}
                  key={index}
                  className="bg-slate-800 rounded-3xl p-6"
                >

                  <FaTrophy className="text-yellow-400 text-4xl mb-5" />

                  <h3 className="text-2xl font-bold">

                    #{index + 1}

                  </h3>

                  <p className="text-slate-300 mt-3">

                    {donor.name}

                  </p>

                  <p className="text-green-400 text-3xl font-bold mt-5">

                    {donor.amount}

                  </p>

                </motion.div>

              )
            )}

          </div>

        </div>

        {/* REQUESTS */}

        <div className="grid lg:grid-cols-2 gap-8">

          {requests.map(
            (request) => (

              <motion.div
                whileHover={{
                  y: -6,
                }}
                key={request.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
              >

                {/* IMAGE */}

                <img
                  src={request.image}
                  alt=""
                  className="w-full h-60 object-cover"
                />

                {/* CONTENT */}

                <div className="p-6">

                  <div className="flex items-center justify-between flex-wrap gap-4">

                    <h2 className="text-3xl font-bold">

                      {request.name}

                    </h2>

                    <div className="bg-slate-800 px-5 py-3 rounded-2xl font-bold">

                      {request.amount}

                    </div>

                  </div>

                  <p className="text-slate-400 leading-8 mt-5">

                    {request.reason}

                  </p>

                  {/* PROGRESS */}

                  <div className="mt-6">

                    <div className="flex justify-between mb-3">

                      <span className="text-slate-400">

                        Raised

                      </span>

                      <span className="font-bold text-green-400">

                        {request.raised}

                      </span>

                    </div>

                    <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden">

                      <div className="h-full w-[45%] bg-green-400 rounded-full" />

                    </div>

                  </div>

                  {/* DONATE */}

                  <button className="mt-7 w-full bg-sky-500 hover:bg-sky-600 transition p-4 rounded-2xl font-bold flex items-center justify-center gap-3">

                    <FaDonate />

                    Donate Now

                  </button>

                </div>

              </motion.div>

            )
          )}

        </div>

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Donation;