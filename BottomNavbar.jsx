import {
  FaHome,
  FaUserTie,
  FaUser,
  FaWallet,
  FaDonate,
  FaUsers,
} from "react-icons/fa";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  useRole,
} from "../context/RoleContext";

function BottomNavbar() {

  const navigate = useNavigate();

  const location = useLocation();

  const { role } = useRole();

  // ACTIVE COLOR

  const activeClass = (path) => {

    return location.pathname === path
      ? "text-sky-400"
      : "text-slate-400";

  };

  return (

    <div className="fixed bottom-0 left-0 w-full bg-slate-950 border-t border-slate-800 z-50">

      <div className="flex items-center justify-around py-4">

        {/* HOME */}

        <button
          onClick={() => navigate("/home")}
          className={`flex flex-col items-center transition ${activeClass("/home")}`}
        >

          <FaHome size={22} />

          <span className="text-xs mt-1">
            Home
          </span>

        </button>

        {/* ROLE BASED */}

        {role === "customer" ? (

          <button
            onClick={() =>
              navigate("/lawyers")
            }
            className={`flex flex-col items-center transition ${activeClass("/lawyers")}`}
          >

            <FaUserTie size={22} />

            <span className="text-xs mt-1">
              Lawyers
            </span>

          </button>

        ) : (

          <button
            onClick={() =>
              navigate("/customers")
            }
            className={`flex flex-col items-center transition ${activeClass("/customers")}`}
          >

            <FaUsers size={22} />

            <span className="text-xs mt-1">
              Customers
            </span>

          </button>

        )}

        {/* PROFILE */}

        <button
          onClick={() => navigate("/profile")}
          className={`flex flex-col items-center transition ${activeClass("/profile")}`}
        >

          <FaUser size={22} />

          <span className="text-xs mt-1">
            Profile
          </span>

        </button>

        {/* SUBSCRIPTION */}

        <button
          onClick={() =>
            navigate("/subscription")
          }
          className={`flex flex-col items-center transition ${activeClass("/subscription")}`}
        >

          <FaWallet size={22} />

          <span className="text-xs mt-1">
            Subscription
          </span>

        </button>

        {/* DONATION */}

        <button
          onClick={() =>
            navigate("/donation")
          }
          className={`flex flex-col items-center transition ${activeClass("/donation")}`}
        >

          <FaDonate size={22} />

          <span className="text-xs mt-1">
            Donation
          </span>

        </button>

      </div>

    </div>
  );
}

export default BottomNavbar;