/** @type {import('next').NextConfig} */
const nextConfig = {
  // 旧ページと個別のルートを残し、トップだけを静的なMUSUBU 6.0に切り替える。
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/musubu-60/home.html" }],
      afterFiles: [],
      fallback: []
    };
  },
  async redirects() {
    return [
      {
        source: "/v1-clean",
        destination: "/",
        permanent: true
      }
    ];
  },
  experimental: {
    cpus: 1,
    parallelServerBuildTraces: false,
    parallelServerCompiles: false,
    webpackBuildWorker: false,
    workerThreads: true
  }
};

export default nextConfig;
