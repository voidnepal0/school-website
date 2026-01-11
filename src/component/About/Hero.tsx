import Image from "next/image";

export default function IntroductionSection() {
  return (
    <section className="w-full bg-white">
     <div className='max-w-7xl mx-auto px-6 py-16'>
         <h1 className="text-center text-3xl md:text-4xl font-normal mb-16 text-gray-900">
        Let us Introduce ourselves.
      </h1>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Image Column */}
        <div className="w-full">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            <Image
              src="/About/home.svg"
              alt="Mathematica School building"
              width={492}
                height={572}
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text Column */}
        <div className="flex flex-col justify-start">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6 leading-relaxed">
            Mathematica School stands as a forward-thinking educational institution dedicated to inspiring, educating, and shaping young minds.
          </h2>

          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            Since its early beginnings, the school has remained committed to nurturing talent, fostering discipline, and helping students discover their true potential through modern, research-based learning practices. What started as a small initiative has grown into a respected center of learning that empowers students to excel academically, socially, and personally.
          </p>
        </div>
      </div>
     </div>
    </section>
  );
}