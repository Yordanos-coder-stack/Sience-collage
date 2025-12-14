# Implementation Documentation

## Overview
This document describes the implementation of interactive navigation, user authentication safeguards, and admin access integration.

## New Routes Added

### About Pages
- `/about/history` - History page
- `/about/mission-vision` - Mission & Vision page
- `/about/leadership` - Leadership page
- `/about/accreditation` - Accreditation page

### Department Pages
- `/departments/mathematics` - Mathematics Department
- `/departments/physics` - Physics Department
- `/departments/chemistry` - Chemistry Department
- `/departments/biology` - Biology Department
- `/departments/computer-science` - Computer Science Department
- `/departments/statistics` - Statistics Department

### Research Pages
- `/research/research-areas` - Research Areas
- `/research/publications` - Publications
- `/research/projects` - Research Projects
- `/research/collaborations` - Collaborations

### News Pages
- `/news/latest-news` - Latest News
- `/news/events` - Events
- `/news/announcements` - Announcements
- `/news/newsletter` - Newsletter

### Contact Pages
- `/contact/contact-information` - Contact Information
- `/contact/location` - Location
- `/contact/staff-directory` - Staff Directory
- `/contact/feedback` - Feedback

### Admin Pages
- `/admin/login` - Admin Sign-In page

## Navigation Implementation

All dropdown menu items in the Header component now use Next.js `Link` components for client-side navigation. This provides:
- Fast, interactive navigation without full page reloads
- SEO-friendly URLs
- Proper Next.js routing

The navigation structure is maintained in the `Header` component's `navItems` object, making it easy to update routes in the future.

## User Authentication

### Sign-Up Flow

The sign-up process is implemented in `frontend/lib/auth.ts` and connected to the Strapi backend via the users-permissions plugin.

#### Duplicate Prevention

Duplicate account prevention is enforced at **both frontend and backend levels**:

1. **Frontend Validation**: The sign-up form validates that passwords match before submission.

2. **Backend Validation**: When a user attempts to register:
   - The registration request is sent to Strapi's `/api/auth/local/register` endpoint
   - Strapi checks if a user with the same email or username already exists in the database
   - If a duplicate is found, Strapi returns an error
   - The frontend catches this error and displays: **"This account already exists"**

3. **Database Constraints**: Strapi's users-permissions plugin enforces unique constraints on both `email` and `username` fields at the database level, ensuring no duplicates can be created even if validation is bypassed.

#### Error Handling

The exact error message **"This account already exists"** is displayed when:
- A user tries to register with an email that already exists
- A user tries to register with a username that already exists

The error is caught from Strapi's response and normalized to show the consistent message.

### Login Flow

Users can log in using either their email or username (Strapi's `identifier` field accepts both). Upon successful login:
- JWT token is stored in `localStorage`
- User data is stored in `localStorage`
- The authentication dialog closes
- The page refreshes to reflect the logged-in state

## Admin Authentication

### Admin Login Flow

1. **Access Point**: An "Admin Login" button is located in the Footer component
2. **Navigation**: Clicking the button navigates to `/admin/login`
3. **Authentication Form**: The Admin Sign-In page requires:
   - Username (email address for Strapi admin)
   - Password
   - "Next" button to submit

4. **Authentication Process**:
   - Credentials are sent to Strapi's `/admin/login` endpoint
   - Upon successful authentication, the admin is redirected to `http://localhost:1337/admin` (Strapi Admin Dashboard)

### Admin as User Capability

Strapi's role-based system allows administrators to:
- Have admin accounts in the `admin_users` table (separate from regular users)
- Access the Strapi Admin Dashboard
- Be assigned roles with permissions to access user-level features
- Use the same authentication system without creating duplicate user records

The implementation uses Strapi's built-in admin authentication system, which is separate from the users-permissions plugin used for regular users.

## Environment Variables

Required environment variables:

```env
# Frontend (.env.local)
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

The Strapi backend URL should be configured in the frontend's environment variables. Default is `http://localhost:1337` if not specified.

## API Utilities

### `frontend/lib/auth.ts`

This module provides authentication functions:

- `registerUser(data: SignUpData)` - Registers a new user with duplicate checking
- `loginUser(data: LoginData)` - Logs in a regular user
- `loginAdmin(data: AdminLoginData)` - Authenticates an admin user
- `checkUserExists(email: string, username: string)` - Checks if a user exists (internal use)

All functions return objects with either `{ user, jwt }` on success or `{ error }` on failure.

## Security Considerations

1. **Backend Validation**: All duplicate checks are enforced at the Strapi backend level, not just frontend
2. **JWT Storage**: User tokens are stored in `localStorage` (consider httpOnly cookies for production)
3. **Error Messages**: Generic error messages are shown to users to prevent information leakage
4. **Password Handling**: Passwords are never logged or exposed in error messages

## Future Enhancements

- Add session management for logged-in users
- Implement logout functionality
- Add protected routes for authenticated users
- Enhance admin role management
- Add password reset functionality (UI exists, needs backend integration)

