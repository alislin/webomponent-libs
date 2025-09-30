<template>
    <DataExporterBtnCe :btn-text="btnText" :title="title" :cmd="cmd" :map-data="mapData" :disable="disable"
        :file-name="fileName" />
</template>

<style lang='scss' scoped></style>

<script setup lang='ts'>
import { onMounted, ref, watch } from 'vue';
import DataExporterBtnCe from './DataExporterBtn.ce.vue';
import type { HttpCommand, ParamMap } from 'zc-js-utils';

const props = defineProps<{
    btnText?: string;
    title?: string;
    cmd?: string;
    mapData?: string;
    disable?: boolean;
    fileName?: string;
}>();
const emit = defineEmits([]);

const cmd = ref<HttpCommand>();
const mapData = ref<ParamMap[]>();

onMounted(() => {
    if (props.cmd) {
        cmd.value = JSON.parse(props.cmd) as HttpCommand;
    }
    if (props.mapData) {
        mapData.value = JSON.parse(props.mapData) as ParamMap[];
    }
});

watch(() => props.cmd, (n) => {
    if (n) {
        cmd.value = JSON.parse(n) as HttpCommand;
    }
});

watch(() => props.mapData, (n) => {
    if (n) {
        mapData.value = JSON.parse(n) as ParamMap[];
    }
});

</script>