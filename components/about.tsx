"use client";
import { useEffect, useState } from 'react';
import { Award, Users, BookOpen, Target } from 'lucide-react';
import { fetchStrapiCollection, type About } from '@/lib/strapi';

export function About() {
  const [aboutData, setAboutData] = useState<About | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAbout() {
      try {
        const data = await fetchStrapiCollection<About>('/abouts', {
          sort: ['createdAt:desc'],
          limit: 1,
        });
        if (data.length > 0) {
          setAboutData(data[0]);
        }
      } catch (error) {
        console.error('Error loading about data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadAbout();
  }, []);

  const stats = [
    { 
      icon: Users, 
      label: 'Students Enrolled', 
      value: aboutData?.attributes.studentsEnrolled 
        ? `${aboutData.attributes.studentsEnrolled.toLocaleString()}+` 
        : '2,500+' 
    },
    { 
      icon: BookOpen, 
      label: 'Academic Programs', 
      value: aboutData?.attributes.academicPrograms 
        ? `${aboutData.attributes.academicPrograms}+` 
        : '15+' 
    },
    { 
      icon: Award, 
      label: 'Research Projects', 
      value: aboutData?.attributes.researchProjects 
        ? `${aboutData.attributes.researchProjects}+` 
        : '50+' 
    },
    { 
      icon: Target, 
      label: 'Years of Excellence', 
      value: aboutData?.attributes.yearsOfExcellence 
        ? `${aboutData.attributes.yearsOfExcellence}+` 
        : '20+' 
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">
            {aboutData?.attributes.title || 'About Our College'}
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          {aboutData?.attributes.description ? (
            <div 
              className="text-gray-700 max-w-3xl mx-auto prose prose-lg"
              dangerouslySetInnerHTML={{ 
                __html: typeof aboutData.attributes.description === 'string' 
                  ? aboutData.attributes.description 
                  : 'Description available in Strapi' 
              }} 
            />
          ) : (
            <p className="text-gray-700 max-w-3xl mx-auto">
              The College of Science at Bahir Dar University is committed to fostering scientific innovation, 
              critical thinking, and research excellence. We provide world-class education across various 
              scientific disciplines, preparing students to become leaders in their fields and contribute 
              to Ethiopia's development and global scientific advancement.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-blue-900 mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-blue-900 mb-6 text-center">Our Mission & Vision</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-blue-800 mb-3">Mission</h4>
              <p className="text-gray-700">
                To provide quality scientific education and conduct cutting-edge research that addresses 
                local and global challenges, while nurturing the next generation of scientists and innovators.
              </p>
            </div>
            <div>
              <h4 className="text-blue-800 mb-3">Vision</h4>
              <p className="text-gray-700">
                To be a leading center of scientific excellence in Africa, recognized for outstanding 
                teaching, groundbreaking research, and significant contributions to sustainable development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
