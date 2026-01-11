import NavBar from "./NavBar";


export default function Header() {
  return (
    <div className="w-full">
      <div className="max-w-7xl  bg-[#282828] mx-auto flex justify-end items-center py-2 px-12">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-white">
            <div className="w-5 h-5  rounded-full flex items-center justify-center">
              <span className="text-white text-xs">👤</span>
            </div>
            <span className="text-sm font-medium">
              Putalissadok, Kathmandu 
            </span>
          </div>

          <div className="flex items-center gap-2 text-white">
              <span className="text-white text-xs">👤</span>
            <span className="text-sm font-medium">01 - 7777777</span>
          </div>
        </div>
      </div>
      <NavBar  />
    </div>
  );
}
