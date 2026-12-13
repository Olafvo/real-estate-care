<script lang="ts" setup>
import DesktopLayout from '@/layouts/DesktopLayout.vue'
import MobileLayout from '@/layouts/MobileLayout.vue'

import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()
</script>

<template>
    <v-layout>
        <v-app-bar app class="toolbar" flat>
            <img src="@/assets/WaveTop.svg" alt="Header Background" class="toolbar-wave" />
            <v-toolbar-title>
                <picture>
                    <source srcset="@/assets/LogoTextH.svg" media="(max-width: 600px)" />
                    <img class="toolbar-logo" src="@/assets/LogoTextH.svg" alt="Real Estate Care" />
                </picture>
            </v-toolbar-title>
        </v-app-bar>

        <MobileLayout v-if="mobile" />
        <DesktopLayout v-else />

    </v-layout>
</template>

<style scoped>
.toolbar {
    background-color: transparent;
}

.toolbar-wave {
    position: absolute;
    top: 0;
    right: 0;
    height: 100%;
    object-fit: fill;
    pointer-events: none;
    z-index: -1;
}

.toolbar-logo {
    height: 40px;
    max-width: 220px;
    object-fit: contain;
    display: block;
}
</style>