import { Microscope, Atom, Calculator, Binary } from 'lucide-react';

export function Departments() {
  const departments = [
    {
      icon: Microscope,
      name: 'Biology',
      description: 'Explore the fascinating world of living organisms, from molecular biology to ecology and biodiversity.',
      image: 'https://images.unsplash.com/photo-1761106082516-61d4c6883f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9sb2d5JTIwbWljcm9zY29wZSUyMHJlc2VhcmNofGVufDF8fHx8MTc2NTIwNjkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      programs: ['BSc in Biology', 'MSc in Applied Biology', 'PhD in Biological Sciences'],
    },
    {
      icon: Atom,
      name: 'Chemistry',
      description: 'Discover the science of matter and its transformations through advanced laboratory experiences and research.',
      image: 'https://images.unsplash.com/photo-1562411403-f583472c8e87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnklMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NjUyMTM4MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      programs: ['BSc in Chemistry', 'MSc in Analytical Chemistry', 'PhD in Chemistry'],
    },
    {
      icon: Calculator,
      name: 'Mathematics & Physics',
      description: 'Study the fundamental laws of nature and develop problem-solving skills through mathematics and physics.',
      image: 'https://images.unsplash.com/photo-1758685734312-5134968399a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNzJTIwbWF0aGVtYXRpY3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzY1MjUxMjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      programs: ['BSc in Mathematics', 'BSc in Physics', 'MSc in Applied Mathematics'],
    },
    {
      icon: Binary,
      name: 'Computer Science',
      description: 'Master the principles of computing, software development, and emerging technologies in the digital age.',
      image: 'https://images.unsplash.com/photo-1614081989290-bcdba07cd9d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NTI1MTI2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      programs: ['BSc in Computer Science', 'MSc in Computer Science', 'PhD in Computing'],
    },
  ];

  return (
    <section id="departments" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-blue-900">Our Departments</h2>
          <div className="w-20 h-1 mx-auto mb-8 bg-blue-600"></div>
          <p className="max-w-3xl mx-auto text-gray-700">
            Explore our diverse range of scientific departments, each offering comprehensive programs 
            designed to prepare students for successful careers in science and research.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {departments.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <div
                key={index}
                className="overflow-hidden transition-shadow bg-white rounded-lg shadow-lg hover:shadow-xl"
              >
                <div
                  className="h-48 bg-center bg-cover"
                  style={{ backgroundImage: `url('${dept.image}')` }}
                ></div>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Icon className="w-8 h-8 mr-3 text-blue-600" />
                    <h3 className="text-blue-900">{dept.name}</h3>
                  </div>
                  <p className="mb-4 text-gray-700">{dept.description}</p>
                  <div>
                    <h4 className="mb-2 text-blue-800">Programs Offered:</h4>
                    <ul className="space-y-1">
                      {dept.programs.map((program, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <span className="w-2 h-2 mr-2 bg-blue-600 rounded-full"></span>
                          {program}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
