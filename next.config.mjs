/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.owoshop.com.tr" }],
        destination: "https://owoshop.com.tr/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
