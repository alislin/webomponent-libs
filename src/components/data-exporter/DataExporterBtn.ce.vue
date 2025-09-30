<!--
 * @Author: Lin Ya
 * @Date: 2024-03-29 17:03:32
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-09-30 11:08:59
 * @Description: 数据导出助手按钮
-->
<template>
    <button @click="show">{{ btnTitle }}</button>
    <Modal v-model:visible="visible" :title="title" width="80%" :footer="false">
        <DataExporter :cmd="cmd" :map-data="mapData" :disable="disable" :file-name="fileName" />
    </Modal>
</template>

<style lang='scss' scoped></style>

<script setup lang='ts'>
import { computed, ref } from 'vue';
import DataExporter from './DataExporter.ce.vue';
import type { HttpCommand, ParamMap } from "zc-js-utils";
import Modal from '../Modal.ce.vue';

const props = defineProps<{
    btnText?: string;
    title?: string;
    cmd?: HttpCommand;
    mapData?: ParamMap[];
    disable?: boolean;
    fileName?: string;
}>();
const emit = defineEmits([]);
const visible = ref(false);

const btnTitle = computed(() => props.btnText ?? props.title ?? "导出助手");
const title = computed(() => props.title ?? props.btnText ?? "数据导出助手");

function show() {
    visible.value = true;
}

defineExpose({
    show,
});

</script>