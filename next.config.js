/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable experimental tracing to avoid EPERM errors on Windows
  experimental: {
    instrumentationHook: false,
  },
}

module.exports = nextConfig;
