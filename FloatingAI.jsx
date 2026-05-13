import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
} from "react-icons/fa";

import {
  motion,
} from "framer-motion";

import {
  useState,
  useRef,
} from "react";

function FloatingAI() {

  // OPEN CLOSE

  const [open, setOpen] =
    useState(false);

  // CHAT

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([

      {
        sender: "ai",

        text:
          "Hello, I am KanoonMitra AI. Describe your legal issue.",
      },

    ]);

  // POSITION

  const constraintsRef =
    useRef(null);

  // SEND MESSAGE

  const sendMessage = () => {

    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const savedMessage =
      message;

    setMessage("");

    // FAKE AI REPLY

    setTimeout(() => {

      const aiReply = {
        sender: "ai",

        text:
          `AI Analysis: "${savedMessage}" may involve civil or criminal legal grounds. Evidence preservation is recommended.`,
      };

      setMessages((prev) => [
        ...prev,
        aiReply,
      ]);

    }, 1200);

  };

  return (

    <div
      ref={constraintsRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
    >

      {/* DRAGGABLE BUTTON */}

      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        whileTap={{
          scale: 1.1,
        }}
        className="absolute bottom-28 right-6 pointer-events-auto"
      >

        {/* BUTTON */}

        <button
          onClick={() =>
            setOpen(!open)
          }
          className="w-20 h-20 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 shadow-2xl flex items-center justify-center text-white text-3xl"
        >

          {open ? (
            <FaTimes />
          ) : (
            <FaRobot />
          )}

        </button>

        {/* CHAT BOX */}

        {open && (

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="absolute bottom-24 right-0 w-[360px] h-[560px] bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >

            {/* HEADER */}

            <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-5">

              <h2 className="text-2xl font-bold text-white">

                KanoonMitra AI

              </h2>

              <p className="text-slate-100 text-sm mt-1">

                Smart Legal Assistant

              </p>

            </div>

            {/* CHAT AREA */}

            <div className="flex-1 overflow-y-auto p-4 space-y-4">

              {messages.map(
                (
                  msg,
                  index
                ) => (

                  <div
                    key={index}
                    className={`flex ${
                      msg.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`max-w-[80%] px-5 py-4 rounded-3xl leading-7 ${
                        msg.sender === "user"
                          ? "bg-sky-500 text-white"
                          : "bg-slate-800 text-slate-200"
                      }`}
                    >

                      {msg.text}

                    </div>

                  </div>

                )
              )}

            </div>

            {/* INPUT */}

            <div className="p-4 border-t border-slate-800 flex gap-3 bg-slate-900">

              <input
                type="text"
                value={message}
                onChange={(e) =>
                  setMessage(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {

                  if (
                    e.key ===
                    "Enter"
                  ) {

                    sendMessage();

                  }

                }}
                placeholder="Ask legal question..."
                className="flex-1 bg-slate-800 rounded-2xl px-5 py-4 outline-none text-white"
              />

              <button
                onClick={sendMessage}
                className="bg-sky-500 hover:bg-sky-600 transition px-5 rounded-2xl flex items-center justify-center"
              >

                <FaPaperPlane />

              </button>

            </div>

          </motion.div>

        )}

      </motion.div>

    </div>
  );
}

export default FloatingAI;