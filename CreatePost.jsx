import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  FaPlus,
  FaTimes,
  FaImage,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

import { usePosts } from "../context/PostContext";

function CreatePost() {

  const [open, setOpen] =
    useState(false);

  const [text, setText] =
    useState("");

  const [image, setImage] =
    useState(null);

  const [tag, setTag] =
    useState("");

  const [solved, setSolved] =
    useState(false);

  const { posts, setPosts } =
    usePosts();

  // IMAGE

  const handleImage = (e) => {

    const file =
      e.target.files[0];

    if (file) {

      const imageUrl =
        URL.createObjectURL(file);

      setImage(imageUrl);

    }

  };

  // POST

  const handlePost = () => {

    if (!text && !image)
      return;

    const newPost = {

      name: "Demo User",

      role: "Community Member",

      text,

      image,

      solved,

      tag:
        tag || "General",

    };

    setPosts([
      newPost,
      ...posts,
    ]);

    // RESET

    setText("");

    setImage(null);

    setTag("");

    setSolved(false);

    setOpen(false);

  };

  return (

    <>

      {/* FLOATING BUTTON */}

      <motion.button

        drag

        dragMomentum={false}

        whileHover={{
          scale: 1.1,
        }}

        whileTap={{
          scale: 0.9,
        }}

        onClick={() =>
          setOpen(true)
        }

        className="fixed bottom-28 left-5 z-[90] bg-sky-500 hover:bg-sky-600 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center"
      >

        <FaPlus
          size={26}
          color="white"
        />

      </motion.button>

      {/* MODAL */}

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}

            onClick={() =>
              setOpen(false)
            }

            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[120] flex items-end justify-center"
          >

            {/* BOTTOM SHEET */}

            <motion.div
              initial={{
                y: "100%",
              }}
              animate={{
                y: 0,
              }}
              exit={{
                y: "100%",
              }}

              transition={{
                duration: 0.3,
              }}

              onClick={(e) =>
                e.stopPropagation()
              }

              className="w-full max-w-xl bg-slate-900 rounded-t-[30px] border border-slate-700 h-[80vh] overflow-hidden flex flex-col"
            >

              {/* HEADER */}

              <div className="flex items-center justify-between p-5 border-b border-slate-700">

                <h2 className="text-2xl font-bold text-white">

                  Create Post

                </h2>

                <button
                  onClick={() =>
                    setOpen(false)
                  }
                  className="bg-slate-800 hover:bg-slate-700 transition w-11 h-11 rounded-full flex items-center justify-center text-white flex-shrink-0"
                >

                  <FaTimes size={18} />

                </button>

              </div>

              {/* CONTENT */}

              <div className="flex-1 overflow-y-auto p-5">

                {/* TEXT */}

                <textarea
                  value={text}
                  onChange={(e) =>
                    setText(
                      e.target.value
                    )
                  }
                  placeholder="Describe your legal issue, solved case, legal guidance or discussion..."
                  className="w-full h-36 bg-slate-800 text-white p-4 rounded-2xl outline-none resize-none leading-7"
                />

                {/* TAG */}

                <div className="mt-5">

                  <input
                    type="text"
                    placeholder="Case Tag (Property, Criminal, Cyber Crime...)"
                    value={tag}
                    onChange={(e) =>
                      setTag(
                        e.target.value
                      )
                    }
                    className="w-full bg-slate-800 text-white p-4 rounded-2xl outline-none"
                  />

                </div>

                {/* STATUS */}

                <div className="mt-5 flex gap-4 flex-wrap">

                  {/* SOLVED */}

                  <button
                    onClick={() =>
                      setSolved(true)
                    }
                    className={`flex items-center gap-3 px-5 py-4 rounded-2xl transition ${
                      solved
                        ? "bg-green-500 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >

                    <FaCheckCircle />

                    Solved

                  </button>

                  {/* UNSOLVED */}

                  <button
                    onClick={() =>
                      setSolved(false)
                    }
                    className={`flex items-center gap-3 px-5 py-4 rounded-2xl transition ${
                      !solved
                        ? "bg-red-500 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >

                    <FaExclamationCircle />

                    Unsolved

                  </button>

                </div>

                {/* IMAGE */}

                <div className="mt-5">

                  <label className="bg-slate-800 hover:bg-slate-700 transition p-4 rounded-2xl flex items-center gap-3 cursor-pointer w-fit text-white">

                    <FaImage />

                    Upload Image

                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={
                        handleImage
                      }
                    />

                  </label>

                </div>

                {/* PREVIEW */}

                {image && (

                  <img
                    src={image}
                    alt=""
                    className="mt-5 rounded-3xl w-full max-h-[280px] object-cover border border-slate-700"
                  />

                )}

              </div>

              {/* FOOTER */}

              <div className="p-5 border-t border-slate-700">

                <button
                  onClick={handlePost}
                  className="w-full bg-sky-500 hover:bg-sky-600 transition p-4 rounded-2xl font-bold text-lg text-white"
                >

                  Publish Post

                </button>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </>

  );
}

export default CreatePost;