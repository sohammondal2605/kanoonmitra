import { motion } from "framer-motion";

import {
  FaBalanceScale,
  FaUserTie,
  FaUsers,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import { useRole } from "../context/RoleContext";

function Login() {

  const navigate = useNavigate();

  const { setRole } = useRole();

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center p-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-5xl bg-slate-900/70 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2"
      >

        {/* LEFT */}

        <div className="p-10 flex flex-col justify-center bg-gradient-to-br from-sky-500 to-cyan-500">

          <div className="flex items-center gap-4 mb-8">

            <FaBalanceScale size={50} />

            <h1 className="text-5xl font-bold">
              KanoonMitra
            </h1>

          </div>

          <p className="text-xl leading-10 text-slate-100">

            AI-powered legal assistance platform connecting lawyers and customers through intelligent legal networking, AI guidance and justice accessibility.

          </p>

        </div>

        {/* RIGHT */}

        <div className="p-10 flex flex-col justify-center">

          <h2 className="text-4xl font-bold mb-4">

            Welcome

          </h2>

          <p className="text-slate-400 mb-10 leading-8">

            Choose how you want to continue into the platform.

          </p>

          {/* LAWYER */}

          <button
            onClick={() => {

              setRole("lawyer");

              navigate("/lawyer-signup");

            }}
            className="w-full bg-slate-800 hover:bg-sky-500 transition rounded-2xl p-6 mb-6 flex items-center gap-5"
          >

            <FaUserTie size={32} />

            <div className="text-left">

              <h3 className="text-2xl font-bold">
                Register as Lawyer
              </h3>

              <p className="text-slate-300 mt-1">
                Manage clients, solve cases and earn through consultations.
              </p>

            </div>

          </button>

          {/* CUSTOMER */}

          <button
            onClick={() => {

              setRole("customer");

              navigate("/customer-signup");

            }}
            className="w-full bg-slate-800 hover:bg-cyan-500 transition rounded-2xl p-6 flex items-center gap-5"
          >

            <FaUsers size={32} />

            <div className="text-left">

              <h3 className="text-2xl font-bold">
                Register as Customer
              </h3>

              <p className="text-slate-300 mt-1">
                Find lawyers, get legal help and connect with the community.
              </p>

            </div>

          </button>

        </div>

      </motion.div>

    </div>
  );
}

export default Login;