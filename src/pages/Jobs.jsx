const Jobs = () => {
  const jobs = [
    {
      title: "💻 Frontend Developer",
      company: "TechSpark",
      description:
        "TechSpark is a fast-growing product company building next-gen UI platforms. We’re looking for a creative React.js developer who can translate high-fidelity designs into smooth, accessible interfaces.",
    },
    {
      title: "🧠 Backend Developer",
      company: "NodeNest",
      description:
        "NodeNest builds scalable backend architectures. We're hiring skilled Node.js developers to create high-performance APIs, implement authentication flows, and optimize MongoDB databases.",
    },
    {
      title: "🌐 Full Stack Engineer",
      company: "DevBridge",
      description:
        "DevBridge delivers full-stack digital solutions. Work on real-time apps using React.js & Node.js, take ownership of modules, write reusable code, and deploy independently.",
    },
    {
      title: "🎨 UI/UX Designer",
      company: "PixelCraft",
      description:
        "PixelCraft is a design-first startup. We're looking for a designer to craft intuitive user journeys, interactive wireframes, and clean design systems for SaaS & eCommerce clients.",
    },
    {
      title: "🛠️ DevOps Engineer",
      company: "CloudLink",
      description:
        "CloudLink helps startups scale using modern DevOps. We're hiring DevOps engineers with Docker, Kubernetes, AWS, and CI/CD experience to automate, monitor, and secure deployments.",
    },
    {
      title: "🔍 Software Intern (Remote)",
      company: "CodeLaunch",
      description:
        "CodeLaunch is a remote ed-tech startup. Our 3-month paid internship lets you work on real projects, contribute to GitHub repos, and gain hands-on experience with senior devs.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-3 tracking-tight">
            🚀 Top Picks For You
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto">
            Explore curated job opportunities matching your skills and start
            taking your career to the next level.
          </p>
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-xl hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-2 hover:text-blue-400 transition-colors">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 rounded-md">
                    {job.company}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {job.description}
                </p>
              </div>

              {/* Action Button Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button className="w-full bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white font-medium py-2 px-4 rounded-lg border border-blue-500/30 hover:border-transparent transition-all duration-200 text-sm text-center">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
