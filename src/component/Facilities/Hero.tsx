import Image from 'next/image';

export default function Hero() {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-normal text-gray-700 mb-16">
          Facilities that set us apart
        </h2>

        <div className="space-y-24">
          {/* Modern Classrooms */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/facilities/facilities1.svg"
                  alt="Modern classroom with digital boards and comfortable seating"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
                Modern Classrooms
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Bright, well-equipped classrooms with digital boards and
                comfortable seating for an engaging learning environment.
              </p>
            </div>
          </div>

          {/* Library & Resource Center */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/facilities/facilities2.svg"
                  alt="Students in library with books and study areas"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
                Library & Resource Center
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A quiet space with books, reference materials, and study areas
                to support research and self-learning.
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/facilities/facilities3.svg"
                  alt="Modern classroom with digital boards and comfortable seating"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
                Modern Classrooms
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Bright, well-equipped classrooms with digital boards and
                comfortable seating for an engaging learning environment.
              </p>
            </div>
          </div>

          {/* Library & Resource Center */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/facilities/facilities4.svg"
                  alt="Students in library with books and study areas"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
                Library & Resource Center
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A quiet space with books, reference materials, and study areas
                to support research and self-learning.
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/facilities/facilities5.svg"
                  alt="Modern classroom with digital boards and comfortable seating"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
                Modern Classrooms
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Bright, well-equipped classrooms with digital boards and
                comfortable seating for an engaging learning environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}