import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import {
  useRole,
} from "../context/RoleContext";

export default function LawyerSignup() {

  const navigate = useNavigate();

  const { setRole } = useRole();

  // REGISTER

  const handleRegister = () => {

    // SAVE ROLE

    setRole("lawyer");

    // OPTIONAL LOCAL STORAGE

    localStorage.setItem(
      "kanoonRole",
      "lawyer"
    );

    navigate("/home");

  };

  return (

    <div className="min-h-screen bg-slate-950 text-white p-5 flex items-center justify-center">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl"
      >

        {/* HEADER */}

        <h1 className="text-4xl font-bold mb-2">

          Lawyer Registration

        </h1>

        <p className="text-slate-400 mb-8">

          Create your verified KanoonMitra lawyer profile

        </p>

        {/* FORM */}

        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Full Name"
            className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

          <input
            type="number"
            placeholder="Age"
            className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

          <input
            type="number"
            placeholder="Cases Won Earlier"
            className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

          <input
            type="number"
            placeholder="Charges Per Minute (₹)"
            className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

        </div>

        {/* DOCUMENTS */}

        <div className="mt-8">

          <h2 className="text-2xl font-semibold mb-5">

            Upload Verification Documents

          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="bg-slate-800 p-5 rounded-2xl">

              <p className="mb-3 text-lg">

                10th / 12th Marksheet

              </p>

              <input
                type="file"
                className="w-full"
              />

            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">

              <p className="mb-3 text-lg">

                Graduation Certificate

              </p>

              <input
                type="file"
                className="w-full"
              />

            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">

              <p className="mb-3 text-lg">

                LLB Certificate

              </p>

              <input
                type="file"
                className="w-full"
              />

            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">

              <p className="mb-3 text-lg">

                Address Proof

              </p>

              <input
                type="file"
                className="w-full"
              />

            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">

              <p className="mb-3 text-lg">

                Character Certificate

              </p>

              <input
                type="file"
                className="w-full"
              />

            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">

              <p className="mb-3 text-lg">

                Profile Photo

              </p>

              <input
                type="file"
                className="w-full"
              />

            </div>

          </div>

        </div>

        {/* PAYMENT */}

        <div className="mt-8 bg-slate-800 p-5 rounded-2xl">

          <h2 className="text-2xl font-semibold mb-4">

            Payment Connection

          </h2>

          <input
            type="text"
            placeholder="Google Pay / Bank Details"
            className="bg-slate-700 w-full p-4 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
          />

        </div>

        {/* BUTTONS */}

        <div className="mt-8 flex gap-5 flex-wrap">

          {/* REGISTER */}

          <button
            onClick={handleRegister}
            className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl font-bold transition duration-300"
          >

            Register as Lawyer

          </button>

          {/* GOOGLE */}

          <button
            className="bg-slate-700 hover:bg-slate-600 px-8 py-4 rounded-xl font-bold transition duration-300"
          >

            Login with Google

          </button>

        </div>

      </motion.div>

    </div>
  );
}