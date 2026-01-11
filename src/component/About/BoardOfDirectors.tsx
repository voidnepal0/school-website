import Image from "next/image";

interface BoardMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

const boardMembers: BoardMember[] = [
  {
    id: 1,
    name: "Esther Howard",
    role: "Founder",
    image: "/About/Director1.svg",
  },
  {
    id: 2,
    name: "Father Howard",
    role: "Co-Founder and Chairman",
    image: "/About/Director2.svg",
  },
  {
    id: 3,
    name: "Esther Howard",
    role: "Corporate Director",
    image: "/About/Director3.svg",
  },
  {
    id: 4,
    name: "Esther Howard",
    role: "Finance Director",
    image: "/About/Director4.svg",
  },
];

export default function BoardOfDirectors() {
  return (
    <section className="w-full bg-white ">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {" "}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Board of Directors
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {boardMembers.map((member) => (
            <div
              key={member.id}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <div className="relative h-80 w-full">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-white rounded-lg shadow-md p-4 inline-block">
                  <h3 className="text-lg font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
