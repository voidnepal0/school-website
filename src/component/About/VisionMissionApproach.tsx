import React from 'react';

export default function VisionMissionApproach() {
  return (
    <section className="w-full bg-white px-4 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Vision Card */}
        <div className="bg-[#EAF6FF] rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To create an inclusive learning environment where students from diverse backgrounds 
            gain knowledge, skills, and values needed to thrive in a rapidly evolving, technology-enabled world.
          </p>
        </div>

        {/* Mission Card */}
        <div className="bg-[#F7F3FF] rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To provide innovative, holistic education through a strong academic curriculum, 
            meaningful extracurricular activities, and a nurturing environment that supports 
            intellectual, emotional, social, and physical development.
          </p>
        </div>

        {/* Approach Card */}
        <div className="bg-[#FFF0F8] rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Approach</h2>
          <p className="text-gray-700 leading-relaxed">
            We embrace a balanced educational philosophy. Mathematica School ensures 
            that every student receives quality education and develops into a confident, 
            responsible global citizen.
          </p>
        </div>
      </div>
    </section>
  );
}