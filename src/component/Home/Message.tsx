import Image from 'next/image';

export default function PrincipalMessage() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-medium text-gray-800 text-center mb-12">
          Message from the Principal
        </h1>
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          <div className="flex-1 space-y-6">
            <p className="text-gray-600 leading-relaxed">
              Mathematica School is a place where students feel valued, encouraged, 
              and motivated to do their best. Our goal is simple: to help every child 
              learn with joy, develop good values, and achieve their full potential.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              Mathematica School is a place where students feel valued, encouraged, 
              and motivated to do their best. Our goal is simple: to help every child 
              learn with joy, develop good values, and achieve their full potential.
            </p>
            
            <div className="pt-4">
              <Image
                src="/Home/PrincipleSign.svg"
                alt="John Doe - Principal"
                width={128}
                height={64}
                className="object-cover"
                priority
              />
              <p className="text-gray-600 text-sm">
                Principal
              </p>
            </div>
          </div>
          
          <div className="flex-shrink-0">
            <div className="relative w-52 h-52 md:w-56 md:h-56 rounded-3xl overflow-hidden bg-gray-900">
              <Image
                src="/Home/PrincipleImage.svg"
                alt="John Doe - Principal"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}