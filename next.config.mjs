/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: 'api.astronomyapi.com' }] },
}
export default nextConfig
