import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full  bg-white">
      <div className="flex-col max-w-7xl mx-auto  px-12 py-20 flex  justify-center text-center">
        <div className="w-full justify-between  max-w-5xl flex ">
          <h1 className="text-5xl md:text-4xl lg:text-5xl font-bold  text-black leading-tight text-left">
            Shaping Minds.
            <br />
            Building Futures.
          </h1>
          <div className="flex-1 max-w-sm flex flex-col items-start">
  <p className=" text-left text-black text-lg mb-6">
    Empowering students with knowledge, skills, and values for a brighter future.
  </p>

  <button className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-md shadow-lg hover:shadow-xl">
    Explore Now
    <ArrowRight className="w-4 h-4" />
  </button>
</div>

        </div>
        <div>
            <Image
              src="/Home/School.svg"
              alt="Hero Image"
              width={1200}
              height={600}
              className="mt-12 w-full h-auto object-cover rounded-lg shadow-lg"
            />
        </div>
      </div>
    </section>
  );
}
