import TopBar from "../components/TopBar";
import PostCard from "../components/PostCard";
import BottomNavbar from "../components/BottomNavbar";
import CreatePost from "../components/CreatePost";

import { useWallet } from "../context/WalletContext";
import { usePosts } from "../context/PostContext";

function Home() {

  // WALLET

  const {
    coins,
    communityUnlocked,
    unlockCommunity,
  } = useWallet();

  // POSTS

  const { posts } = usePosts();

  // DATE SYSTEM

  const currentDay =
    new Date().getDate();

  const freePeriod =
    currentDay <= 10;

  return (

    <div className="bg-slate-950 min-h-screen text-white pb-56 overflow-x-hidden">

      <TopBar />

      {/* CONTENT */}

      <div className="max-w-3xl mx-auto p-4 space-y-6">

        {/* HERO */}

        <div className="bg-gradient-to-r from-sky-500 to-cyan-500 rounded-3xl p-8 shadow-2xl">

          <h1 className="text-4xl font-bold mb-3">

            Welcome to KanoonMitra

          </h1>

          <p className="text-lg text-slate-100 leading-8">

            AI-powered legal assistance platform connecting
            lawyers and customers through smart justice networking.

          </p>

        </div>

        {/* TRENDING */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-3xl font-bold">

              Trending Cases

            </h2>

            <span className="text-sky-400">

              Live Discussions

            </span>

          </div>

          <div className="grid md:grid-cols-3 gap-4">

            {/* CARD */}

            <div className="bg-slate-800 rounded-2xl p-5 hover:scale-105 transition cursor-pointer">

              <div className="text-red-400 mb-3">

                #CriminalLaw

              </div>

              <h3 className="text-xl font-bold mb-3">

                Bail Delay Crisis

              </h3>

              <p className="text-slate-400">

                2.1k active discussions

              </p>

            </div>

            {/* CARD */}

            <div className="bg-slate-800 rounded-2xl p-5 hover:scale-105 transition cursor-pointer">

              <div className="text-cyan-400 mb-3">

                #PropertyDispute

              </div>

              <h3 className="text-xl font-bold mb-3">

                Ancestral Land Cases

              </h3>

              <p className="text-slate-400">

                4.3k active discussions

              </p>

            </div>

            {/* CARD */}

            <div className="bg-slate-800 rounded-2xl p-5 hover:scale-105 transition cursor-pointer">

              <div className="text-green-400 mb-3">

                #CyberCrime

              </div>

              <h3 className="text-xl font-bold mb-3">

                Online Fraud Evidence

              </h3>

              <p className="text-slate-400">

                1.8k active discussions

              </p>

            </div>

          </div>

        </div>

        {/* POSTS */}

        {(freePeriod || communityUnlocked) ? (

          <div className="space-y-8">

            {posts.map((post) => (

              <PostCard
                key={post.id}
                name={post.name}
                role={post.role}
                text={post.text}
                image={post.image}
                solved={post.solved}
                tag={post.tag}
              />

            ))}

          </div>

        ) : (

          <div className="relative min-h-[1400px]">

            {/* BLURRED POSTS */}

            <div className="space-y-8 blur-sm pointer-events-none select-none">

              {posts.map((post) => (

                <PostCard
                  key={post.id}
                  name={post.name}
                  role={post.role}
                  text={post.text}
                  image={post.image}
                  solved={post.solved}
                  tag={post.tag}
                />

              ))}

            </div>

            {/* LOCK SCREEN */}

            <div className="absolute inset-0 z-50 backdrop-blur-md bg-black/70 rounded-3xl overflow-y-auto">

              <div className="min-h-[1200px] flex flex-col items-center justify-center text-center px-6 py-24">

                <h2 className="text-5xl font-bold text-white mb-6 leading-tight">

                  🔒 Community Locked

                </h2>

                <p className="text-slate-300 max-w-2xl leading-9 text-xl mb-10">

                  Your 10 free community days are over.

                  Unlock unlimited monthly access to legal discussions,
                  AI-powered networking, comments,
                  likes, shares and premium case visibility
                  for only 100 coins.

                </p>

                {/* UNLOCK BUTTON */}

                <button
                  onClick={unlockCommunity}
                  className="bg-sky-500 hover:bg-sky-600 transition px-10 py-5 rounded-3xl text-2xl font-bold shadow-2xl mb-6"
                >

                  Unlock for 100 Coins

                </button>

                <p className="text-slate-400 text-lg mb-10">

                  Current Coins: {coins}

                </p>

                {/* EXTRA SPACE */}

                <div className="h-64" />

              </div>

            </div>

          </div>

        )}

      </div>

      {/* CREATE POST */}

      <CreatePost />

      <BottomNavbar />

    </div>

  );
}

export default Home;