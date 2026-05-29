import wechatQrSrc from "../assets/images/social/wechat-qr.png";

export const WECHAT_ICON_SRC = "/images/social/wechat-icon.svg";
export const WECHAT_QR_SRC = wechatQrSrc;

type SocialName = "mail" | "github" | "instagram" | "linkedin" | "x" | "wechat";

export type SocialLink =
  | { name: "wechat"; iconSrc: string; qrSrc: string }
  | { name: Exclude<SocialName, "wechat">; url: string };

export const isWechatLink = (item: SocialLink): item is Extract<SocialLink, { name: "wechat" }> =>
  item.name === "wechat";

export const social: SocialLink[] = [
  { url: "https://github.com/this-me0", name: "github" },
  {
    name: "wechat",
    iconSrc: WECHAT_ICON_SRC,
    qrSrc: WECHAT_QR_SRC,
  },
];
