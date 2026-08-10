import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api";

const Home = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await API.get("/posts");
        setPosts(res.data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      }
    };

    if (user) {
      fetchPosts();
    }
  }, [user]);

  const hardcodedPosts = [
    {
      id: "h1",
      name: "Priya Sharma",
      role: "Senior Developer",
      time: "2h ago",
      title: "Thoughts on the new Glassmorphism trends?",
      description:
        "I've been experimenting with deep layering and subtle radial gradients for our latest UI iteration. It's fascinating how a 40px backdrop blur combined with a 1px border can entirely change t...",
      tags: ["#Design", "#UI/UX"],
      likes: 24,
      comments: 5,
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    },
    {
      id: "h2",
      name: "Rajesh Kumar",
      role: "Product Manager",
      time: "5h ago",
      title: "Hiring: Lead Frontend Architect",
      description:
        "We are expanding our core platform team. Looking for someone deeply experienced in modern CSS (Tailwind) and robust state management. The role is remote-first but requires occasional travel to Bangalore. DM for details or share with your network!",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
      likes: 112,
      comments: 34,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    },
    {
      id: "h3",
      name: user ? `${user.name} (You)` : "Aakash (You)",
      time: "Just now",
      title: "Finally started watching Frieren!",
      description:
        "Taking a break from coding this weekend to catch up on some shows. The animation quality and pacing in Frieren: Beyond Journey's End is absolutely stellar. Any other recommendations for relaxing fantasy anime?",
      likes: 0,
      comments: 0,
      isUserPost: true,
      avatar: "/user-image.png",
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center bg-slate-950 text-slate-100 px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-3">
          Welcome to ConnectSphere
        </h1>
        <p className="text-lg text-slate-400 max-w-md mb-8">
          Please <span className="text-blue-400 font-semibold">Login</span> or{" "}
          <span className="text-cyan-400 font-semibold">Signup</span> to see and
          share posts with the community.
        </p>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl max-w-md w-full">
          <img
            src="/landing-illustration.png"
            alt="Landing Illustration"
            className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0b1320] text-slate-100 min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Profile Card */}
        <div className="md:col-span-3">
          <div className="bg-[#121c2d]/80 border border-slate-800/80 rounded-2xl p-6 shadow-2xl sticky top-6 text-center">
            <div className="relative inline-block mb-3">
              <img
                src="/user-image.png"
                alt="User Avatar"
                className="w-20 h-20 mx-auto rounded-full object-cover ring-2 ring-cyan-500/80 p-0.5 bg-slate-800"
              />
              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-cyan-400 rounded-full border-2 border-[#121c2d]"></span>
            </div>

            <h2 className="font-bold text-lg text-white tracking-tight">
              {user.name || "Aakash"}
            </h2>

            <p className="text-slate-400 text-xs flex items-center justify-center gap-1 mt-1">
              📍 {user.location || "Delhi"}
            </p>

            <p className="text-slate-400 text-xs italic mt-4 px-2">
              "{user.bio || "Anime Lover & Tech Enthusiast"}"
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-2 mt-6 pt-4 border-t border-slate-800/60 text-center">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Connections
                </p>
                <p className="text-base font-bold text-white mt-0.5">428</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Views
                </p>
                <p className="text-base font-bold text-white mt-0.5">1.2k</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Recent Posts Feed */}
        <div className="md:col-span-6 space-y-5">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-xl font-bold text-white">Recent Posts</h2>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Sort by:</span>
              <button className="bg-[#1c293d] border border-slate-700/80 text-white font-medium px-3 py-1 rounded-md text-xs">
                Latest
              </button>
            </div>
          </div>

          {/* Backend API Posts (if present) */}
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-[#121c2d]/80 border border-slate-800/80 rounded-2xl p-5 shadow-xl hover:border-slate-700/80 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                    {post.author?.name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {post.author?.name || "Unknown User"}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button className="text-slate-500 hover:text-slate-300">
                  •••
                </button>
              </div>

              <h3 className="text-base font-bold text-white mb-1.5">
                {post.title || "Untitled"}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 whitespace-pre-line">
                {post.description ||
                  post.content ||
                  "No description available."}
              </p>

              <div className="flex items-center gap-6 pt-2 border-t border-slate-800/50 text-slate-400 text-xs">
                <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                  👍 <span>0</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                  💬 <span>0 Comments</span>
                </button>
              </div>
            </div>
          ))}

          {/* Hardcoded/Featured Posts matching Screenshot Layout */}
          {hardcodedPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#121c2d]/80 border border-slate-800/80 rounded-2xl p-5 shadow-xl hover:border-slate-700/80 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt={post.name}
                    className="w-9 h-9 rounded-full object-cover bg-slate-800"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {post.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {post.role ? `${post.role} • ` : ""}
                      {post.time}
                    </p>
                  </div>
                </div>

                {post.isUserPost ? (
                  <button className="text-slate-500 hover:text-red-400 p-1 transition-colors">
                    🗑️
                  </button>
                ) : (
                  <button className="text-slate-500 hover:text-slate-300">
                    •••
                  </button>
                )}
              </div>

              <h3 className="text-base font-bold text-white mb-1.5">
                {post.title}
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-3">
                {post.description}
              </p>

              {/* Tag Pills */}
              {post.tags && (
                <div className="flex gap-2 mb-4">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Card Image */}
              {post.image && (
                <div className="rounded-xl overflow-hidden mb-4 border border-slate-800/80">
                  <img
                    src={post.image}
                    alt="Post attachment"
                    className="w-full h-52 object-cover"
                  />
                </div>
              )}

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-2 text-slate-400 text-xs">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                    👍 <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                    💬 <span>{post.comments} Comments</span>
                  </button>
                </div>
                {!post.isUserPost && (
                  <button className="hover:text-cyan-400 transition-colors">
                    ↗️
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Trending Topics Sidebar */}
        <div className="md:col-span-3">
          <div className="bg-[#121c2d]/80 border border-slate-800/80 rounded-2xl p-5 shadow-2xl sticky top-6">
            <h3 className="text-sm font-bold text-white mb-4">
              Trending Topics
            </h3>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-200 hover:text-cyan-400 cursor-pointer transition-colors">
                  #WebDevelopment
                </p>
                <p className="text-[10px] text-slate-500">1.2k posts</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-200 hover:text-cyan-400 cursor-pointer transition-colors">
                  #RemoteWork
                </p>
                <p className="text-[10px] text-slate-500">850 posts</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-200 hover:text-cyan-400 cursor-pointer transition-colors">
                  #AnimeLovers
                </p>
                <p className="text-[10px] text-slate-500">420 posts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
