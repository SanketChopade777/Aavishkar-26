import React, { useState } from "react";
import {
  FaTrophy,
  FaRupeeSign,
  FaPhoneAlt,
  FaCalendarAlt,
  FaUsers,
  FaArrowRight,
  FaExternalLinkAlt,
  FaRegClipboard,
  FaRegClock,
  FaCertificate,
  FaStar,
  FaLightbulb,
  FaRobot,
  FaLaptopCode,
  FaCogs,
  FaBolt,
  FaBuilding,
  FaGamepad,
  FaCamera,
  FaVolleyballBall,
  FaSearch,
  FaMicrochip,
  FaLeaf,
  FaInfoCircle,
  FaExclamationTriangle,
} from "react-icons/fa";
import { MdClose } from "react-icons/md";

const EventCard = ({ event, onRegister, onViewDetails }) => {
  const categoryColors = {
    open: "from-purple-600 to-pink-600",
    technical: "from-blue-600 to-cyan-600",
    "non-technical": "from-green-600 to-emerald-600",
  };

  const categoryText = {
    open: "Open Event",
    technical: "Technical",
    "non-technical": "Non-Technical",
  };

  // Get icon based on event name
  const getEventIcon = () => {
    const name = event.name.toLowerCase();
    if (name.includes("idea") || name.includes("call"))
      return <FaLightbulb className="text-yellow-400" />;
    if (name.includes("hire")) return <FaUsers className="text-green-400" />;
    if (name.includes("robo")) return <FaRobot className="text-red-400" />;
    if (name.includes("electro")) return <FaBolt className="text-yellow-500" />;
    if (name.includes("techno"))
      return <FaLaptopCode className="text-blue-400" />;
    if (name.includes("urja")) return <FaBolt className="text-yellow-400" />;
    if (name.includes("mecha")) return <FaCogs className="text-gray-400" />;
    if (name.includes("civista"))
      return <FaBuilding className="text-orange-400" />;
    if (name.includes("techtrail"))
      return <FaMicrochip className="text-purple-400" />;
    if (name.includes("murder")) return <FaSearch className="text-red-600" />;
    if (name.includes("cine")) return <FaCamera className="text-pink-400" />;
    if (name.includes("cricket"))
      return <FaVolleyballBall className="text-green-500" />;
    if (name.includes("ipl")) return <FaGamepad className="text-orange-500" />;
    if (name.includes("treasure"))
      return <FaSearch className="text-yellow-500" />;
    return <FaStar className="text-cyan-400" />;
  };

  return (
    <div className="group relative bg-gradient-to-br from-gray-900/80 to-avishkar-dark/90 backdrop-blur-sm border border-blue-800/30 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-blue-500/20">
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>

      {/* Ribbon for featured events */}
      {event.prize.includes("7000") && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10 flex items-center gap-1">
          <FaTrophy className="text-xs" /> Featured
        </div>
      )}

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span
              className={`px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r ${categoryColors[event.category]} text-white flex items-center gap-2 w-fit`}
            >
              {getEventIcon()}
              {categoryText[event.category]}
            </span>
            <h3 className="text-2xl font-bold mt-3 gradient-text flex items-center gap-2">
              {event.name}
              {event.posterLink ? (
                <FaExternalLinkAlt className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              ) : (
                <FaInfoCircle className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-blue-400" />
              )}
            </h3>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center gap-2">
              <FaTrophy />
              {event.prize}
            </div>
            <div className="text-sm text-gray-400">Total Prize</div>
          </div>
        </div>

        <p className="text-gray-300 mb-5 text-lg leading-relaxed border-l-4 border-cyan-500/30 pl-4">
          {event.desc}
        </p>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between text-base">
            <div className="flex items-center gap-2 text-gray-400">
              <FaRupeeSign className="text-green-400" />
              <span>Entry Fee</span>
            </div>
            <span className="font-bold text-white text-lg">{event.fee}</span>
          </div>
          <div className="flex items-center justify-between text-base">
            <div className="flex items-center gap-2 text-gray-400">
              <FaPhoneAlt className="text-blue-400" />
              <span>Contact</span>
            </div>
            <span className="font-mono text-cyan-300 bg-blue-900/30 px-3 py-1 rounded-lg">
              {event.phone}
            </span>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
            <FaRegClipboard className="text-cyan-400" />
            Event Rounds
          </h4>
          <div className="flex flex-wrap gap-2">
            {event.rounds.map((round, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-gradient-to-r from-blue-900/40 to-cyan-900/40 rounded-lg text-sm border border-blue-700/30 hover:border-cyan-500/50 transition-colors duration-300 flex items-center gap-2"
              >
                <FaRegClock className="text-xs text-cyan-400" />
                {round}
              </span>
            ))}
          </div>
        </div>

        {/* Link status indicator */}
        {/* <div className="mb-4">
          {(!event.registrationLink || !event.posterLink) && (
            <div className="flex items-center gap-2 text-amber-400 text-sm bg-amber-900/20 px-3 py-2 rounded-lg border border-amber-700/30">
              <FaExclamationTriangle />
              <span>
                {!event.registrationLink && !event.posterLink
                  ? "Links will be available soon"
                  : !event.registrationLink
                    ? "Registration opens soon"
                    : "Details coming soon"}
              </span>
            </div>
          )}
        </div> */}

        <div className="flex gap-3">
          <button
            onClick={() => onViewDetails(event)}
            className={`flex-1 py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 font-semibold group/btn ${
              event.posterLink
                ? "bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-600 hover:to-blue-700"
                : "bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 cursor-not-allowed"
            }`}
          >
            <span>{event.posterLink ? "View Details" : "Contact to"}</span>
            {event.posterLink ? (
              <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
            ) : (
              <FaExclamationTriangle className="group-hover/btn:animate-pulse" />
            )}
          </button>
          <button
            onClick={() => onRegister(event)}
            className={`flex-1 py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 font-semibold group/btn ${
              event.registrationLink
                ? "bg-gradient-to-r from-green-700 to-emerald-800 hover:from-green-600 hover:to-emerald-700"
                : "bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 cursor-not-allowed"
            }`}
          >
            <span>
              {event.registrationLink ? "Register Now" : "Give Phone No."}
            </span>
            {event.registrationLink ? (
              <FaExternalLinkAlt className="group-hover/btn:animate-pulse" />
            ) : (
              <FaExclamationTriangle className="group-hover/btn:animate-pulse" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Coming Soon Popup Component
export const ComingSoonPopup = ({ isOpen, onClose, eventName, type }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative bg-gradient-to-br from-gray-900 to-avishkar-dark rounded-2xl max-w-md w-full border border-amber-500/30 shadow-2xl">
        <div className="p-8">
          <div className="text-center mb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-amber-900/20 to-yellow-900/20 rounded-full flex items-center justify-center border border-amber-500/30">
              <FaExclamationTriangle className="text-4xl text-amber-400" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">Coming Soon!</h2>
            <p className="text-gray-300 mb-4">
              {type === "registration"
                ? `Registration for ${eventName} will open soon. Stay tuned for updates!`
                : `Details for ${eventName} are being prepared. Check back soon!`}
            </p>
          </div>

          <div className="bg-amber-900/20 p-4 rounded-xl border border-amber-700/30 mb-6">
            <h4 className="font-semibold text-amber-300 mb-2 flex items-center gap-2">
              <FaInfoCircle />
              What's Next?
            </h4>
            <ul className="text-gray-300 text-sm space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-1">•</span>
                Follow our social media for updates
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-1">•</span>
                Contact event coordinators for queries
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-1">•</span>
                Check back in a few days
              </li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-amber-700 to-yellow-800 py-3 rounded-xl hover:from-amber-600 hover:to-yellow-700 transition-all duration-300 font-bold text-white"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};

// Event Detail Modal Component
export const EventDetailModal = ({ event, isOpen, onClose }) => {
  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative bg-gradient-to-br from-gray-900 to-avishkar-dark rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-cyan-500/30 shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800/50 p-2 rounded-full hover:bg-gray-700/50 transition-colors z-10"
        >
          <MdClose size={24} />
        </button>

        {/* Modal content */}
        <div className="p-8">
          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            <div className="text-4xl">
              {(() => {
                const name = event.name.toLowerCase();
                if (name.includes("idea") || name.includes("call"))
                  return <FaLightbulb className="text-yellow-400" />;
                if (name.includes("robo"))
                  return <FaRobot className="text-red-400" />;
                return <FaStar className="text-cyan-400" />;
              })()}
            </div>
            <div>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                {event.category === "open"
                  ? "Open Event"
                  : event.category === "technical"
                    ? "Technical"
                    : "Non-Technical"}
              </span>
              <h2 className="text-3xl font-bold gradient-text mt-2">
                {event.name}
              </h2>
              <p className="text-gray-400 mt-1">{event.desc}</p>
            </div>
          </div>

          {/* Prize info */}
          <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 p-6 rounded-xl mb-6 border border-blue-700/30">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <FaTrophy className="text-yellow-400" />
                  Prize Pool
                </h3>
                <p className="text-gray-400 text-sm">
                  Win exciting cash prizes
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                  {event.prize}
                </div>
              </div>
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-900/50 p-4 rounded-xl border border-blue-800/30">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <FaRupeeSign className="text-green-400" />
                Entry Details
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Entry Fee:</span>
                  <span className="font-bold text-white">{event.fee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Contact:</span>
                  <span className="font-mono text-cyan-300">{event.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 p-4 rounded-xl border border-blue-800/30">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <FaUsers className="text-blue-400" />
                Participation
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Team Size:</span>
                  <span className="font-bold text-white">
                    {event.name.includes("Hire Me") ||
                    event.name.includes("Cine Vision")
                      ? "Individual"
                      : "2-4 members"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Eligibility:</span>
                  <span className="text-green-300">All Students</span>
                </div>
              </div>
            </div>
          </div>

          {/* Rounds section */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaRegClipboard className="text-cyan-400" />
              Event Rounds
            </h3>
            <div className="space-y-3">
              {event.rounds.map((round, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 p-4 rounded-xl border border-blue-700/30 hover:border-cyan-500/50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-white font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{round}</h4>
                      <p className="text-gray-400 text-sm">
                        {round.includes("Submission")
                          ? "Online Submission"
                          : round.includes("Pitch")
                            ? "Live Presentation"
                            : "On-site Round"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            {event.registrationLink ? (
              <a
                href={event.registrationLink}
                // target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-r from-green-700 to-emerald-800 py-3 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 text-center font-bold text-white flex items-center justify-center gap-2"
              >
                <span>Register Now</span>
                <FaExternalLinkAlt />
              </a>
            ) : (
              <button
                className="flex-1 bg-gradient-to-r from-gray-700 to-gray-800 py-3 rounded-xl text-center font-bold text-gray-400 flex items-center justify-center gap-2 cursor-not-allowed"
                disabled
              >
                <span>Registration Coming Soon</span>
                <FaExclamationTriangle />
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 border-2 border-cyan-500 text-cyan-300 py-3 rounded-xl hover:bg-cyan-500/10 transition-all duration-300 font-bold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
