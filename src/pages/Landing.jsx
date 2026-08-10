import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Landing = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/home");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col items-center justify-between px-4 sm:px-6 py-8 relative overflow-hidden">
      {/* Background Ambient Glow Circles */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Hero & Content Container */}
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center z-10 w-full">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Connect.
          </span>{" "}
          Share. Grow.
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-slate-400 mb-8 max-w-2xl leading-relaxed">
          Join the exclusive network of forward-thinking professionals. Elevate
          your career trajectory in a premium, glass-crafted digital environment
          designed for meaningful connections.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-20">
          <button
            onClick={() => navigate("/register")}
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl text-base font-semibold shadow-lg shadow-blue-600/25 transition-all duration-200 active:scale-95"
            aria-label="Get Started"
          >
            Get Started Free
          </button>
          <button
            onClick={() => navigate("/login")}
            className="border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 px-8 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 active:scale-95"
            aria-label="Explore Features"
          >
            Explore Features
          </button>
        </div>

        {/* Why ConnectSphere Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Why ConnectSphere?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Tools engineered for the modern professional.
          </p>
        </div>

        {/* Platform Feature Cards */}
        <div className="grid sm:grid-cols-3 gap-6 w-full text-left mb-20">
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4 text-xl">
              💬
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Share Insights
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Publish articles, share daily updates, and engage in high-value
              industry discussions with peers.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 text-xl">
              ✨
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Expand Network
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Discover connections through advanced AI-driven recommendations
              tailored to your professional goals.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 text-xl">
              👤
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Custom Profile
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Showcase your achievements with a sleek, customizable portfolio
              designed to impress recruiters.
            </p>
          </div>
        </div>

        {/* Networking Image Banner Overlay Section */}
        <div className="w-full relative rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl mb-12 text-left group">
          <img
            src="/Networking.png"
            alt="The Future of Networking"
            className="w-full h-[280px] sm:h-[360px] md:h-[420px] object-cover filter brightness-[0.7] contrast-[1.05]"
          />
          {/* Subtle Dark Gradient Overlay to match target UI exactly */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

          {/* Text Overlay on top of the image */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              The Future of Networking
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Experience a fluid, intuitive interface that puts your career
              front and center.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
