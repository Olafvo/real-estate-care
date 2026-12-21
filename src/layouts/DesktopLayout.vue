<script setup lang="ts">
</script>

<template>
    <v-navigation-drawer expand-on-hover permanent rail>
        <v-list density="compact" nav>
            <v-list-item prepend-icon="mdi-book-outline" link to="/assigned" title="Toegewezen Rapportages"></v-list-item>
            <v-list-item prepend-icon="mdi-book-check" link to="/completed" title="Afgeronde Rapportages"></v-list-item>
            <v-list-item prepend-icon="mdi-bookshelf" link to="/knowledge" title="Kennisbank"></v-list-item>
            <v-list-item prepend-icon="mdi-cog" link to="/settings" title="Instellingen"></v-list-item>
        </v-list>
    </v-navigation-drawer>
    <v-main>
        <RouterView />
    </v-main>

</template>

<style scoped>

</style>