import { GraduationCap, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Admissions', href: '#' },
    { name: 'Academic Calendar', href: '#' },
    { name: 'Library', href: '#' },
  ];

  const departments = [
    { name: 'Biology', href: '#departments' },
    { name: 'Chemistry', href: '#departments' },
    { name: 'Mathematics & Physics', href: '#departments' },
    { name: 'Computer Science', href: '#departments' },
  ];

  return (
    <footer className="py-12 text-white bg-blue-900">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 mb-8 md:grid-cols-4">
          {/* College Info */}
          <div>
            <div className="flex items-center mb-4 space-x-2">
              <GraduationCap className="w-8 h-8" />
              <div>
                <h3 className="text-white">College of Science</h3>
                <p className="text-sm text-blue-200">Bahir Dar University</p>
              </div>
            </div>
            <p className="text-blue-200">
              Advancing scientific knowledge and nurturing future leaders in science and technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-blue-200 transition-colors hover:text-white">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="mb-4 text-white">Departments</h4>
            <ul className="space-y-2">
              {departments.map((dept, index) => (
                <li key={index}>
                  <a href={dept.href} className="text-blue-200 transition-colors hover:text-white">
                    {dept.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="mb-4 text-white">Connect With Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-blue-800 rounded-full hover:bg-blue-700"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-blue-800 rounded-full hover:bg-blue-700"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-blue-800 rounded-full hover:bg-blue-700"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-blue-800 rounded-full hover:bg-blue-700"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 text-center text-blue-200 border-t border-blue-800">
          <p>
            &copy; {currentYear} College of Science, Bahir Dar University. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
