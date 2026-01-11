import Image from 'next/image';

interface Achievement {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function MajorAchievements() {
  const achievements: Achievement[] = [
    {
      id: 1,
      title: 'Academic Excellence',
      description: 'Winners of the District Math Olympiad 2026',
      image: '/Home/Achievement1.svg',
    },
    {
      id: 2,
      title: 'Science Innovation',
      description: 'Champions of the Inter-School Science Fair',
      image: '/Home/Achievement2.svg',
    },
    {
      id: 3,
      title: 'Athletic Achievement',
      description: '1st Place in Inter-School Sports Meet 2019',
      image: '/Home/Achievement3.svg',
    },
  ];

  return (
    <div className="bg-white w-full">
      <section className="w-full max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-semibold text-gray-800 text-center mb-10">
          Major Achievements
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <article
              key={achievement.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-48">
                <Image
                  src={achievement.image}
                  alt={achievement.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
