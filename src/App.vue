<script lang="ts" setup>
  import DefaultLayout from '@/layouts/Default.vue';
</script>


<template>
  <v-app>
    <DefaultLayout />
    <div
      class="fixed top-0 right-0 w-[80vw] aspect-square max-h-50 bg-no-repeat bg-contain pointer-events-none"
      :style="{ background: 'url(/images/WaveTop.svg) no-repeat top right / contain' }"
    />
    <div
      class="fixed bottom-0 left-0 w-screen aspect-square max-h-80 bg-no-repeat bg-contain pointer-events-none"
      :style="{ background: 'url(/images/WaveBottom.svg) no-repeat bottom left / contain' }"
    />
  </v-app>
</template>

