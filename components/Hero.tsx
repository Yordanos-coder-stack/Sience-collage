import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroData {
  id: number;
  attributes: {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    image: {
      data: {
        attributes: {
          url: string;
        };
      } | null;
    } | null;
  };
}

export function Hero() {
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api'}/heroes?populate=*`);
        if (!response.ok) {
          throw new Error('Failed to fetch hero data');
        }
        const { data } = await response.json();
        if (data && data.length > 0) {
          setHeroData(data[0]);
        }
      } catch (err) {
        console.error('Error fetching hero data:', err);
        setError('Failed to load hero section');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  if (isLoading) return <div className="h-[600px] flex items-center justify-center">Loading...</div>;
  if (error) return <div className="h-[600px] flex items-center justify-center text-red-500">{error}</div>;
  
  // Fallback to default values if no data is available
  const title = heroData?.attributes?.title || 'Welcome to College of Science';
  const subtitle = heroData?.attributes?.subtitle || 'Empowering minds through excellence in scientific education and research at Bahir Dar University';
  const ctaText = heroData?.attributes?.ctaText || 'Explore Programs';
  const ctaLink = heroData?.attributes?.ctaLink || '#departments';
  const secondaryCtaText = heroData?.attributes?.secondaryCtaText || 'Contact Us';
  const secondaryCtaLink = heroData?.attributes?.secondaryCtaLink || '#contact';
  
  const imageUrl = heroData?.attributes?.image?.data?.attributes?.url 
    ? `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${heroData.attributes.image.data.attributes.url}`
    : 'https://images.unsplash.com/photo-1680226426952-514723cee6b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080';

  return (
    <section
      id="home"
      className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${imageUrl}')`,
      }}
    >
      <div className="text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-6xl mb-6 text-white">
          {title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-100">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={ctaLink}
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {ctaText}
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          <a
            href={secondaryCtaLink}
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {secondaryCtaText}
          </a>
        </div>
      </div>
    </section>
  );
}
