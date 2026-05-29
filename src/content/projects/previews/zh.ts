import thumbnailFengfengNote from "../../../assets/thumbnails/fengfeng-note.png";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "风风笔记",
    slug: "fengfeng-note",
    thumbnail: thumbnailFengfengNote,
    description: "风风的前端成长之路",
  },
] as const satisfies ProjectPreview[];
