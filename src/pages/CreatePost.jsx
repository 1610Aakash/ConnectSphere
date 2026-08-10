import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      return alert("Please enter both title and description.");
    }

    try {
      await API.post("/posts", { title, description });
      navigate("/home");
    } catch (err) {
      console.error("Post creation failed:", err);
      alert("Failed to create post.");
    }
  };

  if (!user) {
    return (
      <div className="p-6 text-center text-lg font-medium min-h-screen flex items-center justify-center bg-slate-950 text-slate-300">
        Please log in to create a post.
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-8">
          Create a New Post
        </h2>

        {/* User Info Header */}
        <div className="mb-6 flex items-center gap-4 border-b border-slate-800/80 pb-4">
          <img
            src="/user-image.png"
            alt="User"
            className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/40 p-0.5 bg-slate-800"
          />
          <div>
            <p className="font-semibold text-base text-slate-200">
              {user.name}
            </p>
            <p className="text-xs text-slate-500">Posting publicly</p>
          </div>
        </div>

        {/* Title Field */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
            Title
          </label>
          <input
            type="text"
            className="w-full bg-slate-800/60 border border-slate-700/80 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Give your post a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Description Field */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
            Content
          </label>
          <textarea
            rows="5"
            className="w-full bg-slate-800/60 border border-slate-700/80 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            placeholder="Write your post description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg text-base transition-all duration-200 shadow-lg shadow-blue-600/25 active:scale-95"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
