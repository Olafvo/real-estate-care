<script setup lang="ts">
</script>

<template>
    <v-main>
        <RouterView />
    </v-main>

    <v-bottom-navigation app position="fixed">
        <v-btn to="/assigned" value="assigned">
            <v-icon>mdi-book-outline</v-icon>
        </v-btn>

        <v-btn to="/completed" value="completed">
            <v-icon>mdi-book-check</v-icon>
        </v-btn>

        <v-btn to="/knowledge" value="knowledge">
            <v-icon>mdi-bookshelf</v-icon>
        </v-btn>

        <v-btn to="/settings" value="settings">
            <v-icon>mdi-cog</v-icon>
        </v-btn>
    </v-bottom-navigation>
</template>