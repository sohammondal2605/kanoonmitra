import {
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaPaperPlane,
  FaPhone,
  FaVideo,
  FaPaperclip,
  FaArrowLeft,
} from "react-icons/fa";

import {
  useNavigate,
} from "react-router-dom";

function Chat() {

  const navigate =
    useNavigate();

  // DEMO CHAT

  const [messages, setMessages] =
    useState([

      {
        id: 1,

        sender: "lawyer",

        text:
          "Hello, please explain your case issue.",

        time: "10:20 AM",
      },

      {
        id: 2,

        sender: "customer",

        text:
          "My ancestral land case is pending for 14 years.",

        time: "10:21 AM",
      },

      {
        id: 3,

        sender: "lawyer",

        text:
          "Please upload all ownership and inheritance documents.",

        time: "10:22 AM",
      },

    ]);

  // INPUT

  const [input, setInput] =
    useState("");

  // SEND MESSAGE

  const sendMessage = () => {

    if (!input.trim())
      return;

    const newMessage = {

      id: Date.now(),

      sender: "customer",

      text: input,

      time:
        new Date().toLocaleTimeString(
          [],
          {
            hour: "2-digit",
            minute: "2-digit",
          }
        ),
    };

    setMessages([
      ...messages,
      newMessage,
    ]);

    setInput("");

  };

  return (

    <div className="bg-slate-950 min-h-screen text-white flex flex-col">

      {/* TOPBAR */}

      <div className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 px-4 py-4 flex items-center justify-between">

        {/* LEFT */}

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              navigate(-1)
            }
            className="bg-slate-800 hover:bg-slate-700 transition p-3 rounded-xl"
          >

            <FaArrowLeft />

          </button>

          <img
            src="https://i.pravatar.cc/200"
            alt=""
            className="w-14 h-14 rounded-full object-cover"
          />

          <div>

            <h2 className="text-2xl font-bold">

              Advocate Priya

            </h2>

            <p className="text-green-400">

              ● Online

            </p>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          <button className="bg-slate-800 hover:bg-slate-700 transition p-4 rounded-2xl">

            <FaPhone />

          </button>

          <button className="bg-slate-800 hover:bg-slate-700 transition p-4 rounded-2xl">

            <FaVideo />

          </button>

        </div>

      </div>

      {/* CHAT AREA */}

      <div className="flex-1 overflow-y-auto p-5 space-y-5 pb-36">

        {messages.map(
          (message) => (

            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              key={message.id}
              className={`flex ${
                message.sender ===
                "customer"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[80%] md:max-w-[60%] rounded-3xl px-5 py-4 ${
                  message.sender ===
                  "customer"
                    ? "bg-sky-500"
                    : "bg-slate-800"
                }`}
              >

                <p className="text-lg leading-8">

                  {message.text}

                </p>

                <p className="text-sm mt-3 opacity-70">

                  {message.time}

                </p>

              </div>

            </motion.div>

          )
        )}

      </div>

      {/* INPUT */}

      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-4">

        <div className="max-w-5xl mx-auto flex items-center gap-4">

          {/* ATTACH */}

          <button className="bg-slate-800 hover:bg-slate-700 transition w-14 h-14 rounded-2xl flex items-center justify-center">

            <FaPaperclip />

          </button>

          {/* INPUT */}

          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) =>
              setInput(
                e.target.value
              )
            }
            onKeyDown={(e) => {

              if (
                e.key === "Enter"
              ) {

                sendMessage();

              }

            }}
            className="flex-1 bg-slate-800 p-4 rounded-2xl outline-none text-lg"
          />

          {/* SEND */}

          <button
            onClick={sendMessage}
            className="bg-sky-500 hover:bg-sky-600 transition w-14 h-14 rounded-2xl flex items-center justify-center"
          >

            <FaPaperPlane />

          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;