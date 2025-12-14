"use client";
import Link from 'next/link';
import { GraduationCap, Facebook, Twitter, Linkedin, Youtube, Shield } from 'lucide-react';
import { Button } from './ui/button';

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
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* College Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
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
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-blue-200 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-white mb-4">Departments</h4>
            <ul className="space-y-2">
              {departments.map((dept, index) => (
                <li key={index}>
                  <a href={dept.href} className="text-blue-200 hover:text-white transition-colors">
                    {dept.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-200">
              &copy; {currentYear} College of Science, Bahir Dar University. All rights reserved.
            </p>
            <a 
              href={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}/admin`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                variant="outline" 
                className="bg-transparent border-blue-700 text-white hover:bg-blue-800 flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                Admin Login
              </Button>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
