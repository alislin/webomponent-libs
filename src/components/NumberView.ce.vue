<!--
 * @Author: Lin Ya
 * @Date: 2022-07-25 17:02:13
 * @LastEditors: Lin Ya
 * @LastEditTime: 2023-06-02 16:38:17
 * @Description: 数字显示组件
-->
<template>
    <span class="tag" :class="[css]" :title="title">{{ mark ?? "" }}{{ valueString }}</span>
</template>

<style lang='scss' scoped>
.tag{
    margin: 5px;
    padding: 3px 5px;
    // border: 1px solid #ccc;
}
</style>

<script setup lang='ts'>
import { isInteger, toNumber } from "zc-js-utils";
import { isNumber } from "zc-js-utils";
import { computed } from 'vue';

const props = defineProps<{
    /** 显示数值 */
    value?: number | string,
    /** 样式数值 */
    cssValue?: number | string,
    /** 大于 0 的样式 */
    up?: string,
    /** 等于 0 的样式 */
    zero?: string,
    /** 小于 0 的样式 */
    down?: string,
    /** 空值显示内容 */
    nullValue?: string,
    /** 数值前标记 */
    mark?: string,
    /** tip 显示 */
    title?: string,
    /** 小数保留位数 */
    keepDecLen?: number,
    /** 强制显示小数 */
    forceDecShow?: boolean,
}>();
const emit = defineEmits([]);
const v = computed(() => Number(props.cssValue ?? props.value ?? 0));
const css = computed(() => {
    if (props.value === undefined || props.value === null) return "";
    // let v = props.cssValue ?? props.value ?? 0;
    if (v.value === 0) return props.zero;
    if (v.value > 0) return props.up;
    return props.down;
});

const valueString = computed(() => {
    if (!props.value) return props.nullValue;

    if (props.keepDecLen && isNumber(props.keepDecLen)) {
        if (isNumber(props.value)) {
            let v = toNumber(props.value);
            if (props.forceDecShow || !isInteger(v)) {
                return Number(props.value).toFixed(props.keepDecLen);
            }
            return props.value;
        }
    }
    return props.value;
});
</script>