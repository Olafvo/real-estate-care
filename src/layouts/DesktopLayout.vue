<script setup lang="ts">
</script>

<template>
    <v-navigation-drawer expand-on-hover permanent rail>
        <v-list density="compact" nav>
            <v-list-item prepend-icon="mdi-book" link to="/assigned" title="Assigned Reports"></v-list-item>
            <v-list-item prepend-icon="mdi-book-check" link to="/completed" title="Completed Reports"></v-list-item>
            <v-list-item prepend-icon="mdi-bookshelf" link to="/knowledge" title="Knowledge Base"></v-list-item>
            <v-list-item prepend-icon="mdi-cog" link to="/settings" title="Settings"></v-list-item>
        </v-list>
    </v-navigation-drawer>
    <v-main>
        <RouterView />
    </v-main>

</template>

<style scoped>

</style>