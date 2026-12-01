/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  async redirects() {
    return [
      // Recordings are read-only: old edit links lead to the plain view page
      {
        source: "/:mod/roles/:role/records/:record/auth/:token",
        destination: "/:mod/roles/:role/records/:record",
        permanent: false,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/manifest.json",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET" },
          {
            key: "Access-Control-Allow-Headers",
            value: "X-Requested-With, content-type, Authorization",
          },
        ],
      },

      // Posting permissions shall be possible from third party apps
      {
        source: "/api/permissions",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ]
  },
}

module.exports = nextConfig
