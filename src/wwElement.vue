<template>
  <div class="streak-container" :style="containerStyle" @click="handleClick">
    <div class="streak-button" :class="{ animated: animated }">
      <!-- Fire icon -->
      <div v-if="showIcon" class="fire-icon">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z"
                :fill="primaryColor" class="flame-main" />
          <path d="M12 6C12 6 10 8 10 10C10 11.1 10.9 12 12 12C13.1 12 14 11.1 14 10C14 8 12 6 12 6Z"
                :fill="accentColor" class="flame-inner" />
          <ellipse cx="12" cy="20" rx="8" ry="2" :fill="primaryColor" opacity="0.3" class="flame-shadow" />
        </svg>
      </div>

      <!-- Streak number -->
      <div class="streak-number">
        {{ displayCount }}
      </div>

      <!-- Label -->
      <div class="streak-label">
        {{ label }}
      </div>

      <!-- Sparkles -->
      <div v-if="animated" class="sparkles">
        <div class="sparkle sparkle-1" :style="{ background: accentColor }"></div>
        <div class="sparkle sparkle-2" :style="{ background: accentColor }"></div>
        <div class="sparkle sparkle-3" :style="{ background: accentColor }"></div>
        <div class="sparkle sparkle-4" :style="{ background: primaryColor }"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  computed: {
    containerStyle() {
      const size = this.content?.size || 100;
      const iconSize = this.content?.iconSize || 35;
      return {
        '--size': `${size}px`,
        '--icon-size': `${iconSize}%`,
        '--primary-color': this.content?.primaryColor || '#ff6b00',
        '--accent-color': this.content?.accentColor || '#fbbf24',
        '--bg-color': this.content?.backgroundColor || '#ffffff',
        '--text-color': this.content?.textColor || '#1f2937',
      };
    },
    displayCount() {
      return this.content?.streakCount || 0;
    },
    label() {
      return this.content?.label || 'Day Streak';
    },
    primaryColor() {
      return this.content?.primaryColor || '#ff6b00';
    },
    accentColor() {
      return this.content?.accentColor || '#fbbf24';
    },
    showIcon() {
      return this.content?.showIcon !== false;
    },
    animated() {
      return this.content?.animated !== false;
    },
  },
  methods: {
    handleClick() {
      this.$emit('trigger-event', {
        name: 'click',
        event: { streakCount: this.displayCount }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.streak-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
}

.streak-button {
  position: relative;
  width: var(--size);
  height: var(--size);
  background: var(--bg-color);
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: visible;

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15), 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }

  &.animated {
    animation: pulse 2s ease-in-out infinite;
  }
}

.fire-icon {
  width: var(--icon-size);
  height: var(--icon-size);
  position: relative;

  svg {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 2px 4px rgba(255, 107, 0, 0.3));
  }

  .flame-main {
    animation: flicker 1.5s ease-in-out infinite;
  }

  .flame-inner {
    animation: flicker 1.5s ease-in-out infinite 0.3s;
  }
}

@keyframes flicker {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.05);
  }
}

.streak-number {
  font-size: calc(var(--size) * 0.28);
  font-weight: 800;
  color: var(--text-color);
  line-height: 1;
  animation: countPop 0.5s ease-out;
}

@keyframes countPop {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.streak-label {
  font-size: calc(var(--size) * 0.11);
  font-weight: 600;
  color: var(--text-color);
  opacity: 0.7;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  text-align: center;
  padding: 0 8px;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.08);
  }
  50% {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.08),
                0 0 20px var(--primary-color), 0 0 40px var(--accent-color);
  }
}

.sparkles {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.sparkle {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  animation: sparkle 2s ease-in-out infinite;
}

.sparkle-1 {
  top: 10%;
  right: 15%;
  animation-delay: 0s;
}

.sparkle-2 {
  top: 20%;
  left: 10%;
  animation-delay: 0.5s;
}

.sparkle-3 {
  bottom: 20%;
  right: 10%;
  animation-delay: 1s;
}

.sparkle-4 {
  bottom: 15%;
  left: 15%;
  animation-delay: 1.5s;
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.5) rotate(180deg);
  }
}
</style>
