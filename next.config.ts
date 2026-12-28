import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CLAUDE.md is our only instruction file for AI tools, so do not generate AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
