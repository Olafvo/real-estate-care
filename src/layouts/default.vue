<script lang="ts" setup>
import DesktopLayout from '@/layouts/DesktopLayout.vue';
import MobileLayout from '@/layouts/MobileLayout.vue';

import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

</script>

<template>
        <v-app-bar app flat class="bg-transparent">
            <v-toolbar-title>
                <picture>
                    <source srcset="@/assets/LogoTextH.svg" media="(max-width: 600px)" />
                    <img class="h-[40px] max-w-[220px] object-contain block" src="@/assets/LogoTextH.svg" alt="Real Estate Care" />
                </picture>
            </v-toolbar-title>
        </v-app-bar>

        <MobileLayout v-if="mobile" />
        <DesktopLayout v-else />
</template>