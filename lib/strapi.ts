// Strapi API utility functions
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiEntity {
  id: number;
  attributes: Record<string, unknown>;
}

export interface StrapiImage {
  data: {
    id: number;
    attributes: {
      url: string;
      alternativeText?: string;
      width?: number;
      height?: number;
    };
  } | null;
}

export interface StrapiImages {
  data: Array<{
    id: number;
    attributes: {
      url: string;
      alternativeText?: string;
      width?: number;
      height?: number;
    };
  }>;
}

/**
 * Get the full URL for a Strapi image
 */
export function getStrapiImageUrl(image: StrapiImage | StrapiImages | null | undefined): string {
  if (!image) {
    return '/placeholder-image.jpg'; // Fallback image
  }

  // Handle single image
  if ('data' in image && image.data && !Array.isArray(image.data)) {
    const url = image.data.attributes.url;
    return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
  }

  // Handle multiple images (array)
  if ('data' in image && Array.isArray(image.data) && image.data.length > 0) {
    const url = image.data[0].attributes.url;
    return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
  }

  return '/placeholder-image.jpg';
}

/**
 * Get multiple image URLs from Strapi
 */
export function getStrapiImageUrls(images: StrapiImages | null | undefined): string[] {
  if (!images || !images.data || !Array.isArray(images.data)) {
    return [];
  }

  return images.data.map((img) => {
    const url = img.attributes.url;
    return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
  });
}

/**
 * Fetch data from Strapi API
 */
export async function fetchStrapi<T>(
  endpoint: string,
  options?: {
    populate?: string | string[];
    filters?: Record<string, unknown>;
    sort?: string | string[];
    pagination?: {
      page?: number;
      pageSize?: number;
    };
    locale?: string; // For i18n support
  }
): Promise<StrapiResponse<T>> {
  const url = new URL(`${STRAPI_URL}/api${endpoint}`);

  // Build query parameters
  const params: Record<string, string> = {};

  // Handle locale for i18n (default to 'en' if not specified, or use 'all' to get all locales)
  if (options?.locale) {
    params.locale = options.locale;
  }

  // Handle populate
  if (options?.populate) {
    if (Array.isArray(options.populate)) {
      params.populate = options.populate.join(',');
    } else {
      params.populate = options.populate;
    }
  } else {
    // Default populate for images
    params.populate = '*';
  }

  // Handle filters
  if (options?.filters) {
    Object.entries(options.filters).forEach(([key, value]) => {
      params[`filters[${key}]`] = String(value);
    });
  }

  // Handle sort
  if (options?.sort) {
    if (Array.isArray(options.sort)) {
      params.sort = options.sort.join(',');
    } else {
      params.sort = options.sort;
    }
  }

  // Handle pagination
  if (options?.pagination) {
    if (options.pagination.page) {
      params['pagination[page]'] = String(options.pagination.page);
    }
    if (options.pagination.pageSize) {
      params['pagination[pageSize]'] = String(options.pagination.pageSize);
    }
  }

  // Add query parameters to URL
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  try {
    const apiUrl = url.toString();
    console.log(`Fetching from Strapi: ${apiUrl}`);
    
    const response = await fetch(apiUrl, {
      cache: 'no-store', // Always fetch fresh data on client side
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => response.statusText);
      console.error(`Strapi API error (${response.status}):`, errorText);
      throw new Error(`Strapi API error: ${response.status} ${response.statusText}. ${errorText}`);
    }

    const data = await response.json();
    console.log(`Strapi response for ${endpoint}:`, data);
    return data;
  } catch (error) {
    console.error(`Error fetching from Strapi (${endpoint}):`, error);
    throw error;
  }
}

/**
 * Fetch a single entity by ID
 */
export async function fetchStrapiEntity<T>(
  endpoint: string,
  id: number | string,
  options?: {
    populate?: string | string[];
  }
): Promise<T> {
  const response = await fetchStrapi<T>(`${endpoint}/${id}`, options);
  return response.data as T;
}

/**
 * Fetch all entities (handles pagination automatically)
 */
export async function fetchStrapiCollection<T>(
  endpoint: string,
  options?: {
    populate?: string | string[];
    filters?: Record<string, unknown>;
    sort?: string | string[];
    limit?: number;
    locale?: string; // For i18n support
  }
): Promise<T[]> {
  const response = await fetchStrapi<T[]>(endpoint, {
    ...options,
    pagination: {
      pageSize: options?.limit || 100,
    },
  });

  // Strapi returns data as an array in the data field
  if (Array.isArray(response.data)) {
    return response.data;
  }

  return [];
}

// Type definitions for content types
export interface Hero {
  id: number;
  attributes: {
    title: string;
    subtitle?: string;
    image?: StrapiImage;
    ctaText?: string;
    ctaLink?: string;
    publishedAt?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

export interface Department {
  id: number;
  attributes: {
    Name?: string;
    Description?: unknown; // Blocks type
    Head?: string;
    image?: StrapiImages;
    publishedAt?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

export interface News {
  id: number;
  attributes: {
    title?: string;
    content?: unknown; // Blocks type
    cover_image?: StrapiImages;
    published?: string;
    publishedAt?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

export interface About {
  id: number;
  attributes: {
    title: string;
    description?: string;
    studentsEnrolled?: number;
    academicPrograms?: number;
    researchProjects?: number;
    yearsOfExcellence?: number;
    publishedAt?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

