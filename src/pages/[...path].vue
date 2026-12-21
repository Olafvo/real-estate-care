<script lang="ts" setup>
import Page from '@/components/Page.vue';
import PageHeader from '@/components/PageHeader.vue';
</script>

<template>
    <Page>
        <PageHeader title="Pagina niet gevonden" />
        <p class="text-center text-lg">De pagina die u probeert te bereiken bestaat niet.</p>
        <v-btn to="/">Naar home</v-btn>
    </Page>
</template>

