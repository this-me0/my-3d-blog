<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import ButtonRound from "./ButtonRound.vue";
import { t } from "../i18n/utils/translate";

import type { SocialLink } from "../content/social";

const props = defineProps<{
  item: Extract<SocialLink, { name: "wechat" }>;
  variant?: "theme" | "background";
}>();

const rootRef = ref<HTMLElement | null>(null);
const open = ref(false);
const popoverStyle = ref<Record<string, string>>({});

const updatePosition = () => {
  const el = rootRef.value;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  popoverStyle.value = {
    left: `${rect.left + rect.width / 2}px`,
    top: `${rect.top - 12}px`,
    transform: "translate(-50%, -100%)",
  };
};

const show = () => {
  updatePosition();
  open.value = true;
};

const hide = () => {
  open.value = false;
};

onMounted(() => {
  window.addEventListener("scroll", updatePosition, true);
  window.addEventListener("resize", updatePosition);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updatePosition, true);
  window.removeEventListener("resize", updatePosition);
});
</script>

<template>
  <div ref="rootRef" class="social-wechat" @mouseenter="show" @mouseleave="hide" @focusin="show" @focusout="hide">
    <button
      type="button"
      class="social-wechat-trigger"
      :aria-label="t('wechat')"
      :aria-expanded="open"
      data-cursor="circle-white"
      data-hoversound="hover"
    >
      <ButtonRound renderAs="div" :variant="props.variant ?? 'theme'" class="children-unclickable social-wechat-icon-wrap">
        <img :src="props.item.iconSrc" alt="" class="social-wechat-icon" width="24" height="24" />
      </ButtonRound>
    </button>

    <Teleport to="body">
      <div
        v-show="open"
        class="social-wechat-popover"
        :style="popoverStyle"
        role="tooltip"
        @mouseenter="show"
        @mouseleave="hide"
      >
        <img :src="props.item.qrSrc" :alt="t('wechat-qr-alt')" class="social-wechat-qr" width="160" height="160" />
      </div>
    </Teleport>
  </div>
</template>

<style scoped lang="scss">
.social-wechat {
  position: relative;
}

.social-wechat-trigger {
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
}

.social-wechat-icon-wrap {
  --icon-color: currentColor;
}

.social-wechat-icon {
  display: block;
  width: var(--icon-size-sm, 24px);
  height: var(--icon-size-sm, 24px);
  object-fit: contain;
}
</style>

<style lang="scss">
.social-wechat-popover {
  position: fixed;
  z-index: 10000;
  padding: var(--space-sm);
  border-radius: var(--radius-md);
  background: var(--color-background-300, var(--color-beige-400));
  border: var(--stroke-sm) solid var(--color-cyan-400);
  box-shadow: 0 8px 24px rgb(0 0 0 / 12%);
  pointer-events: auto;

  &::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 8px solid transparent;
    border-top-color: var(--color-cyan-400);
  }
}

.social-wechat-qr {
  display: block;
  width: 160px;
  height: 160px;
  object-fit: contain;
  border-radius: var(--radius-sm);
  background: #fff;
}
</style>
