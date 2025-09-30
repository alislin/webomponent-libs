<!--
 * @Author: Lin Ya
 * @Date: 2022-07-11 20:38:28
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-09-30 09:32:21
 * @Description: 文本编辑
-->
<template>
    <div class="edit-root">
        <div class="edit-content" v-if="!editFlag">
            <EditOutlined v-if="canEdit" @click="showEdit" :style="{ fontSize: '20px', color: '#08c' }" />
            <slot></slot>
        </div>
        <div v-if="editFlag">
            <div class="edit-mask" @click="closeEdit"></div>
            <div class="edit-wrap">
                <input type="text" v-model="editValue" />
                <button @click="onSave">
                    <CheckOutlined />
                </button>
            </div>
        </div>
    </div>
</template>

<style lang='scss' scoped>
// .edit-root {
// }
.anticon {
    margin-right: 5px;
}

.edit-content {
    // position: relative;
    display: flex;
}

.edit-mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    // z-index: 900;
    height: 100%;
    background-color: #00000073;
}

.edit-wrap {
    z-index: 990;
    display: flex;
    justify-content: start;
    // position:absolute;
}
</style>

<script setup lang="ts">
import { ref } from 'vue';
import CheckOutlined from '../icons/CheckOutlined.vue';
import EditOutlined from '../icons/EditOutlined.vue';

const props = defineProps<{
    value?: string;
    canEdit?: boolean;
}>();
const emit = defineEmits(["onSave", "update:value"])
const editFlag = ref(false);
const editValue = ref(props.value);

function showEdit() {
    editFlag.value = true;
}

function closeEdit() {
    editFlag.value = false;
}

function onSave() {
    emit("onSave", editValue.value);
    emit("update:value", editValue.value);
    closeEdit();
}
</script>
