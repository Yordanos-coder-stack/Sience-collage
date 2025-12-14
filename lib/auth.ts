// Authentication utilities for Strapi backend

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export interface SignUpData {
  username: string;
  email: string;
  password: string;
  name?: string;
}

export interface LoginData {
  identifier: string; // email or username
  password: string;
}

export interface AdminLoginData {
  email: string;
  password: string;
}

export interface StrapiUser {
  id: number;
  username: string;
  email: string;
  provider?: string;
  confirmed?: boolean;
  blocked?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

/**
 * Check if a user with the given email or username already exists
 * Note: Strapi users-permissions plugin doesn't expose users endpoint by default
 * We'll rely on the registration endpoint to return an error if user exists
 */
export async function checkUserExists(email: string, username: string): Promise<boolean> {
  try {
    // Try to register with a dummy password to check if user exists
    // This is a workaround since Strapi doesn't expose users endpoint
    const testResponse = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        email: email,
        password: 'dummy_check_password_12345',
      }),
    });

    const result = await testResponse.json();
    
    // If registration fails with "already taken" error, user exists
    if (!testResponse.ok) {
      const errorMessage = result.error?.message?.toLowerCase() || '';
      if (errorMessage.includes('already') || 
          errorMessage.includes('taken') || 
          errorMessage.includes('exists') ||
          errorMessage.includes('duplicate')) {
        return true;
      }
    }

    return false;
  } catch (error) {
    console.error('Error checking user existence:', error);
    // If check fails, let registration attempt proceed and handle error there
    return false;
  }
}

/**
 * Register a new user via Strapi users-permissions plugin
 */
export async function registerUser(data: SignUpData): Promise<{ user?: StrapiUser; jwt?: string; error?: string }> {
  try {
    // Register the user - Strapi will return an error if user already exists
    const response = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: data.username,
        email: data.email,
        password: data.password,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      // Check if error is due to duplicate account
      const errorMessage = result.error?.message?.toLowerCase() || '';
      if (errorMessage.includes('already') || 
          errorMessage.includes('taken') || 
          errorMessage.includes('exists') ||
          errorMessage.includes('duplicate') ||
          errorMessage.includes('unique')) {
        return { error: 'This account already exists' };
      }
      return { error: result.error?.message || 'Registration failed' };
    }

    return { user: result.user, jwt: result.jwt };
  } catch (error) {
    console.error('Registration error:', error);
    return { error: 'An error occurred during registration' };
  }
}

/**
 * Login a user via Strapi users-permissions plugin
 */
export async function loginUser(data: LoginData): Promise<{ user?: StrapiUser; jwt?: string; error?: string }> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/auth/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier: data.identifier,
        password: data.password,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      return { error: result.error?.message || 'Login failed' };
    }

    return { user: result.user, jwt: result.jwt };
  } catch (error) {
    console.error('Login error:', error);
    return { error: 'An error occurred during login' };
  }
}

/**
 * Authenticate admin and get admin JWT token
 * Note: Strapi admin authentication endpoint format
 */
export async function loginAdmin(data: AdminLoginData): Promise<{ token?: string; error?: string }> {
  try {
    // Try the admin login endpoint
    const response = await fetch(`${STRAPI_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include credentials for CORS
      body: JSON.stringify({
        email: data.email,
        password: data.password,
      }),
    });

    // Check if response is ok before trying to parse JSON
    if (!response.ok) {
      let errorMessage = 'Admin login failed';
      try {
        const errorData = await response.json();
        errorMessage = errorData.error?.message || errorData.message || errorData.error || errorMessage;
        console.error('Admin login error response:', errorData);
      } catch {
        // If JSON parsing fails, use status text
        errorMessage = `${response.status} ${response.statusText}` || errorMessage;
        console.error('Admin login HTTP error:', response.status, response.statusText);
      }
      return { error: errorMessage };
    }

    let result;
    try {
      result = await response.json();
    } catch (e) {
      console.error('Failed to parse JSON response:', e);
      return { error: 'Invalid response format from server' };
    }

    // Strapi admin login response format can vary
    // Try different possible response structures
    const token = result.data?.token || result.token || result.jwt || result.data?.jwt;
    
    if (!token) {
      console.error('Admin login response (no token):', result);
      return { error: 'Login successful but no authentication token received. Please try logging in directly at the Strapi admin panel.' };
    }

    return { token };
  } catch (error: unknown) {
    console.error('Admin login network error:', error);
    // Check if it's a CORS or network error
    const errorObj = error as { message?: string };
    if (errorObj.message?.includes('CORS') || errorObj.message?.includes('Failed to fetch')) {
      return { error: 'Cannot connect to Strapi server. Please ensure the backend is running and CORS is configured.' };
    }
    // Provide more specific error message
    const errorMessage = errorObj.message || 'An error occurred during admin login';
    return { error: errorMessage };
  }
}

