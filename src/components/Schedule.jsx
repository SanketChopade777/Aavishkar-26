import React from "react";
import { schedule } from "../data/events";

const Schedule = () => {
  return (
    <section id="schedule" className="py-16 bg-blue-900/10">
      <div className="container mx-auto px-4">
        <h2 className="section-title">
          <span className="gradient-text">Event Schedule</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          {schedule.map((day, idx) => (
            <div key={idx} className="mb-12">
              <div className="bg-gradient-to-r from-avishkar-blue to-blue-800 p-4 rounded-t-xl">
                <h3 className="text-2xl font-bold">{day.day}</h3>
                <p className="text-blue-200">{day.date}</p>
              </div>

              <div className="bg-gray-900/50 p-6 rounded-b-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {day.events.map((event, eventIdx) => (
                    <div
                      key={eventIdx}
                      className="bg-blue-900/20 p-4 rounded-lg border border-blue-800/30 hover:border-cyan-500/50 transition-colors"
                    >
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                        <span className="font-medium">{event}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
