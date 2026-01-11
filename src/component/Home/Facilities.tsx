import Image from 'next/image';

export default function Facilities() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto relative">

        {/* Images Grid */}
        <div className="grid grid-cols-2 grid-rows-2">
          <div className="relative aspect-video">
            <Image
              src="/Home/Facilities/Facilities1.svg"
              alt="Computer lab"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative aspect-video">
            <Image
              src="/Home/Facilities/Facilities2.svg"
              alt="Science lab"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative aspect-video">
            <Image
              src="/Home/Facilities/Facilities3.svg"
              alt="Classroom"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative aspect-video">
            <Image
              src="/Home/Facilities/Facilities4.svg"
              alt="Sports court"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Center Floating Card */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="bg-[#f5fbfc] px-10 py-8 text-center shadow-lg max-w-md">
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              Facilities
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Creating comfortable, inspiring<br />
              spaces where students learn, play,<br />
              and thrive.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
