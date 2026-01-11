import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full  bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
          Academic Excellence
        </h1>

        <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Top Left Image */}
          <div className="w-full md:w-auto flex justify-center md:justify-end md:self-start">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/academics/Image1.svg"
                alt="Children running outdoors"
                width={224}
                height={224}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Top Right Image */}
          <div className="w-full md:w-auto flex justify-center md:justify-start md:self-start">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/academics/Image2.svg"
                alt="Children playing basketball outdoors"
                width={224}
                height={224}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Badge */}
          <div className="absolute top-1/2 left-1/2 z-10 transform -translate-x-1/2 -translate-y-1/2 md:translate-y-0 md:top-20">
            <div className="bg-purple-100 rounded-full w-40 h-40 md:w-48 md:h-48 flex flex-col items-center justify-center shadow-xl border-8 border-white z-10">
              <div className="text-5xl md:text-6xl font-bold text-gray-800">
                10+
              </div>
              <div className="text-sm md:text-base text-gray-700 text-center mt-1">
                Years of
                <br />
                Excellence
              </div>
            </div>
          </div>

          {/* Bottom Center Image */}
          <div className="w-full flex justify-center md:absolute md:bottom-[-240px] md:left-1/2 md:transform md:-translate-x-1/2 mt-8 md:mt-0">
            <div className="w-64 h-48 md:w-80 md:h-56 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/academics/Image3.svg"
                alt="Children learning in classroom"
                width={320}
                height={224}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <p className="mt-80 text-black max-w-4xl mx-auto text-center">
          At our school, we focus on a student-centered teaching style that
          encourages curiosity, creativity, and critical thinking. Lessons are
          interactive and activity-based, allowing students to learn by doing
          rather than memorizing. We integrate digital tools, group work, and
          real-life examples to make learning engaging and meaningful. Our
          teachers guide, support, and inspire students to reach their full
          potential. Every classroom is a space where learning feels exciting,
          relevant, and enjoyable.
        </p>
      </div>
    </section>
  );
}
