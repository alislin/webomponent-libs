<!--
 * @Author: Lin Ya
 * @Date: 2024-03-26 17:34:16
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-10-13 08:44:52
 * @Description: 对象属性查看
-->
<template>
    <div v-for="item_key in keys">
        <div class="title">
            <span class="title-name">{{ item_key }} :</span>
            <span class="title-value" v-if="!isObject(propValue[item_key])">{{ propValue[item_key] }}</span>
            <slot name="item"
                v-bind="{ item: propValue[item_key] as unknown, path: getPath(item_key) } as PropertyItem"></slot>
        </div>
        <div class="children">
            <PropertyView :value="propValue[item_key]" :path="getPath(item_key)">
                <!-- @ts-ignore -->
                <template #item="{ item, path }: PropertyItem">
                    <slot name="item" v-bind="{ item: item as any, path } as PropertyItem"></slot>
                </template>
            </PropertyView>
        </div>
    </div>
</template>

<style lang='scss' scoped>
.children {
    margin-left: 20px;
}

.title {
    display: flex;

    .title-name {
        // font-weight: 600;
        color: #414efd;
        margin-right: 10px;
    }

    .title-value {
        margin-right: 10px;
        color: #757575;
    }
}
</style>

<script setup lang='ts'>
import { onMounted, ref, watch } from 'vue';
import type { PropertyItem } from './PropertyItem';
import PropertyView from './PropertyView.ce.vue';

const props = defineProps<{
    value: any;
    path?: string;
}>();
const emit = defineEmits([]);

const propValue = ref<any>();
const keys = ref<string[]>([]);

onMounted(() => {
    setKeys(props.value);
});

watch(() => props.value, (n, _o) => {
    setKeys(n);
});

function getPath(item: string) {
    return props.path ? `${props.path}.${item}` : item;
}

function setKeys(obj: any) {
    propValue.value = getObj(obj);
    if (typeof obj !== "object") return;
    keys.value = propValue.value ? Object.keys(propValue.value) : [];

}

function getObj(obj: any) {
    if (typeof obj !== "object") return obj;
    return isArray(obj) ? obj[0] : obj;
}

function isArray(obj: any) {
    return obj && Array.isArray(obj) && obj.length > 0;
}

function isObject(obj: any) {
    return typeof obj === "object";
}



</script>