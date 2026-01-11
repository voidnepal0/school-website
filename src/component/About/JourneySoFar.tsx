import Image from "next/image";
import React from "react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  position: "left" | "right";
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "1985",
    title: "Mathematica School founded with 50 students in a rented building.",
    description: "",
    position: "left",
  },
  {
    year: "1992",
    title: "First batch of graduating students excelled in national exams.",
    description: "",
    position: "right",
  },
  {
    year: "1996",
    title:
      "Construction of the Mathematica School campus on 300 roopanies in Greenfield.",
    description: "",
    position: "left",
  },
  {
    year: "2000",
    title: "Mathematica College launched, offering 10+2 programs.",
    description: "",
    position: "right",
  },
  {
    year: "2010",
    title:
      "Advanced Science and Technology programs introduced at Mathematica College.",
    description: "",
    position: "left",
  },
];

export default function JourneySoFar() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-semibold text-gray-800 text-center mb-16">
          Journey So far
        </h1>

        <div className="relative">
          <Image
            src="/About/Dottedlines.svg"
            alt="dotted image"
            width={100}
            height={100}
            className="absolute left-1/2 transform -translate-x-1/2 h-full"
          />{" "}
          {/* Timeline events */}
          <div className="space-y-24">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative">
                {event.position === "left" ? (
                  <div className="flex items-center">
                    <div className="w-1/2 pr-12 text-right">
                      <p className="text-sm text-gray-600 mb-1">
                        {event.title}
                      </p>
                    </div>


                    <div className="w-1/2 pl-12">
                      <span className="text-2xl font-semibold text-indigo-500">
                        {event.year}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <div className="w-1/2 pr-12 text-right">
                      <span className="text-2xl font-semibold text-indigo-500">
                        {event.year}
                      </span>
                    </div>


                    <div className="w-1/2 pl-12">
                      <p className="text-sm text-gray-600">{event.title}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
