const Footer = () => {
  return (
    <footer className="bg-[#0b0f1a] border-t border-cyan-900 ">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-10 text-gray-400">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-cyan-400 text-black font-bold w-8 h-8 flex items-center justify-center rounded-lg">
              E
            </div>
            <span className="text-lg font-semibold text-white">
              Extensio.ai
            </span>
          </div>
          <p className="text-sm">
            Generate Chrome Extensions from text using AI. No coding required.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 cursor-pointer">About</li>
            <li className="hover:text-cyan-400 cursor-pointer">Generate Extension</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-cyan-400 cursor-pointer">Chrome Extensions Docs</li>
            <li className="text-cyan-400">Manifest V3 Guide</li>
            <li className="hover:text-cyan-400 cursor-pointer">API Documentation</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <p className="text-sm">contact@extensio.ai</p>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm py-4 border-t border-cyan-900">
        © 2026 Extensio.ai. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
