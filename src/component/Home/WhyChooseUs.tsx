import { Monitor, Trees, Users, Trophy } from 'lucide-react';

export default function WhyChooseMathematica() {
  const features = [
    {
      icon: Monitor,
      title: 'Advanced Digital Learning',
      description:
        'Equipped with smart classrooms, digital tools, and innovative learning methods to make education engaging and future-ready.',
    },
    {
      icon: Trees,
      title: 'Safe & Healthy Environment',
      description:
        'A clean, peaceful, student-friendly environment that supports well-being, concentration, and positive growth.',
    },
    {
      icon: Users,
      title: 'Experienced & Caring Faculty',
      description:
        'Our teachers are trained, dedicated, and passionate about helping every student reach their full potential.',
    },
    {
      icon: Trophy,
      title: 'Holistic Development',
      description:
        'Beyond academics, we focus on sports, creativity, leadership, moral values, and character-building activities.',
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-center text-gray-800 mb-16">
          Why Choose Mathematica?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-4">
                  <Icon className="w-12 h-12 text-gray-800" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}