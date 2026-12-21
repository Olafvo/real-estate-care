<script lang="ts" setup>
import MobileNav from '@/components/MobileNav.vue';
import DesktopNav from '@/components/DesktopNav.vue';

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

        <MobileNav v-if="mobile" />
        <DesktopNav v-else />

        <v-main class="relative z-1 flex flex-col">
            <RouterView />
        </v-main>

</template>