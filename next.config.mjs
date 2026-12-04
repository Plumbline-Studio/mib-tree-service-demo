/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Old sample links keep working and land on the new layout.
  async redirects() {
    return [
      { source: "/setups", destination: "/plan", permanent: false },
      { source: "/setups/hub", destination: "/hub", permanent: false },
      { source: "/setups/wall", destination: "/hub/big-screen", permanent: false },
      { source: "/setups/roles", destination: "/phone", permanent: false },
      { source: "/setups/flow", destination: "/ideas/flow", permanent: false },
      { source: "/setups/stock", destination: "/ideas/stock", permanent: false },
      { source: "/setups/inbox", destination: "/ideas/inbox", permanent: false },
      { source: "/ideas", destination: "/plan", permanent: false },
    ];
  },
};
export default nextConfig;
