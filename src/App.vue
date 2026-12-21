<script lang="ts" setup>
  import DefaultLayout from '@/layouts/Default.vue';

</script>


<template>
  <v-app>
    <DefaultLayout />
    <div
      class="fixed top-0 right-0 w-[80vw] aspect-square max-h-50 bg-no-repeat bg-contain"
      :style="{ background: 'url(/images/WaveTop.svg) no-repeat top right / contain' }"
    />
  </v-app>
</template>

