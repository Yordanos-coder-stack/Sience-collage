import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { Target, Eye, Award, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Page header */}
        <section className="py-16 text-white bg-blue-900">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <h1 className="mb-4 text-5xl">About Us</h1>
            <p className="text-xl text-blue-100">
              Inspiring scientific excellence and innovation since our founding
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 text-4xl text-blue-900">College of Science</h2>
                <p className="mb-4 text-gray-600">
                  The College of Science at Bahir Dar University is a leading institution dedicated to excellence in science education, research, and innovation. We are committed to producing highly qualified scientists and researchers who contribute to national and global development.
                </p>
                <p className="mb-4 text-gray-600">
                  Our college comprises five academic departments offering comprehensive undergraduate and graduate programs in Biology, Chemistry, Physics, Mathematics, and Computer Science. With state-of-the-art laboratories and research facilities, we provide students with hands-on learning experiences that prepare them for successful careers in science and technology.
                </p>
                <p className="text-gray-600">
                  Through our commitment to quality education, groundbreaking research, and community engagement, we strive to address pressing challenges facing Ethiopia and the African continent while maintaining our position as a center of scientific excellence.
                </p>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1680444873773-7c106c23ac52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwc2NpZW5jZXxlbnwxfHx8fDE3NjUyODc0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="BDU Campus"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="p-8 bg-white rounded-lg shadow-md">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-blue-100 rounded-full">
                  <Eye className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="mb-4 text-3xl text-blue-900">Our Vision</h2>
                <p className="text-gray-600">
                  To be a center of excellence in science education and research, recognized nationally and internationally for producing innovative scientists who drive sustainable development and contribute to solving global challenges.
                </p>
              </div>

              <div className="p-8 bg-white rounded-lg shadow-md">
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-blue-100 rounded-full">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="mb-4 text-3xl text-blue-900">Our Mission</h2>
                <p className="text-gray-600">
                  To provide quality science education, conduct cutting-edge research, and foster innovation through interdisciplinary collaboration, while contributing to the socio-economic development of Ethiopia and beyond.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core values */}
        <section className="py-16">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <h2 className="mb-12 text-4xl text-center text-blue-900">Our Core Values</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full">
                  <Award className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="mb-3 text-xl text-blue-900">Excellence</h3>
                <p className="text-gray-600">
                  Striving for the highest standards in education, research, and service
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full">
                  <Users className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="mb-3 text-xl text-blue-900">Collaboration</h3>
                <p className="text-gray-600">
                  Fostering partnerships and teamwork across disciplines and institutions
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full">
                  <Target className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="mb-3 text-xl text-blue-900">Innovation</h3>
                <p className="text-gray-600">
                  Encouraging creative thinking and novel approaches to solving problems
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full">
                  <Eye className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="mb-3 text-xl text-blue-900">Integrity</h3>
                <p className="text-gray-600">
                  Maintaining ethical standards and transparency in all our activities
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-16 text-white bg-blue-900">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <h2 className="mb-12 text-4xl text-center">Our Achievements</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mb-3 text-5xl">500+</div>
                <p className="text-blue-100">Research Publications</p>
              </div>
              <div className="text-center">
                <div className="mb-3 text-5xl">€5M+</div>
                <p className="text-blue-100">Research Funding Secured</p>
              </div>
              <div className="text-center">
                <div className="mb-3 text-5xl">10,000+</div>
                <p className="text-blue-100">Alumni Worldwide</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
