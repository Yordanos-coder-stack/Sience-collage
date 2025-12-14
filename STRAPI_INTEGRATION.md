# Strapi Content Types Integration Guide

This document explains how the frontend components are connected to Strapi content types.

## Overview

All frontend components now fetch data dynamically from Strapi CMS. The connection is handled through the `frontend/lib/strapi.ts` utility file, which provides functions to fetch and format Strapi data.

## API Utility (`frontend/lib/strapi.ts`)

The main utility file provides:

- **`fetchStrapiCollection<T>()`** - Fetches a collection of content types
- **`fetchStrapiEntity<T>()`** - Fetches a single entity by ID
- **`getStrapiImageUrl()`** - Formats Strapi image URLs correctly
- **Type definitions** - TypeScript interfaces for all content types

## Connected Components

### 1. Hero Slider (`components/HeroSlider.tsx`)

**Strapi Content Type:** `Hero` (`/api/heroes`)

**Fields Used:**
- `title` (string, required)
- `subtitle` (string, optional)
- `image` (media, single image)
- `ctaText` (string, optional)
- `ctaLink` (string, optional)

**How to Add Content:**
1. Go to Strapi Admin → Content Manager → Hero
2. Click "Create new entry"
3. Fill in:
   - Title (required)
   - Subtitle (optional)
   - Upload an image
   - CTA Text and Link (optional)
4. Click "Save" and "Publish"

**Note:** The component displays all published heroes in a slider. Make sure to publish entries for them to appear.

---

### 2. Departments (`components/Departments.tsx`)

**Strapi Content Type:** `Department` (`/api/departments`)

**Fields Used:**
- `Name` (string)
- `Description` (blocks/richtext)
- `Head` (string, department head name)
- `image` (media, multiple images - uses first one)
- `programs` (relation to Program content type)
- `staff` (relation to Staff content type)

**How to Add Content:**
1. Go to Strapi Admin → Content Manager → Departments
2. Click "Create new entry"
3. Fill in:
   - Name (e.g., "Biology", "Chemistry")
   - Description (use the rich text editor)
   - Head (name of department head)
   - Upload images
   - Link to Programs (if created)
4. Click "Save" and "Publish"

**Note:** The component automatically assigns icons based on department name keywords (biology, chemistry, mathematics, physics, computer science).

---

### 3. News (`components/News.tsx`)

**Strapi Content Type:** `News` (`/api/news`)

**Fields Used:**
- `title` (string)
- `content` (blocks/richtext)
- `cover_image` (media, multiple images - uses first one)
- `published` (datetime)

**How to Add Content:**
1. Go to Strapi Admin → Content Manager → News
2. Click "Create new entry"
3. Fill in:
   - Title
   - Content (use the rich text editor)
   - Upload cover image(s)
   - Set published date
4. Click "Save" and "Publish"

**Note:** The component displays the 3 most recent news items sorted by published date.

---

### 4. About (`components/About.tsx`)

**Strapi Content Type:** `About` (`/api/abouts`)

**Fields Used:**
- `title` (string, required)
- `description` (richtext)
- `studentsEnrolled` (integer)
- `academicPrograms` (integer)
- `researchProjects` (integer)
- `yearsOfExcellence` (integer)

**How to Add Content:**
1. Go to Strapi Admin → Content Manager → About
2. Click "Create new entry"
3. Fill in:
   - Title
   - Description (use rich text editor)
   - Statistics numbers:
     - Students Enrolled
     - Academic Programs
     - Research Projects
     - Years of Excellence
4. Click "Save" and "Publish"

**Note:** The component displays the most recent about entry. Statistics are displayed with a "+" suffix.

---

## API Endpoints

All content is fetched from:
- Base URL: `http://localhost:1337` (or `NEXT_PUBLIC_STRAPI_URL` from `.env.local`)
- API Path: `/api/{content-type}`

Example endpoints:
- `/api/heroes` - Get all heroes
- `/api/departments` - Get all departments
- `/api/news` - Get all news
- `/api/abouts` - Get all about entries

## Image Handling

Strapi images are automatically formatted:
- If image URL starts with `http`, it's used as-is
- Otherwise, the Strapi base URL is prepended
- Fallback placeholder is used if no image is available

## Populate Relations

The API utility automatically populates related content:
- Images are populated with `populate: ['image']` or `populate: ['cover_image']`
- Relations like `programs` and `staff` can be populated with `populate: ['programs', 'staff']`

## Caching

The frontend uses Next.js caching:
- Data is revalidated every 60 seconds
- This ensures fresh content while maintaining performance

## Environment Variables

Make sure your `.env.local` file in the frontend directory contains:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

## Testing the Connection

1. **Start Strapi backend:**
   ```bash
   cd backend
   npm run develop
   ```

2. **Start Next.js frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Add content in Strapi:**
   - Log in to `http://localhost:1337/admin`
   - Create entries in each content type
   - Make sure to **Publish** entries (not just save as draft)

4. **View on frontend:**
   - Visit `http://localhost:3000`
   - Content should appear automatically

## Troubleshooting

### Content Not Appearing

1. **Check if content is published:**
   - In Strapi, entries must be in "Published" status, not "Draft"

2. **Check browser console:**
   - Open browser DevTools → Console
   - Look for any API errors

3. **Check Strapi API directly:**
   - Visit `http://localhost:1337/api/heroes` in your browser
   - You should see JSON data

4. **Check environment variable:**
   - Ensure `NEXT_PUBLIC_STRAPI_URL` is set correctly
   - Restart Next.js dev server after changing `.env.local`

### Images Not Loading

1. **Check image URLs:**
   - Images should be uploaded in Strapi Media Library
   - Make sure images are assigned to content entries

2. **Check CORS:**
   - Strapi should allow requests from `http://localhost:3000`
   - Check `backend/config/middlewares.ts` for CORS configuration

### Type Errors

- All TypeScript types are defined in `frontend/lib/strapi.ts`
- If you add new fields to Strapi content types, update the TypeScript interfaces

## Next Steps

1. **Add content in Strapi:**
   - Create at least one entry in each content type
   - Publish all entries

2. **Customize fields:**
   - You can add more fields to content types in Strapi
   - Update the TypeScript interfaces in `strapi.ts` to match

3. **Add more components:**
   - Follow the same pattern used in existing components
   - Use `fetchStrapiCollection()` or `fetchStrapiEntity()` to fetch data

4. **Handle rich text:**
   - For blocks/richtext fields, you may need a rich text renderer
   - Consider using a library like `@strapi/blocks-react-renderer` for blocks

