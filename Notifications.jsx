import {
  motion,
} from "framer-motion";

import BottomNavbar from "../components/BottomNavbar";

import {
  FaHeart,
  FaCommentDots,
  FaUserPlus,
  FaRobot,
  FaDonate,
} from "react-icons/fa";

function Notifications() {

  // DEMO NOTIFICATIONS

  const notifications = [

    {
      id: 1,

      icon: <FaHeart />,

      color:
        "text-red-400",

      bg:
        "bg-red-500/20",

      title:
        "Your post received 24 new likes",

      time:
        "2 minutes ago",
    },

    {
      id: 2,

      icon:
        <FaCommentDots />,

      color:
        "text-sky-400",

      bg:
        "bg-sky-500/20",

      title:
        "Advocate Priya commented on your case",

      time:
        "12 minutes ago",
    },

    {
      id: 3,

      icon:
        <FaUserPlus />,

      color:
        "text-green-400",

      bg:
        "bg-green-500/20",

      title:
        "New lawyer connection request accepted",

      time:
        "1 hour ago",
    },

    {
      id: 4,

      icon:
        <FaRobot />,

      color:
        "text-purple-400",

      bg:
        "bg-purple-500/20",

      title:
        "AI generated legal roadmap for your property case",

      time:
        "3 hours ago",
    },

    {
      id: 5,

      icon:
        <FaDonate />,

      color:
        "text-yellow-400",

      bg:
        "bg-yellow-500/20",

      title:
        "You received ₹500 donation support",

      time:
        "Yesterday",
    },

  ];

  return (

    <div className="bg-slate-950 min-h-screen text-white pb-32">

      {/* HEADER */}

      <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800">

        <div className="max-w-5xl mx-auto p-5">

          <h1 className="text-4xl font-bold">

            Notifications

          </h1>

          <p className="text-slate-400 mt-2">

            Stay updated with legal activities and AI insights

          </p>

        </div>

      </div>

      {/* NOTIFICATIONS */}

      <div className="max-w-5xl mx-auto p-5 space-y-5">

        {notifications.map(
          (
            notification
          ) => (

            <motion.div
              key={
                notification.id
              }

              initial={{
                opacity: 0,
                y: 20,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              whileHover={{
                scale: 1.01,
              }}

              className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-start gap-5"
            >

              {/* ICON */}

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${notification.bg} ${notification.color}`}
              >

                {
                  notification.icon
                }

              </div>

              {/* CONTENT */}

              <div className="flex-1">

                <h2 className="text-xl font-semibold leading-8">

                  {
                    notification.title
                  }

                </h2>

                <p className="text-slate-400 mt-2">

                  {
                    notification.time
                  }

                </p>

              </div>

            </motion.div>

          )
        )}

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Notifications;