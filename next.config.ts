import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CLAUDE.md is our only instruction file for AI tools, so do not generate AGENTS.md.
  agentRules: false,
  // In development, Next.js would otherwise log the text of resumes and job posts.
  logging: { serverFunctions: false },
  experimental: { agentUpgrade: false },
};

export default nextConfig;
