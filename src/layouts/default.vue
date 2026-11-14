<template>
    <v-layout>
        <v-app-bar app class="gradient" dark>
            <v-toolbar-title>Real Estate Care</v-toolbar-title>
        </v-app-bar>

        <v-main>
            <RouterView />
        </v-main>

        <v-bottom-navigation>
            <v-btn to="/assigned" value="Assigned">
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
    </v-layout>
</template>

<script lang="ts" setup>
</script>

<style scoped>
.gradient {
    background: linear-gradient(
    90deg,
    #475e6c 0%,
    #141b1f 100%
    );
}
</style>