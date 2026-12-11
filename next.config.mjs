/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/dosen",
        destination: "/kepengurusan",
        permanent: true,
      },
      {
        source: "/dosen/:path*",
        destination: "/kepengurusan",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "xysvbrrvqnfxkdhlaaul.supabase.co",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
