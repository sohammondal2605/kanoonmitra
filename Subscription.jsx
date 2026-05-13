import {
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaCoins,
  FaCrown,
  FaWallet,
  FaHistory,
  FaFire,
  FaCheckCircle,
} from "react-icons/fa";

import BottomNavbar from "../components/BottomNavbar";

function Subscription() {

  // USER COINS

  const [coins] =
    useState(230);

  // TRANSACTIONS

  const transactions = [

    {
      id: 1,
      type:
        "Subscription Purchase",
      amount: "+100 Coins",
      date:
        "12 May 2026",
    },

    {
      id: 2,
      type:
        "Daily Streak Reward",
      amount:
        "+4 Coins",
      date:
        "10 May 2026",
    },

    {
      id: 3,
      type:
        "Donation Support",
      amount:
        "-20 Coins",
      date:
        "08 May 2026",
    },

  ];

  // PLANS

  const plans = [

    {
      id: 1,
      coins: 100,
      duration: "1 Month",
      price: "₹49",
      popular: false,
    },

    {
      id: 2,
      coins: 200,
      duration: "2 Months",
      price: "₹149",
      popular: true,
    },

    {
      id: 3,
      coins: 600,
      duration: "6 Months",
      price: "₹359",
      popular: false,
    },

  ];

  return (

    <div className="min-h-screen bg-slate-950 text-white pb-32">

      {/* TOP */}

      <div className="sticky top-0 z-40 bg-slate-950 border-b border-slate-800 p-5">

        <h1 className="text-4xl font-bold">

          Subscription Hub

        </h1>

        <p className="text-slate-400 mt-2">

          Unlock premium KanoonMitra access

        </p>

      </div>

      <div className="max-w-6xl mx-auto p-5">

        {/* WALLET */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-gradient-to-r from-sky-500 to-cyan-500 rounded-3xl p-8 shadow-2xl mb-8"
        >

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            <div>

              <div className="flex items-center gap-4 mb-5">

                <FaWallet className="text-5xl" />

                <div>

                  <h2 className="text-3xl font-bold">

                    Coin Wallet

                  </h2>

                  <p className="text-slate-100">

                    Your premium access balance

                  </p>

                </div>

              </div>

              <h1 className="text-7xl font-bold">

                {coins}

              </h1>

            </div>

            <div className="bg-white/20 px-8 py-6 rounded-3xl">

              <div className="flex items-center gap-4">

                <FaCrown className="text-4xl" />

                <div>

                  <h3 className="text-2xl font-bold">

                    Premium Access

                  </h3>

                  <p className="text-slate-100">

                    Active Membership

                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

        {/* PLANS */}

        <div className="mb-10">

          <div className="flex items-center gap-4 mb-8">

            <FaCoins className="text-yellow-400 text-4xl" />

            <h2 className="text-4xl font-bold">

              Coin Plans

            </h2>

          </div>

          <div className="grid lg:grid-cols-3 gap-8">

            {plans.map((plan) => (

              <motion.div
                whileHover={{
                  y: -8,
                }}
                key={plan.id}
                className={`relative rounded-3xl p-8 border ${
                  plan.popular
                    ? "bg-sky-500 border-sky-400"
                    : "bg-slate-900 border-slate-800"
                }`}
              >

                {/* POPULAR */}

                {plan.popular && (

                  <div className="absolute top-5 right-5 bg-white text-sky-500 font-bold px-4 py-2 rounded-full text-sm">

                    MOST POPULAR

                  </div>

                )}

                <h3 className="text-3xl font-bold">

                  {plan.coins} Coins

                </h3>

                <p className="text-slate-200 mt-3">

                  {plan.duration}

                </p>

                <h1 className="text-6xl font-bold mt-8">

                  {plan.price}

                </h1>

                {/* FEATURES */}

                <div className="space-y-4 mt-8">

                  <div className="flex items-center gap-3">

                    <FaCheckCircle />

                    Unlimited feed access

                  </div>

                  <div className="flex items-center gap-3">

                    <FaCheckCircle />

                    Post & comment freely

                  </div>

                  <div className="flex items-center gap-3">

                    <FaCheckCircle />

                    AI legal assistance

                  </div>

                </div>

                {/* BUTTON */}

                <button className={`mt-10 w-full p-4 rounded-2xl font-bold transition ${
                  plan.popular
                    ? "bg-white text-sky-500 hover:bg-slate-100"
                    : "bg-sky-500 hover:bg-sky-600"
                }`}>

                  Buy Plan

                </button>

              </motion.div>

            ))}

          </div>

        </div>

        {/* STREAK REWARD */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-10">

          <div className="flex items-center gap-4 mb-6">

            <FaFire className="text-orange-400 text-4xl" />

            <div>

              <h2 className="text-3xl font-bold">

                Streak Rewards

              </h2>

              <p className="text-slate-400">

                Monthly cycle resets automatically

              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-slate-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold">

                7 Days

              </h3>

              <p className="text-orange-400 text-4xl font-bold mt-4">

                +2

              </p>

            </div>

            <div className="bg-slate-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold">

                14 Days

              </h3>

              <p className="text-orange-400 text-4xl font-bold mt-4">

                +3

              </p>

            </div>

            <div className="bg-slate-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold">

                21 Days

              </h3>

              <p className="text-orange-400 text-4xl font-bold mt-4">

                +4

              </p>

            </div>

            <div className="bg-slate-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold">

                28 Days

              </h3>

              <p className="text-orange-400 text-4xl font-bold mt-4">

                +5

              </p>

            </div>

          </div>

        </div>

        {/* HISTORY */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <FaHistory className="text-sky-400 text-4xl" />

            <div>

              <h2 className="text-3xl font-bold">

                Transaction History

              </h2>

              <p className="text-slate-400">

                Last 2 months activity

              </p>

            </div>

          </div>

          <div className="space-y-5">

            {transactions.map(
              (transaction) => (

                <motion.div
                  whileHover={{
                    scale: 1.01,
                  }}
                  key={transaction.id}
                  className="bg-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >

                  <div>

                    <h3 className="text-xl font-bold">

                      {transaction.type}

                    </h3>

                    <p className="text-slate-400 mt-2">

                      {transaction.date}

                    </p>

                  </div>

                  <div className="text-3xl font-bold text-sky-400">

                    {transaction.amount}

                  </div>

                </motion.div>

              )
            )}

          </div>

        </div>

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Subscription;