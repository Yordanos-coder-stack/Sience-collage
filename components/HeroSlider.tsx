"use client";
import { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { ArrowRight as ArrowRightIcon } from 'lucide-react';
import { fetchStrapiCollection, getStrapiImageUrl, type Hero } from '@/lib/strapi';

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadHeroes() {
      try {
        console.log('Fetching heroes from Strapi...');
        console.log('API URL:', process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337');
        
        // Try fetching with explicit locale first (for i18n)
        let data = await fetchStrapiCollection<Hero>('/heroes', {
          populate: ['image'],
          sort: ['createdAt:desc'],
          locale: 'en', // Try default locale first
        });
        
        // If no data with 'en', try without locale (should use default)
        if (data.length === 0) {
          console.log('No data with locale=en, trying without locale parameter...');
          data = await fetchStrapiCollection<Hero>('/heroes', {
            populate: ['image'],
            sort: ['createdAt:desc'],
          });
        }
        
        console.log('Heroes loaded:', data.length, 'entries');
        console.log('Heroes data:', JSON.stringify(data, null, 2));
        
        if (data.length === 0) {
          setError('No heroes found. Make sure they are published and API permissions are set.');
        }
        setHeroes(data);
      } catch (error) {
        console.error('Error loading heroes:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        setError(`Failed to load heroes: ${errorMessage}. Check API permissions in Strapi.`);
        setHeroes([]);
      } finally {
        setLoading(false);
      }
    }
    loadHeroes();
  }, []);

  useEffect(() => {
    if (heroes.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroes.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [heroes.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? heroes.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % heroes.length);
  };

  // Show loading or empty state
  if (loading) {
    return (
      <section id="home" className="relative h-[600px] overflow-hidden bg-gray-200 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </section>
    );
  }

  if (heroes.length === 0) {
    return (
      <section id="home" className="relative h-[600px] overflow-hidden bg-gray-200 flex items-center justify-center">
        <div className="text-center px-4 max-w-2xl">
          <p className="text-gray-700 text-lg mb-2 font-semibold">No hero content available.</p>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-3 mb-3">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
          <div className="text-gray-600 text-sm space-y-2">
            <p>Please check the following:</p>
            <ol className="list-decimal list-inside space-y-1 text-left max-w-md mx-auto">
              <li>Hero entries are <strong>published</strong> in Strapi admin (not just saved as draft)</li>
              <li>API permissions are enabled: Settings → Users & Permissions → Roles → Public → Hero → Enable &quot;find&quot;</li>
              <li>Check browser console for detailed error messages</li>
            </ol>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      className="relative h-[600px] overflow-hidden"
    >
      {/* Slider Container */}
      <div className="relative w-full h-full">
        {heroes.map((hero, index) => {
          const imageUrl = getStrapiImageUrl(hero.attributes.image);
          return (
            <div
              key={hero.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${imageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-white px-4 max-w-4xl">
                  <h1 className="text-5xl md:text-6xl mb-6 text-white">
                    {hero.attributes.title}
                  </h1>
                  {hero.attributes.subtitle && (
                    <p className="text-xl md:text-2xl mb-8 text-gray-100">
                      {hero.attributes.subtitle}
                    </p>
                  )}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {hero.attributes.ctaLink && hero.attributes.ctaText ? (
                      <a
                        href={hero.attributes.ctaLink}
                        className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        {hero.attributes.ctaText}
                        <ArrowRightIcon className="ml-2 w-5 h-5" />
                      </a>
                    ) : (
                      <>
                        <a
                          href="#departments"
                          className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Explore Programs
                          <ArrowRightIcon className="ml-2 w-5 h-5" />
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          Contact Us
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors z-10"
        aria-label="Previous slide"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors z-10"
        aria-label="Next slide"
      >
        <ArrowRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroes.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

