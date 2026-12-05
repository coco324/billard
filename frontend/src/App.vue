<script setup lang="ts">
import GameCanvas from './components/GameCanvas.vue';
</script>

<template>
  <main class="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col items-center justify-center gap-6 p-6">
    <h1 class="text-3xl font-bold tracking-wide">Billiard</h1>
    <GameCanvas />
  </main>
</template>
