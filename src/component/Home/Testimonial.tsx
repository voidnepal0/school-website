import React from 'react';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  organization: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Mathematica has been an incredible place for our child's growth. The teachers genuinely care, the learning environment is supportive, and the academic expectations are balanced with creativit...",
    name: "John Doe",
    role: "Parent",
    organization: "Mathematica"
  },
  {
    id: 2,
    quote: "Teaching at Mathematica has been a rewarding experience. The school values innovation, encourages collaboration, and supports professional growth. Our students are curious, hardworking, and...",
    name: "Sarah Vance",
    role: "Teacher",
    organization: "Mathematica"
  },
  {
    id: 3,
    quote: "My years at Mathematica shaped who I am today. The school gave me not just academic knowledge, but confidence, discipline, and lifelong skills. The teachers pushed us to think critically and dream...",
    name: "Bob Dylan",
    role: "Alumni",
    organization: "Mathematica"
  }
];

export default function Testimonials() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold text-center text-gray-800 mb-16">
          Testimonials
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <article 
              key={testimonial.id}
              className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex justify-end mb-6">
                <span className="text-1xl text-black font-serif leading-none">
                  99
                </span>
              </div>
              
              <blockquote className="mb-8">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {testimonial.quote}
                </p>
              </blockquote>
              
              <footer className="border-t border-gray-100 pt-4">
                <p className="text-gray-900 font-semibold text-base mb-1">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonial.role}, <span className="text-blue-600">{testimonial.organization}</span>
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}