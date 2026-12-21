<script lang="ts" setup>
    import { navItems } from '@/navigation.ts';
</script>

<template>
    <v-navigation-drawer expand-on-hover permanent rail>
        <v-list density="compact" nav>
            <v-list-item v-for="item in navItems" :key="item.to" :prepend-icon="item.icon" :link="true" :to="item.to" :title="item.title"></v-list-item>
        </v-list>
    </v-navigation-drawer>
</template>