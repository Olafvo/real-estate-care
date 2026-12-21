<script setup lang="ts">
import Page from '@/components/Page.vue';

import { navItems } from '@/navigation.ts';

</script>

<template>
  <Page>
    <img class="mb-4 w-[150px]" src="@/assets/LogoTextV.svg" alt="Real Estate Care" />

    <div class="flex flex-col gap-2 mt-24">
      <v-btn v-for="item in navItems" :key="item.to" :to="item.to" class="justify-start" color="primary" :prepend-icon="item.icon">
        {{ item.title }}
      </v-btn>
    </div>

  </Page>
</template>