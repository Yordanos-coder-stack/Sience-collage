import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1680226426952-514723cee6b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY1MTYxNTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
      }}
    >
      <div className="max-w-4xl px-4 text-center text-white">
        <h1 className="mb-6 text-5xl text-white md:text-6xl">
          Welcome to College of Science
        </h1>
        <p className="mb-8 text-xl text-gray-100 md:text-2xl">
          Empowering minds through excellence in scientific education and research at Bahir Dar University
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#departments"
            className="inline-flex items-center justify-center px-8 py-3 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Explore Programs
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 text-blue-600 transition-colors bg-white rounded-lg hover:bg-gray-100"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
