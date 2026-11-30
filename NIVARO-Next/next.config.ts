import type { NextConfig } from 'next';
const config: NextConfig = { images: { remotePatterns: [{protocol:'https',hostname:'ecommerce.routemisr.com',pathname:'/**'}] }, poweredByHeader:false };
export default config;
