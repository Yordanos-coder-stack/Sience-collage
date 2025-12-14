"use client";
import { useEffect, useState } from 'react';
import { Microscope, Atom, Calculator, Binary } from 'lucide-react';
import { fetchStrapiCollection, getStrapiImageUrl, type Department } from '@/lib/strapi';

// Icon mapping for departments
const iconMap: Record<string, typeof Microscope> = {
  biology: Microscope,
  chemistry: Atom,
  mathematics: Calculator,
  physics: Calculator,
  'computer science': Binary,
  computing: Binary,
};

export function Departments() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDepartments() {
      try {
        const data = await fetchStrapiCollection<Department>('/departments', {
          populate: ['image', 'programs'],
          sort: ['Name:asc'],
        });
        setDepartments(data);
      } catch (error) {
        console.error('Error loading departments:', error);
        setDepartments([]);
      } finally {
        setLoading(false);
      }
    }
    loadDepartments();
  }, []);

  const getIcon = (name?: string) => {
    if (!name) return Microscope;
    const key = name.toLowerCase();
    for (const [iconName, Icon] of Object.entries(iconMap)) {
      if (key.includes(iconName)) {
        return Icon;
      }
    }
    return Microscope;
  };

  if (loading) {
    return (
      <section id="departments" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">Loading departments...</p>
          </div>
        </div>
      </section>
    );
  }

  if (departments.length === 0) {
    return (
      <section id="departments" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">No departments available. Please add content in Strapi admin.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="departments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">Our Departments</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-gray-700 max-w-3xl mx-auto">
            Explore our diverse range of scientific departments, each offering comprehensive programs 
            designed to prepare students for successful careers in science and research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {departments.map((dept) => {
            const Icon = getIcon(dept.attributes.Name);
            const imageUrl = getStrapiImageUrl(dept.attributes.image);
            const description = dept.attributes.Description;
            // Handle blocks/richtext - for now, just show as string if possible
            const descriptionText = typeof description === 'string' 
              ? description 
              : 'Description available in Strapi';

            return (
              <div
                key={dept.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {imageUrl && (
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url('${imageUrl}')` }}
                  ></div>
                )}
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Icon className="w-8 h-8 text-blue-600 mr-3" />
                    <h3 className="text-blue-900">{dept.attributes.Name || 'Department'}</h3>
                  </div>
                  {descriptionText && (
                    <p className="text-gray-700 mb-4">{descriptionText}</p>
                  )}
                  {dept.attributes.Head && (
                    <p className="text-gray-600 mb-4">
                      <strong>Head:</strong> {dept.attributes.Head}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
