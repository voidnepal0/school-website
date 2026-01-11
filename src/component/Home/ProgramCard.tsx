import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ProgramCardProps {
  title: string;
  items: (string | { label: string; subitems: string[] })[];
}

const ProgramCard: React.FC<ProgramCardProps> = ({ title, items }) => {
  return (
    <div className="bg-[#E9E2FF] w-full min-h-[306px] rounded-lg p-6 shadow-sm flex flex-col justify-center items-center">
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0" />
        <h3 className="text-lg font-semibold text-gray-800 text-center">
          {title}
        </h3>
      </div>

      <ul className="space-y-2 text-center">
        {items.map((item, index) => (
          <li key={index} className="text-gray-700 text-sm">
            {typeof item === 'string' ? (
              <span>• {item}</span>
            ) : (
              <>
                <span>• {item.label}</span>
                <ul className="mt-1 space-y-1">
                  {item.subitems.map((subitem, subIndex) => (
                    <li key={subIndex} className="text-gray-600 text-sm">
                      — {subitem}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};


const ProgramsWeOffer: React.FC = () => {
  const programs = [
    {
      title: 'Early Childhood Education (ECE)',
      items: ['Nursery', 'LKG (Lower Kindergarden)', 'UKG (Upper Kindergarden)'],
    },
    {
      title: 'Basic Level Education',
      items: [
        'Primary Level (Grades 1-5)',
        'Lower Secondary Level (Grades 6-8)',
      ],
    },
    {
      title: 'Secondary Level Education',
      items: ['Grades 9-10 (Secondary)'],
    },
    {
      title: 'Higher Secondary (+2 Program)',
      items: [
        {
          label: 'Grades 11-12',
          subitems: ['Science', 'Management'],
        },
      ],
    },
  ];

  return (
    <section className="w-full bg-white  ">
     <div className=" max-w-7xl mx-auto px-4 py-12">
         <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Programs we offer
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((program, index) => (
          <ProgramCard
            key={index}
            title={program.title}
            items={program.items}
          />
        ))}
      </div>
     </div>
    </section>
  );
};

export default ProgramsWeOffer;
