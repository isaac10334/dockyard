import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: [
    "@dockyard/common",
    "@dockyard/dock-core",
    "@dockyard/dock-react",
    "@dockyard/loom",
  ],
}

export default nextConfig
