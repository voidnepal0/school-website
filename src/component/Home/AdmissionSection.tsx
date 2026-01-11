import { ArrowRight } from 'lucide-react';

export default function AdmissionsSection() {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <p className="text-gray-600 text-sm md:text-base mb-4">
          We look forward to introducing you to Mathematica.
        </p>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Admissions
        </h1>
        
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
          Our programs help students build strong foundational skills and deep understanding through instruction shaped by modern, research-backed teaching strategies.
        </p>
        
        <button className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#704FE6] text-[#704FE6] font-medium rounded hover:bg-blue-50 transition-colors">
          Learn More
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}