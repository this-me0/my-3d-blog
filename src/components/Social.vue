<script setup lang="ts">
import Github from "./icons/Github.vue";
import Linkedin from "./icons/Linkedin.vue";
import Instagram from "./icons/Instagram.vue";
import Mail from "./icons/Mail.vue";
import X from "./icons/X.vue";
import Link from "./Link.vue";
import SocialWechat from "./SocialWechat.vue";
import { t } from "../i18n/utils/translate";
import ButtonRound from "./ButtonRound.vue";
import { isWechatLink, social } from "../content/social";

import type { SocialLink } from "../content/social";

const props = defineProps<{
  variant?: "theme" | "background";
}>();

const icons = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  x: X,
  instagram: Instagram,
} as const;

const getAriaLabel = (item: SocialLink) => {
  if (isWechatLink(item)) return t("wechat");
  return `${t("go-to")} ${item.name.charAt(0).toUpperCase() + item.name.slice(1)}`;
};
</script>

<template>
  <div class="social">
    <template v-for="item in social" :key="item.name">
      <SocialWechat v-if="isWechatLink(item)" :item="item" :variant="props.variant" />
      <Link
        v-else
        external
        :href="item.url"
        :aria-label="getAriaLabel(item)"
        class="social-link"
        data-cursor="circle-white"
      >
        <ButtonRound
          renderAs="div"
          :variant="props.variant ?? 'theme'"
          class="children-unclickable"
          data-hoversound="hover"
        >
          <component :is="icons[item.name]" :aria-label="getAriaLabel(item)" external />
        </ButtonRound>
      </Link>
    </template>
  </div>
</template>

<style scoped lang="scss">
.social {
  display: flex;
  gap: var(--space-md);
  align-items: center;
}
</style>
