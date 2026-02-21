import React from "react";

const stats = [
  { number: "10K+", label: "Users Served", icon: "👥" },
  { number: "50K+", label: "Extensions Generated", icon: "</>" },
  { number: "< 30s", label: "Avg. Generation Time", icon: "⚡" },
  { number: "99.9%", label: "Success Rate", icon: "📈" },
];

const features = [
  {
    title: "Intuitive No-Code Builder",
    desc: "Design and build powerful browser extensions without writing a single line of code.",
  },
  {
    title: "Instant Deployment & Publishing",
    desc: "Launch your extension to users in minutes with automated packaging.",
  },
  {
    title: "AI-Powered Feature Suggestions",
    desc: "Receive intelligent recommendations to improve functionality and UX.",
  },
];

const tech = [
  {
    title: "AI-Powered Generation",
    desc: "Advanced language models generate clean, efficient extension code.",
  },
  {
    title: "Manifest V3 Compliant",
    desc: "All extensions follow the latest Chrome security standards.",
  },
  {
    title: "Instant Deployment",
    desc: "Download your extension as a ready-to-install ZIP file.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white px-6 md:px-16 py-16">
      
      {/* HERO */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-bold">
          About <span className="text-cyan-400">Extensio.ai</span>
        </h1>
        <p className="mt-6 text-gray-400 max-w-3xl mx-auto">
          We're revolutionizing Chrome Extension development by making it 
          accessible to everyone. No coding skills required — just describe 
          your idea, and our AI brings it to life.
        </p>
      </div>

      {/* MISSION + STATS */}
      <div className="grid md:grid-cols-2 gap-12 mb-24">
        
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-400 leading-relaxed">
            We believe great ideas shouldn't be limited by technical barriers. 
            Extensio.ai democratizes Chrome Extension development, empowering 
            creators, entrepreneurs, and businesses to build powerful browser 
            tools without writing code.
          </p>
          <p className="text-gray-400 leading-relaxed mt-4">
            Our AI-powered platform understands your requirements and generates 
            production-ready, Manifest V3 compliant extensions in seconds.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="border border-cyan-400/20 rounded-2xl p-6 bg-[#111827]"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <h3 className="text-xl font-bold">{stat.number}</h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div className="mb-24">
        <h2 className="text-3xl font-bold text-center mb-12">
          Service <span className="text-cyan-400">Features</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-[#111827] border border-cyan-400/10 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* TECHNOLOGY */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-12">
          Built on <span className="text-cyan-400">Modern Technology</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {tech.map((item, i) => (
            <div
              key={i}
              className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 
                         border border-cyan-400/20 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
