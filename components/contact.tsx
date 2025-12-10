import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['Bahir Dar University', 'College of Science', 'Bahir Dar, Ethiopia'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+251 58 220 6000', '+251 58 220 6001'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['science@bdu.edu.et', 'info@science.bdu.edu.et'],
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday', '8:00 AM - 5:00 PM'],
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-blue-900">Contact Us</h2>
          <div className="w-20 h-1 mx-auto mb-8 bg-blue-600"></div>
          <p className="max-w-3xl mx-auto text-gray-700">
            Get in touch with us for inquiries about programs, admissions, or collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 mb-12 md:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="p-6 text-center bg-white rounded-lg shadow-md">
                <Icon className="w-10 h-10 mx-auto mb-4 text-blue-600" />
                <h3 className="mb-3 text-blue-900">{item.title}</h3>
                {item.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600">
                    {detail}
                  </p>
                ))}
              </div>
            );
          })}
        </div>

        <div className="max-w-2xl p-8 mx-auto bg-white rounded-lg shadow-md">
          <h3 className="mb-6 text-center text-blue-900">Send Us a Message</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="block mb-2 text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block mb-2 text-gray-700">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="What is this regarding?"
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-2 text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Your message here..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
