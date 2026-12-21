<script lang="ts" setup>
    import { navItems } from '@/navigation.ts';
</script>

<template>
    <v-bottom-navigation>
        <v-btn v-for="item in navItems" :key="item.to" :to="item.to" :value="item.title">
            <v-icon>{{ item.icon }}</v-icon>
        </v-btn>
    </v-bottom-navigation>
</template>