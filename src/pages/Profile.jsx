import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api";
import { FaPen, FaSave, FaTrash } from "react-icons/fa";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [editingBio, setEditingBio] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [bioInput, setBioInput] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const res = await api.get(`/posts/${user?._id}`);
        setPosts(res.data);
      } catch (err) {
        console.error("Failed to load posts:", err);
      }
    };

    if (user?._id) fetchUserPosts();
  }, [user]);

  const updateField = async (field, value) => {
    if (!value) return alert(`Please enter a ${field}.`);
    try {
      const res = await api.put("/auth/update-profile", { [field]: value });
      setUser(res.data);
      if (field === "bio") {
        setEditingBio(false);
        setBioInput("");
      } else if (field === "location") {
        setEditingLocation(false);
        setLocationInput("");
      }
    } catch (err) {
      console.error("Update failed:", err);
      alert("Update failed");
    }
  };

  const deletePost = async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed");
    }
  };

  if (!user) {
    return (
      <div className="p-6 bg-slate-950 min-h-screen flex items-center justify-center text-slate-300 text-lg font-medium">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Profile Header Card */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-600/20 to-cyan-600/20"></div>

          <div className="relative z-10">
            <img
              src="/user-image.png"
              alt="User Avatar"
              className="w-28 h-28 mx-auto rounded-full mb-3 object-cover ring-4 ring-slate-800 bg-slate-800 shadow-lg"
            />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              {user.name}
            </h2>

            {/* Bio Field */}
            <div className="mt-4 flex justify-center items-center">
              {editingBio ? (
                <div className="flex justify-center items-center gap-2">
                  <input
                    type="text"
                    value={bioInput}
                    onChange={(e) => setBioInput(e.target.value)}
                    className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-100 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button
                    onClick={() => updateField("bio", bioInput)}
                    className="text-white bg-emerald-600 hover:bg-emerald-500 p-2 rounded-lg transition-colors"
                    title="Save Bio"
                  >
                    <FaSave />
                  </button>
                </div>
              ) : user.bio ? (
                <div className="flex items-center gap-2 text-slate-300 bg-slate-800/60 px-4 py-1.5 rounded-full border border-slate-700/50">
                  <p className="text-sm">{user.bio}</p>
                  <FaPen
                    className="cursor-pointer text-slate-400 hover:text-blue-400 text-xs transition-colors"
                    onClick={() => {
                      setEditingBio(true);
                      setBioInput(user.bio);
                    }}
                  />
                </div>
              ) : (
                <div className="flex justify-center items-center gap-2">
                  <input
                    type="text"
                    placeholder="Add your bio"
                    value={bioInput}
                    onChange={(e) => setBioInput(e.target.value)}
                    className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button
                    onClick={() => updateField("bio", bioInput)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-all shadow-md shadow-blue-600/20"
                  >
                    Add Bio
                  </button>
                </div>
              )}
            </div>

            {/* Location Field */}
            <div className="mt-3 flex justify-center items-center">
              {editingLocation ? (
                <div className="flex justify-center items-center gap-2">
                  <input
                    type="text"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-100 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                  />
                  <button
                    onClick={() => updateField("location", locationInput)}
                    className="text-white bg-emerald-600 hover:bg-emerald-500 p-2 rounded-lg transition-colors"
                    title="Save Location"
                  >
                    <FaSave />
                  </button>
                </div>
              ) : user.location ? (
                <div className="flex items-center gap-2 text-cyan-400 bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-800/40 text-xs font-medium">
                  <p>📍 {user.location}</p>
                  <FaPen
                    className="cursor-pointer text-slate-400 hover:text-cyan-300 text-xs transition-colors"
                    onClick={() => {
                      setEditingLocation(true);
                      setLocationInput(user.location);
                    }}
                  />
                </div>
              ) : (
                <div className="flex justify-center items-center gap-2">
                  <input
                    type="text"
                    placeholder="Add location"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                  />
                  <button
                    onClick={() => updateField("location", locationInput)}
                    className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-all shadow-md shadow-cyan-600/20"
                  >
                    Add Location
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* User Posts Section */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            My Posts
          </h3>
          {posts.length > 0 ? (
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {posts.map((post) => (
                <div
                  key={post._id}
                  className="border border-slate-800 bg-slate-800/40 hover:bg-slate-800/70 hover:border-slate-700 p-5 rounded-xl shadow transition-all duration-200 relative flex flex-col justify-between group"
                >
                  <div>
                    <h4 className="text-lg font-bold text-blue-400 pr-12">
                      {post.title || "Untitled"}
                    </h4>
                    <p className="text-slate-300 mt-2 text-sm leading-relaxed whitespace-pre-line">
                      {post.description || post.content}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {new Date(post.createdAt).toLocaleString()}
                    </span>
                    <button
                      onClick={() => deletePost(post._id)}
                      className="bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/20 hover:border-transparent text-xs px-2.5 py-1 rounded-md transition-all flex items-center gap-1"
                    >
                      <FaTrash className="text-[10px]" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl">
              <p className="text-slate-400 text-sm">
                You haven’t created any posts yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
