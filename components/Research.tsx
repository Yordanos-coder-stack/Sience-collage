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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">Research Excellence</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-gray-700 max-w-3xl mx-auto">
            Our faculty and students are engaged in cutting-edge research that addresses critical 
            challenges and contributes to scientific knowledge and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {researchAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-blue-900 mb-3">{area.title}</h3>
                <p className="text-gray-600">{area.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-blue-600 text-white rounded-lg p-8 md:p-12 text-center">
          <h3 className="mb-4 text-white">Collaborate With Us</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            We welcome collaboration with research institutions, industry partners, and international 
            organizations to advance scientific discovery and innovation.
          </p>
          <a
            href="/partner-with-us"
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
}
