export type TagVariant =
  | "three"
  | "websockets"
  | "react"
  | "vue"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  | "vitepress";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  vue: "Vue",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  vitepress: "VitePress",
} as const satisfies Record<TagVariant, string>;
