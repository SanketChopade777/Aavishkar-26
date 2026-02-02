import React, { useState } from "react";
import EventCard, { EventDetailModal, ComingSoonPopup } from "./EventCard";
import { events } from "../data/events";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Events = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupData, setPopupData] = useState({ eventName: "", type: "" });

  const allEvents = [...events.aavinya, ...events.aakriti, ...events.aarohan];

  const filteredEvents =
    activeCategory === "all"
      ? allEvents
      : allEvents.filter((event) => event.category === activeCategory);

  const handleViewDetails = (event) => {
    // Check if poster link exists and is valid (not empty or placeholder)
    if (
      event.posterLink &&
      event.posterLink !== "" &&
      !event.posterLink.includes("your-poster-link") &&
      event.posterLink.startsWith("http")
    ) {
      window.open(event.posterLink, "_blank");
      toast.info(`Opening details for ${event.name}`, {
        position: "bottom-right",
        autoClose: 2000,
        theme: "dark",
      });
    } else {
      // Show event details modal
      setSelectedEvent(event);
      setIsModalOpen(true);
    }
  };

  const handleRegister = (event) => {
    // Check if registration link exists and is valid (not empty or placeholder)
    if (
      event.registrationLink &&
      event.registrationLink !== "" &&
      !event.registrationLink.includes("your-registration-link") &&
      event.registrationLink.startsWith("http")
    ) {
      window.open(event.registrationLink, "_blank");
      toast.success(`Opening registration for ${event.name}`, {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    } else {
      // Show coming soon popup
      setPopupData({
        eventName: event.name,
        type: "registration",
      });
      setIsPopupOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setPopupData({ eventName: "", type: "" });
  };

  return (
    <section id="events" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent"></div>
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="section-title mb-4">
          <span className="gradient-text">Explore Events</span>
        </h2>
        <p className="text-center text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Discover exciting competitions across technical, non-technical, and
          open categories. Register now or click to learn more!
        </p>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {["all", "open", "technical", "non-technical"].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full transition-all duration-300 font-semibold transform hover:scale-105 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50"
              }`}
            >
              <span className="flex items-center gap-2">
                {category === "all" && "🌐"}
                {category === "open" && "🚀"}
                {category === "technical" && "💻"}
                {category === "non-technical" && "🎯"}
                {category.charAt(0).toUpperCase() + category.slice(1)}
                {category === "all" && "Events"}
              </span>
            </button>
          ))}
        </div>

        {/* Event count indicator */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-900/30 px-6 py-2 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-gray-300">
              Showing{" "}
              <span className="text-cyan-300 font-bold">
                {filteredEvents.length}
              </span>{" "}
              events
            </span>
          </div>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={() => handleRegister(event)}
              onViewDetails={() => handleViewDetails(event)}
            />
          ))}
        </div>

        {/* No events message */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-300 mb-2">
              No events found
            </h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}

        {/* Legend */}
        <div className="mt-16 pt-8 border-t border-blue-800/30">
          <h4 className="text-center text-gray-400 mb-4">Quick Status Guide</h4>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-600 to-emerald-600"></div>
              <span className="text-sm text-gray-300">Registration Open</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600"></div>
              <span className="text-sm text-gray-300">Details Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"></div>
              <span className="text-sm text-gray-300">Coming Soon</span>
            </div>
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Coming Soon Popup */}
      <ComingSoonPopup
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        eventName={popupData.eventName}
        type={popupData.type}
      />

      {/* Toast Container */}
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </section>
  );
};

export default Events;
