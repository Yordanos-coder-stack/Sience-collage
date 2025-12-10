import { Calendar, ArrowRight } from 'lucide-react';

export function News() {
  const newsItems = [
    {
      date: 'December 5, 2025',
      title: 'College of Science Hosts International Research Conference',
      excerpt: 'Over 200 researchers from across Africa gathered to discuss advances in scientific research and innovation.',
      image: 'https://images.unsplash.com/photo-1620829813947-ef4246827355?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwZ3JvdXB8ZW58MXx8fHwxNzY1MjIzMDM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      date: 'November 28, 2025',
      title: 'New Laboratory Facilities Inaugurated',
      excerpt: 'State-of-the-art chemistry and biology labs now open, equipped with cutting-edge research equipment.',
      image: 'https://images.unsplash.com/photo-1562411403-f583472c8e87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnklMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NjUyMTM4MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      date: 'November 15, 2025',
      title: 'Students Win National Science Competition',
      excerpt: 'Our computer science team secured first place in the Ethiopian University Programming Competition.',
      image: 'https://images.unsplash.com/photo-1614081989290-bcdba07cd9d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NTI1MTI2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <section id="news" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-blue-900">Latest News & Events</h2>
          <div className="w-20 h-1 mx-auto mb-8 bg-blue-600"></div>
          <p className="max-w-3xl mx-auto text-gray-700">
            Stay updated with the latest news, events, and achievements from the College of Science.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {newsItems.map((item, index) => (
            <article
              key={index}
              className="overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg"
            >
              <div
                className="h-48 bg-center bg-cover"
                style={{ backgroundImage: `url('${item.image}')` }}
              ></div>
              <div className="p-6">
                <div className="flex items-center mb-3 text-gray-500">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">{item.date}</span>
                </div>
                <h3 className="mb-3 text-blue-900">{item.title}</h3>
                <p className="mb-4 text-gray-600">{item.excerpt}</p>
                <a
                  href="#"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
