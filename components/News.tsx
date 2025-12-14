"use client";
import { useEffect, useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { fetchStrapiCollection, getStrapiImageUrl, type News } from '@/lib/strapi';

export function News() {
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      try {
        const data = await fetchStrapiCollection<News>('/news', {
          populate: ['cover_image'],
          sort: ['published:desc', 'createdAt:desc'],
          limit: 3,
        });
        setNewsItems(data);
      } catch (error) {
        console.error('Error loading news:', error);
        setNewsItems([]);
      } finally {
        setLoading(false);
      }
    }
    loadNews();
  }, []);

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <section id="news" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">Loading news...</p>
          </div>
        </div>
      </section>
    );
  }

  if (newsItems.length === 0) {
    return (
      <section id="news" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">No news available. Please add content in Strapi admin.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="news" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">Latest News & Events</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-gray-700 max-w-3xl mx-auto">
            Stay updated with the latest news, events, and achievements from the College of Science.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((item) => {
            const imageUrl = getStrapiImageUrl(item.attributes.cover_image);
            const date = formatDate(item.attributes.published || item.attributes.publishedAt);
            
            return (
              <article
                key={item.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {imageUrl && (
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url('${imageUrl}')` }}
                  ></div>
                )}
                <div className="p-6">
                  {date && (
                    <div className="flex items-center text-gray-500 mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{date}</span>
                    </div>
                  )}
                  <h3 className="text-blue-900 mb-3">{item.attributes.title || 'News Item'}</h3>
                  <a
                    href={`/news/${item.id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700"
                  >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
