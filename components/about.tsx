import { Award, Users, BookOpen, Target } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Users, label: "Students Enrolled", value: "2,500+" },
    { icon: BookOpen, label: "Academic Programs", value: "15+" },
    { icon: Award, label: "Research Projects", value: "50+" },
    { icon: Target, label: "Years of Excellence", value: "20+" },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-blue-900">
            About Our College
          </h2>

          <div className="w-20 h-1 mx-auto mb-8 bg-blue-600"></div>

          <p className="max-w-3xl mx-auto leading-relaxed text-gray-700">
            The College of Science at Bahir Dar University is committed to fostering
            scientific innovation, critical thinking, and research excellence. We
            provide world-class education across various scientific disciplines,
            preparing students to become leaders in their fields and contribute to
            Ethiopia's development and global scientific advancement.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="p-6 text-center transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg"
              >
                <Icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                <h3 className="mb-2 text-2xl font-semibold text-blue-900">
                  {stat.value}
                </h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Mission & Vision */}
        <div className="p-8 mt-16 bg-white rounded-lg shadow-md">
          <h3 className="mb-6 text-2xl font-semibold text-center text-blue-900">
            Our Mission & Vision
          </h3>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="mb-3 text-xl font-semibold text-blue-800">
                Mission
              </h4>
              <p className="leading-relaxed text-gray-700">
                To provide quality scientific education and conduct cutting-edge
                research that addresses local and global challenges, while nurturing
                the next generation of scientists and innovators.
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-xl font-semibold text-blue-800">
                Vision
              </h4>
              <p className="leading-relaxed text-gray-700">
                To be a leading center of scientific excellence in Africa, recognized
                for outstanding teaching, groundbreaking research, and significant
                contributions to sustainable development.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
