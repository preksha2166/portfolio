import {
  siClaude,
  siFastapi,
  siGithub,
  siGithubactions,
  siGooglegemini,
  siJavascript,
  siLangchain,
  siLeetcode,
  siMedium,
  siNextdotjs,
  siNodedotjs,
  siPypi,
  siPytest,
  siPython,
  siPytorch,
  siReact,
  siReddit,
  siScikitlearn,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siX,
  siGmail,
  siDevpost,
} from "simple-icons";
import type { Social } from "@/content/types";

const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const paths: Record<string, { path: string; hex: string }> = {
  github: siGithub,
  linkedin: { path: LINKEDIN, hex: "0A66C2" },
  kaggle: { path: "M5.5 1.5h3.2v10.2l6.1-6.4h4l-6.5 6.6 6.9 10.6h-3.9l-5.2-8.2-1.4 1.4v6.8H5.5z", hex: "20BEFF" },
  medium: siMedium,
  x: siX,
  reddit: siReddit,
  leetcode: siLeetcode,
  email: siGmail,
  pypi: siPypi,
  devpost: siDevpost,
  // tech logos used in the marquee
  python: siPython,
  typescript: siTypescript,
  javascript: siJavascript,
  pytorch: siPytorch,
  tensorflow: siTensorflow,
  "scikit-learn": siScikitlearn,
  fastapi: siFastapi,
  react: siReact,
  "next.js": siNextdotjs,
  "node.js": siNodedotjs,
  langchain: siLangchain,
  "claude api": siClaude,
  gemini: siGooglegemini,
  "github actions": siGithubactions,
  pytest: siPytest,
  tailwind: siTailwindcss,
};

export const brandColor = (name: string) => {
  const p = paths[name.toLowerCase()];
  return p ? `#${p.hex}` : undefined;
};

export function hasBrandIcon(name: string) {
  return Boolean(paths[name.toLowerCase()]);
}

export function BrandIcon({
  name,
  size = 18,
  className,
  colored = false,
}: {
  name: Social["platform"] | string;
  size?: number;
  className?: string;
  colored?: boolean;
}) {
  const icon = paths[name.toLowerCase()];
  if (!icon) return null;
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={colored ? `#${icon.hex}` : "currentColor"}
    >
      <path d={icon.path} />
    </svg>
  );
}
