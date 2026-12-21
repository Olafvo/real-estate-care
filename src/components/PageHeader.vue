<template>
        <h1 class="text-xl font-weight-bold text-center">{{ props.title }}</h1>
</template>

<script lang="ts" setup>
const props = defineProps({
    title: {
        type: String,
        required: true
    }
});
</script>