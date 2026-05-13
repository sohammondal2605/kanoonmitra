import {
  FaHeart,
  FaRegHeart,
  FaComment,
  FaShare,
  FaBookmark,
  FaRegBookmark,
  FaPaperPlane,
  FaCoins,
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

function PostCard({
  name,
  role,
  text,
  image,
  solved,
  tag,
}) {

  // WALLET

  const {
    coins,
    setCoins,
  } = useWallet();

  // LIKE

  const [liked, setLiked] =
    useState(false);

  const [likes, setLikes] =
    useState(24);

  // BOOKMARK

  const [bookmarked, setBookmarked] =
    useState(false);

  // SHARE COUNT

  const [shares, setShares] =
    useState(3);

  // COMMENTS

  const [showComments, setShowComments] =
    useState(false);

  const [comment, setComment] =
    useState("");

  const [comments, setComments] =
    useState([

      {
        user:
          "Advocate Rahul",

        text:
          "Very informative legal strategy.",
      },

      {
        user:
          "Sneha Kapoor",

        text:
          "This case explanation helped me a lot.",
      },

    ]);

  // LIKE BUTTON

  const handleLike = () => {

    let updatedLikes = likes;

    if (liked) {

      updatedLikes = likes - 1;

      setLikes(updatedLikes);

    } else {

      updatedLikes = likes + 1;

      setLikes(updatedLikes);

      // EVERY 50 LIKES = +1 COIN

      if (updatedLikes % 50 === 0) {

        setCoins((prev) => prev + 1);

      }

    }

    setLiked(!liked);

  };

  // COMMENT BUTTON

  const handleComment = () => {

    if (
      comment.trim() === ""
    )
      return;

    setComments([

      ...comments,

      {
        user: "You",

        text: comment,
      },

    ]);

    setComment("");

  };

  // SHARE BUTTON

  const handleShare = () => {

    navigator.clipboard.writeText(
      "https://kanoonmitra.com/post-demo"
    );

    setShares((prev) => prev + 1);

    alert("Post link copied");

  };

  return (

    <motion.div
      whileHover={{
        y: -3,
      }}
      className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl"
    >

      {/* TOP */}

      <div className="p-5 flex items-center gap-4">

        <img
          src={image}
          alt=""
          className="w-14 h-14 rounded-full object-cover border border-slate-700"
        />

        <div>

          <h2 className="font-bold text-lg text-white">

            {name}

          </h2>

          <p className="text-slate-400 text-sm">

            {role}

          </p>

        </div>

        <div className="ml-auto">

          <div
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              solved
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >

            {solved
              ? "Solved"
              : "Unsolved"}

          </div>

        </div>

      </div>

      {/* POST IMAGE */}

      {image && (

        <img
          src={image}
          alt=""
          className="w-full h-[350px] object-cover"
        />

      )}

      {/* CONTENT */}

      <div className="p-5">

        {/* TAG + BOOKMARK */}

        <div className="mb-4 flex items-center justify-between">

          <span className="bg-sky-500/20 text-sky-400 px-4 py-2 rounded-xl text-sm">

            #{tag}

          </span>

          {/* BOOKMARK */}

          <button
            onClick={() =>
              setBookmarked(
                !bookmarked
              )
            }
            className="text-xl hover:scale-110 transition"
          >

            {bookmarked ? (

              <FaBookmark className="text-yellow-400" />

            ) : (

              <FaRegBookmark className="text-slate-400" />

            )}

          </button>

        </div>

        {/* TEXT */}

        <p className="text-slate-300 leading-8">

          {text}

        </p>

        {/* COIN REWARD */}

        <div className="mt-5 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4 flex items-center gap-3">

          <FaCoins className="text-yellow-400" />

          <p className="text-yellow-300 text-sm">

            Every 50 likes on this post rewards +1 wallet coin.

          </p>

        </div>

        {/* ACTIONS */}

        <div className="flex items-center gap-8 mt-6 flex-wrap">

          {/* LIKE */}

          <button
            onClick={handleLike}
            className="flex items-center gap-3 hover:scale-110 transition"
          >

            {liked ? (

              <FaHeart className="text-red-500 text-xl" />

            ) : (

              <FaRegHeart className="text-xl" />

            )}

            <span>{likes}</span>

          </button>

          {/* COMMENTS */}

          <button
            onClick={() =>
              setShowComments(
                !showComments
              )
            }
            className="flex items-center gap-3 hover:scale-110 transition"
          >

            <FaComment className="text-xl" />

            <span>
              {comments.length}
            </span>

          </button>

          {/* SHARE */}

          <button
            onClick={handleShare}
            className="flex items-center gap-3 hover:scale-110 transition"
          >

            <FaShare className="text-xl" />

            <span>{shares}</span>

          </button>

        </div>

        {/* COMMENTS SECTION */}

        {showComments && (

          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            className="mt-6 border-t border-slate-800 pt-6"
          >

            {/* COMMENT INPUT */}

            <div className="flex gap-3 mb-6">

              <input
                type="text"
                placeholder="Write a comment..."
                value={comment}
                onChange={(e) =>
                  setComment(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {

                  if (
                    e.key ===
                    "Enter"
                  ) {

                    handleComment();

                  }

                }}
                className="flex-1 bg-slate-800 rounded-2xl px-5 py-4 outline-none"
              />

              <button
                onClick={
                  handleComment
                }
                className="bg-sky-500 hover:bg-sky-600 px-5 rounded-2xl transition flex items-center justify-center"
              >

                <FaPaperPlane />

              </button>

            </div>

            {/* COMMENTS */}

            <div className="space-y-4 max-h-72 overflow-y-auto pr-2">

              {comments.map(
                (
                  item,
                  index
                ) => (

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    key={index}
                    className="bg-slate-800 p-4 rounded-2xl"
                  >

                    <h3 className="text-sky-400 font-semibold mb-2">

                      {item.user}

                    </h3>

                    <p className="text-slate-300 leading-7">

                      {item.text}

                    </p>

                  </motion.div>

                )
              )}

            </div>

          </motion.div>

        )}

      </div>

    </motion.div>
  );
}

export default PostCard;