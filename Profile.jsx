import BottomNavbar from "../components/BottomNavbar";

import {
  FaFire,
  FaTrophy,
  FaCoins,
  FaStar,
  FaMedal,
  FaCrown,
  FaWallet,
  FaEdit,
  FaChartLine,
  FaUsers,
} from "react-icons/fa";

import {
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  useWallet,
} from "../context/WalletContext";

function Profile() {

  // GLOBAL WALLET

  const {
    coins,
    setCoins,
    communityUnlocked,
  } = useWallet();

  // USER DATA

  const [claimed, setClaimed] =
    useState(false);

  const [name, setName] =
    useState("Demo User");

  const [editing, setEditing] =
    useState(false);

  const [profileImage, setProfileImage] =
    useState(
      "https://i.pravatar.cc/300"
    );

  // ROLE

  const role = "Lawyer";

  // STREAK DATA

  const streakDays = 21;

  // CLAIM REWARD

  const claimReward = () => {

    if (claimed) return;

    let reward = 0;

    // STREAK SYSTEM

    if (streakDays >= 28) {

      reward = 5;

    } else if (streakDays >= 21) {

      reward = 4;

    } else if (streakDays >= 14) {

      reward = 3;

    } else if (streakDays >= 7) {

      reward = 2;

    }

    // UPDATE GLOBAL WALLET

    setCoins((prev) => prev + reward);

    setClaimed(true);

  };

  // PROFILE IMAGE

  const handleImageUpload = (
    e
  ) => {

    const file =
      e.target.files[0];

    if (file) {

      const imageUrl =
        URL.createObjectURL(file);

      setProfileImage(imageUrl);

    }

  };

  // STREAK CALENDAR

  const days = Array.from(
    { length: 30 },
    (_, i) => i + 1
  );

  return (

    <div className="bg-slate-950 min-h-screen text-white pb-32">

      <div className="max-w-6xl mx-auto p-5">

        {/* PROFILE HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-gradient-to-r from-sky-500 to-cyan-500 rounded-3xl p-8 shadow-2xl mb-8 overflow-hidden"
        >

          <div className="flex flex-col md:flex-row items-center gap-8">

            {/* IMAGE */}

            <div className="relative">

              <img
                src={profileImage}
                alt=""
                className="w-36 h-36 rounded-full border-4 border-white object-cover"
              />

              {/* EDIT IMAGE */}

              <label className="absolute bottom-0 right-0 bg-slate-900 p-3 rounded-full cursor-pointer hover:scale-110 transition">

                <FaEdit />

                <input
                  type="file"
                  className="hidden"
                  onChange={
                    handleImageUpload
                  }
                />

              </label>

            </div>

            {/* INFO */}

            <div className="flex-1 w-full">

              {/* NAME */}

              {!editing ? (

                <div className="flex items-center gap-4 flex-wrap">

                  <h1 className="text-5xl font-bold">

                    {name}

                  </h1>

                  <button
                    onClick={() =>
                      setEditing(true)
                    }
                    className="bg-white/20 hover:bg-white/30 transition p-3 rounded-xl"
                  >

                    <FaEdit />

                  </button>

                </div>

              ) : (

                <div className="flex gap-3 flex-wrap">

                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                    className="bg-white/20 backdrop-blur-md p-4 rounded-2xl outline-none text-white w-full md:w-auto"
                  />

                  <button
                    onClick={() =>
                      setEditing(false)
                    }
                    className="bg-slate-900 px-6 py-3 rounded-2xl font-semibold"
                  >

                    Save

                  </button>

                </div>

              )}

              <p className="text-xl text-slate-100 mt-4 mb-6">

                KanoonMitra Premium Member

              </p>

              {/* BADGES */}

              <div className="flex flex-wrap gap-4">

                <div className="bg-white/20 px-5 py-3 rounded-2xl flex items-center gap-3">

                  <FaStar />

                  ⭐ 4.8 Rating

                </div>

                <div className="bg-white/20 px-5 py-3 rounded-2xl flex items-center gap-3">

                  <FaTrophy />

                  Gold Badge

                </div>

                <div className="bg-white/20 px-5 py-3 rounded-2xl flex items-center gap-3">

                  <FaCrown />

                  Top Contributor

                </div>

              </div>

            </div>

          </div>

        </motion.div>

        {/* STATS */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

          {/* WALLET */}

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
          >

            <div className="flex items-center gap-4 mb-4">

              <FaCoins
                className="text-yellow-400"
                size={30}
              />

              <h2 className="text-2xl font-bold">

                Wallet

              </h2>

            </div>

            <p className="text-5xl font-bold text-yellow-400">

              {coins}

            </p>

            <p className="text-slate-400 mt-3">

              Community coin balance

            </p>

          </motion.div>

          {/* STREAK */}

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
          >

            <div className="flex items-center gap-4 mb-4">

              <FaFire
                className="text-orange-500"
                size={30}
              />

              <h2 className="text-2xl font-bold">

                Streak

              </h2>

            </div>

            <p className="text-5xl font-bold text-orange-500">

              {streakDays}

            </p>

            <p className="text-slate-400 mt-3">

              1 missed day pauses streak

            </p>

          </motion.div>

          {/* AI RANK */}

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
          >

            <div className="flex items-center gap-4 mb-4">

              <FaMedal
                className="text-sky-400"
                size={30}
              />

              <h2 className="text-2xl font-bold">

                AI Rank

              </h2>

            </div>

            <p className="text-5xl font-bold text-sky-400">

              #27

            </p>

            <p className="text-slate-400 mt-3">

              AI legal contribution ranking

            </p>

          </motion.div>

          {/* HELPED */}

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
          >

            <div className="flex items-center gap-4 mb-4">

              <FaUsers
                className="text-green-400"
                size={30}
              />

              <h2 className="text-2xl font-bold">

                Helped

              </h2>

            </div>

            <p className="text-5xl font-bold text-green-400">

              89

            </p>

            <p className="text-slate-400 mt-3">

              Community members supported

            </p>

          </motion.div>

        </div>

        {/* LAWYER EARNINGS */}

        {role === "Lawyer" && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8"
          >

            {/* TOP */}

            <div className="flex items-center gap-4 mb-8">

              <FaWallet
                className="text-green-400"
                size={35}
              />

              <div>

                <h2 className="text-3xl font-bold">

                  Lawyer Earnings

                </h2>

                <p className="text-slate-400 mt-1">

                  Consultation wallet analytics

                </p>

              </div>

            </div>

            {/* GRID */}

            <div className="grid md:grid-cols-3 gap-6">

              {/* TOTAL EARNED */}

              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                className="bg-slate-800 rounded-3xl p-6"
              >

                <div className="flex items-center gap-4 mb-4">

                  <FaChartLine
                    className="text-green-400"
                    size={28}
                  />

                  <h3 className="text-2xl font-bold">

                    Total Earned

                  </h3>

                </div>

                <p className="text-5xl font-bold text-green-400">

                  ₹24,500

                </p>

                <p className="text-slate-400 mt-3">

                  Lifetime consultation income

                </p>

              </motion.div>

              {/* MONEY SPENT */}

              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                className="bg-slate-800 rounded-3xl p-6"
              >

                <div className="flex items-center gap-4 mb-4">

                  <FaCoins
                    className="text-red-400"
                    size={28}
                  />

                  <h3 className="text-2xl font-bold">

                    Money Spent

                  </h3>

                </div>

                <p className="text-5xl font-bold text-red-400">

                  ₹6,200

                </p>

                <p className="text-slate-400 mt-3">

                  Donations, transfers & withdrawals

                </p>

              </motion.div>

              {/* CURRENT BALANCE */}

              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                className="bg-slate-800 rounded-3xl p-6"
              >

                <div className="flex items-center gap-4 mb-4">

                  <FaWallet
                    className="text-sky-400"
                    size={28}
                  />

                  <h3 className="text-2xl font-bold">

                    Current Balance

                  </h3>

                </div>

                <p className="text-5xl font-bold text-sky-400">

                  ₹18,300

                </p>

                <p className="text-slate-400 mt-3">

                  Available account balance

                </p>

              </motion.div>

            </div>

          </motion.div>

        )}

        {/* COMMUNITY ACCESS */}

        <motion.div
          whileHover={{
            scale: 1.01,
          }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8"
        >

          <div className="flex items-center justify-between flex-wrap gap-5">

            <div>

              <h2 className="text-3xl font-bold mb-2">

                Community Feed Access

              </h2>

              <p className="text-slate-400 leading-7">

                First 10 days every month are free.
                Unlock the remaining month using 100 coins.

              </p>

            </div>

            <div
              className={`px-6 py-4 rounded-2xl font-bold text-lg ${
                communityUnlocked
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >

              {communityUnlocked
                ? "Unlocked"
                : "Locked"}

            </div>

          </div>

        </motion.div>

        {/* PREMIUM AI */}

        <motion.div
          whileHover={{
            scale: 1.01,
          }}
          className="bg-gradient-to-r from-sky-500/20 to-cyan-500/20 border border-sky-500/20 rounded-3xl p-8 mb-8"
        >

          <div className="flex items-center gap-5 mb-5">

            <FaCrown
              className="text-yellow-400"
              size={40}
            />

            <div>

              <h2 className="text-3xl font-bold">

                Premium AI Case Analysis

              </h2>

              <p className="text-slate-300 mt-2">

                Future advanced AI legal analysis feature

              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-3 gap-5">

            <div className="bg-slate-900/60 rounded-2xl p-5">

              <h3 className="text-xl font-bold mb-3">

                AI Section Detection

              </h3>

              <p className="text-slate-400">

                Detects IPC, CRPC & constitutional sections automatically.

              </p>

            </div>

            <div className="bg-slate-900/60 rounded-2xl p-5">

              <h3 className="text-xl font-bold mb-3">

                Case Outcome Prediction

              </h3>

              <p className="text-slate-400">

                AI predicts legal strengths and weaknesses.

              </p>

            </div>

            <div className="bg-slate-900/60 rounded-2xl p-5">

              <h3 className="text-xl font-bold mb-3">

                Smart Legal Drafts

              </h3>

              <p className="text-slate-400">

                Generate petitions, notices & legal summaries.

              </p>

            </div>

          </div>

        </motion.div>

        {/* VERIFICATION */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8">

          <div className="flex items-center justify-between flex-wrap gap-5">

            <div>

              <h2 className="text-3xl font-bold mb-2">

                Profile Verification

              </h2>

              <p className="text-slate-400">

                Verification system reserved for future rollout.

              </p>

            </div>

            <button
              className="bg-slate-800 hover:bg-slate-700 transition px-8 py-4 rounded-2xl font-bold"
            >

              Verify Profile

            </button>

          </div>

        </div>

        {/* STREAK CALENDAR */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8">

          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">

            <div>

              <h2 className="text-3xl font-bold mb-2">

                Monthly Streak

              </h2>

              <p className="text-slate-400">

                Miss 1 day = streak paused.
                Miss 2 days = reset.

              </p>

            </div>

            {/* CLAIM */}

            <button
              onClick={claimReward}
              disabled={claimed}
              className={`px-6 py-4 rounded-2xl font-semibold transition ${
                claimed
                  ? "bg-slate-700 cursor-not-allowed"
                  : "bg-sky-500 hover:bg-sky-600"
              }`}
            >

              {claimed
                ? "Reward Claimed"
                : "Claim Reward"}

            </button>

          </div>

          {/* DAYS */}

          <div className="grid grid-cols-5 md:grid-cols-10 gap-4">

            {days.map((day) => (

              <motion.div
                whileHover={{
                  scale: 1.08,
                }}
                key={day}
                className={`aspect-square rounded-2xl flex items-center justify-center font-bold text-lg ${
                  day <= streakDays
                    ? "bg-orange-500 text-white"
                    : "bg-slate-800 text-slate-500"
                }`}
              >

                {day}

              </motion.div>

            ))}

          </div>

        </div>

        {/* ACHIEVEMENTS */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-8">

            Achievements

          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* CARD */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="bg-slate-800 rounded-3xl p-6"
            >

              <FaTrophy
                className="text-yellow-400 mb-5"
                size={40}
              />

              <h3 className="text-2xl font-bold mb-3">

                Legal Warrior

              </h3>

              <p className="text-slate-400 leading-7">

                Completed 50 successful legal discussions.

              </p>

            </motion.div>

            {/* CARD */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="bg-slate-800 rounded-3xl p-6"
            >

              <FaFire
                className="text-orange-500 mb-5"
                size={40}
              />

              <h3 className="text-2xl font-bold mb-3">

                Consistency Master

              </h3>

              <p className="text-slate-400 leading-7">

                Maintained 21 days continuous activity streak.

              </p>

            </motion.div>

            {/* CARD */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="bg-slate-800 rounded-3xl p-6"
            >

              <FaCrown
                className="text-sky-400 mb-5"
                size={40}
              />

              <h3 className="text-2xl font-bold mb-3">

                Elite Contributor

              </h3>

              <p className="text-slate-400 leading-7">

                Ranked among top legal contributors this month.

              </p>

            </motion.div>

          </div>

        </div>

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Profile;