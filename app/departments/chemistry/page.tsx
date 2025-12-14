import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ChemistryPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-8">Chemistry Department</h1>
        <div className="prose max-w-none">
          <p className="text-lg text-gray-700 mb-4">
            Learn about our Chemistry programs and research initiatives.
          </p>
          {/* Content will be populated from Strapi */}
        </div>
      </main>
      <Footer />
    </div>
  );
}

