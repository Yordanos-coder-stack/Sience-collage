import { FlaskConical, Leaf, Zap, Database } from 'lucide-react';

export function Research() {
  const researchAreas = [
    {
      icon: FlaskConical,
      title: 'Biotechnology & Genetics',
      description: 'Advancing genetic research and biotechnology applications for agriculture and medicine.',
    },
    {
      icon: Leaf,
      title: 'Environmental Science',
      description: 'Studying climate change, biodiversity conservation, and sustainable resource management.',
    },
    {
      icon: Zap,
      title: 'Renewable Energy',
      description: 'Developing sustainable energy solutions through physics and engineering research.',
    },
    {
      icon: Database,
      title: 'Data Science & AI',
      description: 'Exploring machine learning, artificial intelligence, and big data analytics.',
    },
  ];

  return (
    <section id="research" className="py-20 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-blue-900">Research Excellence</h2>
          <div className="w-20 h-1 mx-auto mb-8 bg-blue-600"></div>
          <p className="max-w-3xl mx-auto text-gray-700">
            Our faculty and students are engaged in cutting-edge research that addresses critical 
            challenges and contributes to scientific knowledge and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 mb-16 md:grid-cols-2 lg:grid-cols-4">
          {researchAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="p-6 transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg"
              >
                <Icon className="w-12 h-12 mb-4 text-blue-600" />
                <h3 className="mb-3 text-blue-900">{area.title}</h3>
                <p className="text-gray-600">{area.description}</p>
              </div>
            );
          })}
        </div>

        <div className="p-8 text-center text-white bg-blue-600 rounded-lg md:p-12">
          <h3 className="mb-4 text-white">Collaborate With Us</h3>
          <p className="max-w-2xl mx-auto mb-6">
            We welcome collaboration with research institutions, industry partners, and international 
            organizations to advance scientific discovery and innovation.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 text-blue-600 transition-colors bg-white rounded-lg hover:bg-gray-100"
          >
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
}
