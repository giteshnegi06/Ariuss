/** @type {import('next').NextConfig} */
const nextConfig = {
  // The runtime wires DOM listeners once per page load; keep effects single-run in dev too.
  reactStrictMode: false,
};

export default nextConfig;
