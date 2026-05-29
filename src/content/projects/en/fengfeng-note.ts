import fengfengNote0 from "../../../assets/images/projects/fengfeng-note/fengfeng-note-0.png";
import fengfengNote1 from "../../../assets/images/projects/fengfeng-note/fengfeng-note-1.png";
import fengfengNote2 from "../../../assets/images/projects/fengfeng-note/fengfeng-note-2.png";
import fengfengNote3 from "../../../assets/images/projects/fengfeng-note/fengfeng-note-3.png";

import type { ProjectContent } from "../../types";

export default {
  title: "风风笔记",
  theme: "light",
  tags: ["vitepress", "vue", "javascript"],
  live: "https://hanfeng-dev.github.io/hanfeng/",
  description:
    "知识是进步的阶梯，争取每天都有知识点更新。<br/><br/>基于 VitePress 搭建的个人前端笔记站，整理前端物语、源码阅读、Workflow、提效工具与踩坑记录等内容，记录学习与成长。",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: fengfengNote0,
        alt: "项目首页",
        caption: "项目首页",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fengfengNote1,
        alt: "前端导航",
        caption: "前端导航",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fengfengNote2,
        alt: "前端知识",
        caption: "前端知识",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fengfengNote3,
        alt: "关于我",
        caption: "关于我",
      },
    },
  ],
} as const satisfies ProjectContent;
