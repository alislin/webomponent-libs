<!--
 * @Author: Lin Ya
 * @Date: 2023-12-08 15:01:02
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-09-30 11:03:34
 * @Description: Modal组件
-->
<template>
    <div v-if="visible">
        <div class="ant-modal-root">
            <div class="ant-modal-mask"></div>
            <div tabindex="-1" class="ant-modal-wrap" role="dialog" @click="close">
                <div class="ant-modal" role="document" :style="styleValue" style=" transform-origin: -77px -95px;">
                    <div tabindex="0" aria-hidden="true"
                        style="width: 0px; height: 0px; overflow: hidden; outline: none;">
                    </div>
                    <div class="ant-modal-content" @click.stop>
                        <button type="button" aria-label="Close" class="ant-modal-close" @click="close">
                            <span class="ant-modal-close-x">
                                <span role="img" aria-label="close" class="anticon anticon-close ant-modal-close-icon">
                                    <svg focusable="false" class="" data-icon="close" width="1em" height="1em"
                                        fill="currentColor" aria-hidden="true" viewBox="64 64 896 896">
                                        <path
                                            d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9A7.95 7.95 0 00203 838h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z">
                                        </path>
                                    </svg>
                                </span>
                            </span>
                        </button>
                        <div class="ant-modal-header" v-if="!isEmpty(title)">
                            <div class="ant-modal-title" id="vcDialogTitle1">{{ title }}</div>
                        </div>
                        <div class="ant-modal-body">
                            <slot></slot>
                        </div>
                        <div class="ant-modal-footer" v-if="footer && footer != null">
                            <button class="ant-btn" type="button" @click="cancel">
                                <span>{{ cancelText ?? "取 消" }}</span>
                            </button>
                            <button class="ant-btn ant-btn-primary" type="button" @click="ok">
                                <span>{{ okText ?? "确 定" }}</span>
                            </button>
                        </div>
                    </div>
                    <div tabindex="0" aria-hidden="true"
                        style="width: 0px; height: 0px; overflow: hidden; outline: none;">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang='scss' scoped>
.ant-modal-mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 1000;
    height: 100%;
    background-color: #00000073;
}

.ant-modal-wrap {
    z-index: 1001;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    overflow: auto;
    outline: 0;
    -webkit-overflow-scrolling: touch;
}

.ant-modal {
    box-sizing: border-box;
    padding: 0 0 24px;
    color: #000000d9;
    font-size: 14px;
    font-variant: tabular-nums;
    line-height: 1.5715;
    list-style: none;
    font-feature-settings: "tnum";
    pointer-events: none;
    position: relative;
    top: 100px;
    width: auto;
    max-width: calc(100vw - 32px);
    margin: 0 auto;
}

.ant-modal-content {
    z-index: 1002;
    position: relative;
    background-color: #fff;
    background-clip: padding-box;
    border: 0;
    border-radius: 2px;
    box-shadow: 0 3px 6px -4px #0000001f, 0 6px 16px #00000014, 0 9px 28px 8px #0000000d;
    pointer-events: auto;
}

.ant-modal-close {
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 10;
    padding: 0;
    color: #00000073;
    font-weight: 700;
    line-height: 1;
    text-decoration: none;
    background: transparent;
    border: 0;
    outline: 0;
    cursor: pointer;
    transition: color .3s;
}

.ant-modal-header {
    padding: 16px 24px;
    color: #000000d9;
    background: #fff;
    border-bottom: 1px solid #f0f0f0;
    border-radius: 2px 2px 0 0;
}

.ant-modal-title {
    margin: 0;
    color: #000000d9;
    font-weight: 500;
    font-size: 16px;
    line-height: 22px;
    word-wrap: break-word;
}

.ant-modal-body {
    padding: 24px;
    font-size: 14px;
    line-height: 1.5715;
    word-wrap: break-word;
}

.ant-modal-footer {
    padding: 10px 16px;
    text-align: right;
    background: transparent;
    border-top: 1px solid #f0f0f0;
    border-radius: 0 0 2px 2px;
}
</style>

<script setup lang='ts'>
import { isEmpty } from "zc-js-utils";
import { computed, ref, watch, type HTMLAttributes, type ReservedProps } from 'vue';

const props = defineProps<{
    visible: boolean;
    width?: string;
    title?: string;
    footer?: boolean;
    style?: HTMLAttributes & ReservedProps & Record<string, string>;
    okText?: string;

    cancelText?: string;
}>();
const emit = defineEmits(["update:visible", "ok", "cancel"]);
const visible = ref(props.visible);

const styleValue = computed(() => {
    const style = props.style ?? {}
    if (props.width) style.width = props.width
    return style;
});

const footer = ref(props.footer ?? true);

watch(() => props.visible, (n, _o) => {
    visible.value = n;
})

function close() {
    console.log("close")
    visible.value = false;
    emit("update:visible", visible.value);
}

function ok() {
    visible.value = false;
    emit("update:visible", visible.value);
    emit("ok");
}

function cancel() {
    visible.value = false;
    emit("update:visible", visible.value);
    emit("cancel");
}
</script>