import React, { useEffect, useRef, useState } from "react";

const Hero = () => {
  const [text, setText] = useState("");
  const [fullText] = useState("Aavishkar'26");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prizeCount, setPrizeCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);
  const canvasRef = useRef(null);

  // Typing animation effect
  useEffect(() => {
    if (index < fullText.length && !isDeleting) {
      const timeout = setTimeout(() => {
        setText(fullText.substring(0, index + 1));
        setIndex(index + 1);
      }, 150);
      return () => clearTimeout(timeout);
    } else if (index === fullText.length && !isDeleting) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    } else if (isDeleting && index > 0) {
      const timeout = setTimeout(() => {
        setText(fullText.substring(0, index - 1));
        setIndex(index - 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else if (isDeleting && index === 0) {
      setIsDeleting(false);
    }
  }, [index, isDeleting, fullText]);

  // Counter animations
  useEffect(() => {
    const prizeTimer = setTimeout(() => {
      if (prizeCount < 120000) {
        setPrizeCount((prev) => Math.min(prev + 2400, 120000));
      }
    }, 20);

    const eventTimer = setTimeout(() => {
      if (eventCount < 20) {
        setEventCount((prev) => Math.min(prev + 1, 20));
      }
    }, 100);

    // Trigger fireworks after counters finish
    if (prizeCount >= 120000 && eventCount >= 20 && !showFireworks) {
      setShowFireworks(true);
    }

    return () => {
      clearTimeout(prizeTimer);
      clearTimeout(eventTimer);
    };
  }, [prizeCount, eventCount, showFireworks]);

  // Particle animation
  useEffect(() => {
    if (!showFireworks || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${Math.random() * 60 + 200}, 100%, 70%)`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.size > 0.2) this.size -= 0.01;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function createParticles() {
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].size <= 0.2) {
          particles.splice(i, 1);
          i--;
        }
      }
      if (particles.length < particleCount / 2) {
        createParticles();
      }
      requestAnimationFrame(animateParticles);
    }

    createParticles();
    animateParticles();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [showFireworks]);

  // Format number with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Background with poster image and gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/images/background.png)",
          // 'url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")', // Replace with your poster image URL
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-avishkar-dark via-avishkar-dark/95 to-avishkar-blue/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-avishkar-blue/20 via-transparent to-transparent"></div>

        {/* Animated grid background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(26,35,126,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(26,35,126,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"></div>
        </div>
      </div>

      {/* Particle canvas */}
      {showFireworks && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
        />
      )}

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 20}s`,
            }}
          />
        ))}
      </div>

      {/* Sparkle effect */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: "rgba(34, 211, 238, 0.5)",
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Animated header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-6 py-3 rounded-full mb-6 backdrop-blur-sm border border-cyan-500/30 animate-pulse">
              <span className="w-3 h-3 bg-cyan-400 rounded-full mr-3 animate-ping"></span>
              <span className="text-lg font-semibold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                National Level Technical Symposium
              </span>
            </div>

            <div className="relative mb-6">
              <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold mb-4 tracking-tighter">
                <span className="relative">
                  <span className="gradient-text animate-gradient bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-[length:200%_auto] bg-clip-text text-transparent">
                    {text}
                  </span>
                  <span className="inline-block w-1 h-16 md:h-24 bg-cyan-400 ml-2 animate-pulse"></span>
                </span>
              </h1>

              <div className="relative">
                <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                  Envision To Reality
                </h2>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-shimmer"></div>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
              Where innovation meets excellence. Join us for two days of
              groundbreaking
              <span className="text-cyan-300 font-semibold"> competitions</span>
              ,<span className="text-blue-300 font-semibold"> workshops</span>,
              and
              <span className="text-purple-300 font-semibold">
                {" "}
                networking
              </span>{" "}
              at GCE Karad.
            </p>

            {/* CTA Buttons with animation */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <a
                href="https://drive.google.com/file/d/1EXNFOxPb-eomN_oFPu5EI3I40YZccsGS/view?usp=sharing"
                // target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
                <button className="relative bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-10 py-4 rounded-xl text-lg font-bold hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30">
                  View All Events
                  <span className="ml-3 animate-bounce inline-block">🚀</span>
                </button>
              </a>

              <a
                href="https://drive.google.com/file/d/1S3S5YRK3NAlfAMb3TmapuC7lfv0yxPI-/view?usp=drive_link"
                // target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <button className="relative border-2 border-cyan-400 text-cyan-300 px-10 py-4 rounded-xl text-lg font-bold hover:bg-cyan-500/10 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 group-hover:border-cyan-300">
                  Download Brochure
                  <span className="ml-3 group-hover:animate-bounce inline-block">
                    📥
                  </span>
                </button>
              </a>
            </div>

            {/* Stats with animated counters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="group relative bg-gradient-to-br from-blue-900/40 to-cyan-900/30 p-8 rounded-2xl backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-500 hover:scale-105">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <div className="text-5xl font-bold gradient-text animate-count mb-2">
                    {formatNumber(prizeCount)}+
                  </div>
                  <div className="text-lg text-gray-300">Total Prize Pool</div>
                  <div className="mt-4 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-300 to-blue-300 transition-all duration-1000"
                      style={{ width: `${(prizeCount / 120000) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-blue-900/40 to-purple-900/30 p-8 rounded-2xl backdrop-blur-sm border border-blue-500/20 hover:border-blue-400/40 transition-all duration-500 hover:scale-105">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <div className="text-5xl font-bold gradient-text animate-count mb-2">
                    {eventCount}+
                  </div>
                  <div className="text-lg text-gray-300">Exciting Events</div>
                  <div className="mt-4 flex gap-2 justify-center">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-500 ${i * 4 < eventCount ? "bg-cyan-400" : "bg-gray-600"}`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-purple-900/40 to-pink-900/30 p-8 rounded-2xl backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-500 hover:scale-105">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <div className="text-5xl font-bold gradient-text mb-2">
                    17-18
                  </div>
                  <div className="text-lg text-gray-300">February 2026</div>
                  <div className="mt-4 text-sm text-cyan-300 animate-pulse">
                    <span className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-ping"></span>
                      Mark Your Calendars!
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="mt-16 flex justify-center">
              <div className="flex flex-col items-center animate-bounce">
                <span className="text-gray-400 mb-2">Explore Events</span>
                <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations to CSS */}
      <style jsx>{`
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        @keyframes count {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%) translateY(0) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(0) rotate(45deg);
          }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        .animate-count {
          animation: count 0.5s ease-out;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite linear;
        }
      `}</style>
    </section>
  );
};

export default Hero;
