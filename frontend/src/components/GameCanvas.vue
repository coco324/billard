<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { Game } from '../game/core/Game';

const canvas = ref<HTMLCanvasElement | null>(null);
let game: Game | null = null;

onMounted(() => {
  if (!canvas.value) return;
  game = new Game(canvas.value);
  game.start();
});

onBeforeUnmount(() => {
  game?.stop();
  game = null;
});
</script>

<template>
  <canvas ref="canvas" class="max-w-full rounded-2xl shadow-2xl shadow-black/60" />
</template>
