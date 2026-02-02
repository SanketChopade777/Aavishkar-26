import React from "react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-avishkar-dark/95 backdrop-blur-md border-b border-blue-900/30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-14 bg-gradient-to-br from-avishkar-blue to-blue-900 rounded-lg flex items-center justify-center">
              {/* <span className="text-white font-bold text-xl">A</span> */}
              <img src="images/icon.png" alt="" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">Aavishkar'26</h1>
              <p className="text-sm text-gray-400">
                Government College of Engineering, Karad
              </p>
            </div>
          </div>

          <nav className="mt-4 md:mt-0">
            <ul className="flex flex-wrap justify-center gap-6">
              <li>
                <a
                  href="#home"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Schedule
                </a>
              </li>
              <li>
                <a
                  href="#rulebooks"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Rulebooks
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <button className="mt-4 md:mt-0 btn-primary">Register Now</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
