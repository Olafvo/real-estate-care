<script lang="ts" setup>
  import DefaultLayout from '@/layouts/default.vue'

</script>


<template>
  <v-app class="relative isolate">

    <div
      class="fixed top-0 right-0 w-[70vw] aspect-square max-h-50 bg-no-repeat bg-contain"
      :style="{ background: 'url(/images/WaveTop.svg) no-repeat top right / contain' }"
    />
    <DefaultLayout />
  </v-app>
</template>

