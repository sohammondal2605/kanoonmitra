import {
  motion,
} from "framer-motion";

import {
  FaCheck,
  FaTimes,
  FaMoneyBillWave,
} from "react-icons/fa";

import BottomNavbar from "../components/BottomNavbar";

import {
  useConnection,
} from "../context/ConnectionContext";

function Customers() {

  // CONNECTION CONTEXT

  const {
    connections,
    acceptRequest,
    rejectRequest,
    markPaid,
  } = useConnection();

  // DEMO LAWYER ID
  // later from auth

  const lawyerId = 1;

  // DEMO CUSTOMER DATABASE

  const customerDatabase = [

    {
      id: 101,
      name: "Rahul Verma",
      issue:
        "Property Dispute",
      budget: "₹3000",
      region: "Kolkata",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },

    {
      id: 102,
      name: "Sneha Kapoor",
      issue:
        "Cyber Fraud",
      budget: "₹2000",
      region: "Mumbai",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b293f",
    },

  ];

  // ONLY REQUESTS FOR THIS LAWYER

  const lawyerRequests =
    connections.filter(
      (c) =>
        c.lawyerId === lawyerId
    );

  return (

    <div className="min-h-screen bg-slate-950 text-white pb-32">

      {/* TOP */}

      <div className="sticky top-0 z-40 bg-slate-950 border-b border-slate-800 p-4">

        <h1 className="text-3xl font-bold">

          Customer Requests

        </h1>

        <p className="text-slate-400 mt-1">

          Manage incoming legal requests

        </p>

      </div>

      {/* REQUESTS */}

      <div className="p-4 space-y-5">

        {lawyerRequests.length ===
        0 ? (

          <div className="text-center mt-20 text-slate-500 text-xl">

            No requests yet

          </div>

        ) : (

          lawyerRequests.map(
            (request) => {

              const customer =
                customerDatabase.find(
                  (c) =>
                    c.id ===
                    request.customerId
                );

              if (!customer)
                return null;

              return (

                <motion.div
                  key={request.id}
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
                    src={customer.image}
                    alt=""
                    className="w-full h-56 object-cover"
                  />

                  {/* INFO */}

                  <div className="p-5">

                    <div className="flex items-center justify-between">

                      <div>

                        <h2 className="text-2xl font-bold">

                          {customer.name}

                        </h2>

                        <p className="text-sky-400 mt-1">

                          {customer.issue}

                        </p>

                      </div>

                      <div className="bg-slate-800 px-4 py-2 rounded-2xl">

                        {customer.budget}

                      </div>

                    </div>

                    {/* REGION */}

                    <p className="mt-4 text-slate-400">

                      Region:
                      {" "}
                      {customer.region}

                    </p>

                    {/* STATUS */}

                    <div className="mt-5">

                      <div className="bg-slate-800 px-5 py-3 rounded-2xl inline-block">

                        Status:
                        {" "}

                        <span className="font-bold text-sky-400">

                          {request.status}

                        </span>

                      </div>

                    </div>

                    {/* ACTIONS */}

                    <div className="mt-6 flex flex-wrap gap-4">

                      {/* ACCEPT */}

                      {request.status ===
                        "pending" && (

                        <button
                          onClick={() =>
                            acceptRequest(
                              request.id
                            )
                          }
                          className="flex-1 bg-sky-500 hover:bg-sky-600 transition p-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                        >

                          <FaCheck />

                          Accept

                        </button>

                      )}

                      {/* REJECT */}

                      {request.status ===
                        "pending" && (

                        <button
                          onClick={() =>
                            rejectRequest(
                              request.id
                            )
                          }
                          className="flex-1 bg-red-500 hover:bg-red-600 transition p-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                        >

                          <FaTimes />

                          Reject

                        </button>

                      )}

                      {/* PAYMENT */}

                      {request.status ===
                        "accepted" && (

                        <button
                          onClick={() =>
                            markPaid(
                              request.id
                            )
                          }
                          className="w-full bg-green-500 hover:bg-green-600 transition p-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                        >

                          <FaMoneyBillWave />

                          Simulate Payment

                        </button>

                      )}

                      {/* PAID */}

                      {request.status ===
                        "paid" && (

                        <div className="w-full bg-slate-800 text-green-400 font-bold p-4 rounded-2xl text-center">

                          Chat Unlocked

                        </div>

                      )}

                      {/* REJECTED */}

                      {request.status ===
                        "rejected" && (

                        <div className="w-full bg-slate-800 text-red-400 font-bold p-4 rounded-2xl text-center">

                          Request Rejected

                        </div>

                      )}

                    </div>

                  </div>

                </motion.div>

              );
            }
          )

        )}

      </div>

      <BottomNavbar />

    </div>
  );
}

export default Customers;