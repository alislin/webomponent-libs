<!--
 * @Author: Lin Ya
 * @Date: 2024-03-26 15:16:34
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-09-30 09:36:50
 * @Description: 数据导出助手
-->
<template>
    <div>
        <div v-if="!cmd">
            <div class="step-title">输入网址，获取数据</div>
            <textarea v-model="requestUrl" />
            <button @click="downloadData">获取数据</button>
        </div>
        <div v-if="showMapData">
            <div class="step-title">映射数据</div>
            <div class="req-card" v-if="urlParams">
                URL 参数
                <PropertyView :value="urlParams">
                    <template #item="item: PropertyItem">
                        <div>
                            <label>
                                <input type="checkbox" :value="item.path" v-model="checkList" />
                            </label>
                            <select v-if="checkList.some(x => x === item.path)" v-model="getDataMap(item).type">
                                <option v-for="opt in typeOptions" :value="opt.value">{{ opt.title }}</option>
                            </select>
                            <input type="text"
                                v-if="checkList.some(x => x === item.path) && getDataMap(item).type === 'dataMap'"
                                v-model="getDataMap(item).name" />
                        </div>
                    </template>
                </PropertyView>
            </div>
            <div class="req-card" v-if="requestBody">
                请求参数
                <PropertyView :value="requestBody">
                    <template #item="item: PropertyItem">
                        <div>
                            <label>
                                <input type="checkbox" :value="item.path" v-model="checkList" />
                            </label>
                            <select v-if="checkList.some(x => x === item.path)" v-model="getDataMap(item).type">
                                <option v-for="opt in typeOptions" :value="opt.value">{{ opt.title }}</option>
                            </select>
                            <input type="text"
                                v-if="checkList.some(x => x === item.path) && getDataMap(item).type === 'dataMap'"
                                v-model="getDataMap(item).name" />
                        </div>
                    </template>
                </PropertyView>
            </div>
            <div class="req-card" v-if="responseData">返回数据
                <PropertyView :value="responseData">
                    <template #item="item: PropertyItem">
                        <div>
                            <label>
                                <input type="checkbox" :value="item.path" v-model="checkList" />
                            </label>
                            <select v-if="checkList.some(x => x === item.path)" v-model="getDataMap(item).type">
                                <option v-for="opt in typeOptions" :value="opt.value">{{ opt.title }}</option>
                            </select>
                            <input type="text" placeholder="填写字段显示名称"
                                v-if="checkList.some(x => x === item.path) && getDataMap(item).type === 'dataMap'"
                                v-model="getDataMap(item).name" />
                        </div>
                    </template>
                </PropertyView>
            </div>
        </div>
        <div class="dock">
            <div class="step-title">设置数据范围，开始执行</div>
            <div class="col-list sort-list" v-if="data && data.length && data.length>0">
                <draggable v-model="data"
                    v-bind="{ animation: 150, ghostClass: 'sortable-ghost', dragClass: 'sortable-drag' }"
                    item-key="path">
                    <template #item="{ element }">
                        <div class="col-item" :key="element.path" v-if="element">
                            <div :class="{ 'col-title': true, 'data-key': element.type === 'dataMap' }"
                                :title="element.name ?? getTypeTitle(element)">
                                <TextEdit v-model:value="element.name" :canEdit="element.type === 'dataMap'">
                                    {{ element.name ?? getTypeTitle(element) }}
                                </TextEdit>
                            </div>
                            <div class="col-key" :title="element.path">{{ element.path }}</div>
                        </div>
                    </template>
                </draggable>

            </div>
            <div class="col-list dock-tool">
                <div class="item"><button @click="() => visibleSortMap = true">映射代码</button></div>
                <div class="item">
                    <button @click="downloadTask" :disabled="exportRuning">开始数据导出</button>
                </div>
                <div class="item m-1">
                    <label>单页请求<input type="checkbox" v-model="exportOnePage" :true-value="true"
                            :false-value="false" /></label>
                </div>
                <div class="col-list item" v-if="!exportOnePage">
                    <div class="item">记录数：{{ itemTotal }} | 页数：{{ pageTotal }} |</div>
                    <div class="item">页面范围：<input placeholder="1,2 或者 2-4 ，默认为全部" v-model="requetRange" /></div>
                </div>
                <div class="item error" v-if="!exportReady">
                    {{ exportCheckInfo }}
                </div>
                <div class="item flex-1">
                    <progress v-if="exportRuning" :max="exportProgress.max" :value="exportProgress.pos"></progress>
                </div>
            </div>
        </div>
    </div>
    <Modal v-model:visible="visibleSortMap" title="数据映射" :footer="false" width="60%">
        <div class="code-btn">
            <a :class="{ mark: codeImpact }" @click="() => codeImpact = true">紧凑</a>
            <a :class="{ mark: !codeImpact }" @click="() => codeImpact = false">格式化</a>
        </div>
        <div class="col-list sort-list">
            <div class="">
                <pre v-if="codeImpact" class="col-key">[{{data.map(item => JSON.stringify(item)).join(',\r\n')}}]</pre>
                <pre v-else class="col-key">{{ JSON.stringify(data, null, 2) }}</pre>
            </div>
        </div>
    </Modal>
</template>

<style lang='scss' scoped>
textarea {
    width: 100%;
    height: 300px;
}

progress {
    width: 100%;
}

.code-btn {
    margin-top: -15px;
    margin-bottom: 5px;

    a {
        margin-right: 10px;
    }

    .mark {
        border-bottom: #c2dff7 5px solid;
    }
}

.error {
    color: red;
    margin-left: 20px;
}

.dock {
    position: sticky;
    bottom: 0px;
    background-color: white;
    padding: 10px 0;
    border-top: 1px solid #ccc;
    max-height: 50vh;
    overflow-y: auto;

    .dock-tool {
        position: sticky;
        bottom: 0;
        background-color: white;
    }
}

.req-card {
    margin: 5px 0;
    padding: 5px;
    border: #ccc 1px solid;
    background-color: #feffea;
}

.col-list {
    display: flex;
    margin-bottom: 5px;
    flex-wrap: wrap;
    align-items: center;

    .item {
        margin-right: 3px;
        margin-bottom: 3px;

        &:nth-child(1) {
            // margin-left: 0;
        }

        &:nth-last-child(1) {
            margin-right: 0;
        }
    }

    .flex-1 {
        flex: 1;
    }

    .col-item {
        margin-right: 3px;
        margin-bottom: 3px;
        border: 1px solid #ccc;
        border-radius: 3px;
        width: 180px;
        user-select: none;

        &:nth-child(1) {
            // margin-left: 0;
        }

        &:nth-last-child(1) {
            margin-right: 0;
            margin-bottom: 0;
        }

        .col-title {
            padding: 3px 5px;
            background-color: antiquewhite;
            @extend .long-text;
        }

        .col-key {
            padding: 3px 5px;

            @extend .long-text;
        }
    }

    .data-key {
        background-color: #c2dff7 !important;
    }
}

.sort-list {
    display: flex;
    align-items: flex-start !important;
    justify-content: space-between;

    &>div {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
    }
}

pre {
    max-height: 700px;
    width: 100%;
    overflow-y: auto;
    // overflow-x: auto;
    background-color: #f0f0f0;
}

.sortable-ghost {
    opacity: 0.5;
    /* 拖拽时元素的透明度 */
}

.sortable-drag {
    background-color: #f0f0f0;
    /* 拖拽时元素的背景颜色 */
}

.step-title {
    font-weight: 600;
    margin-top: 10px;
    padding-top: 10px;
    font-size: 1.03rem;
    // border-top: solid 1px #ccc;
}

.long-text {
    /*width: 200px;*/
    /* 定义容器宽度 */
    white-space: nowrap;
    /* 防止文本换行 */
    overflow: hidden;
    /* 控制溢出文本的隐藏 */
    text-overflow: ellipsis;
    /* 显示省略号 */
    // border: 1px solid #ccc; /* 可选：添加边框 */
    // font-size: 0.7rem;
    padding: 5px 7px;
}

.m-1 {
    margin-left: 10px;
    margin-right: 10px !important;

    // display: flex;
    // align-items: center;
    input {
        margin-left: 3px;
    }
}
</style>

<script setup lang='ts'>
import { computed, onMounted, ref, watch } from 'vue';
import { dataExport, executeCurl, parseCurl, getProperty, getQueryParams } from 'zc-js-utils';
import type { HttpCommand, ParamMap } from 'zc-js-utils';
import PropertyView from './PropertyView.ce.vue';
// import { exportExcel } from '@utils/ExcelBuilder';
import { exportExcel } from '../../utils/ExcelBuilder';
import type { PropertyItem } from './PropertyItem';
import draggable from 'vuedraggable';
import TextEdit from '../TextEdit.ce.vue';
import Modal from '../Modal.ce.vue';

const DataMap = [
    { title: "页码", value: "pageIndex" },
    { title: "分页总数", value: "pageCount" },
    { title: "记录总数", value: "pageTotal" },
    { title: "每页记录数", value: "pageSize" },
    { title: "数据集合", value: "pageList" },
    { title: "字段", value: "dataMap" },
]
const NonePageMap = [
    { title: "数据集合", value: "pageList" },
    { title: "字段", value: "dataMap" },
]
//["pageIndex", "pageTotal", "pageSize", "pageList", "dataMap"];
const props = defineProps<{
    cmd?: HttpCommand;
    mapData?: ParamMap[];
    /** 禁用自定义设置 */
    disable?: boolean;
    fileName?: string;
}>();
// const emit = defineEmits([]);

const visibleSortMap = ref(false);
const codeImpact = ref(true);

const urlKey = ref('');
const requestUrl = ref<string>('');
const requestBody = ref<any>({});
const urlParams = ref<any>({});
const responseData = ref<any>({});
const requetRange = ref('');
const data = ref<ParamMap[]>([]);
const typeOptions = DataMap;
const checkList = ref<string[]>([]);

const itemTotal = ref(0);
const pageTotal = ref(0);

const exportCheckInfo = ref("");
const exportReady = ref(false);
const exportProgress = ref<{ max: number, pos: number }>({ max: 0, pos: 0 });
const exportRuning = ref(false);
/** 单页模式（非分页） */
const exportOnePage = ref(false);

const showMapData = computed(() => !props.disable && (!props.disable || !props.mapData || (props.mapData && mapCheck().length > 0)));

onMounted(() => {
    initMapData();
})

watch(() => props.mapData, (_n, _o) => {
    initMapData();
});

watch(() => checkList.value, (n, o) => {
    // 添加
    const list_add = findExtraElements(n, o, (x, y) => x === y);
    if (list_add.length > 0) {
        const add = list_add.map(x => ({ path: x, type: "dataMap" } as ParamMap));
        add.forEach(x => {
            if (data.value.some(y => y.path === x.path)) {
                return;
            }
            data.value.push(x);
        });
        // data.value.push(...add);
    }
    const list_del = findExtraElements(o, n, (x, y) => x === y);
    // 删除
    if (list_del.length > 0) {
        list_del.forEach(x => removeData(x));
    }

})

watch(() => requestUrl.value, (n, _o) => {
    const cmd = parseCurl(n);
    requestBody.value = cmd.body;
    const params = getQueryParams(cmd.url);
    if (Object.keys(params).length > 0) {
        urlParams.value = {
            _urlParams: params,
        }
    }
    else {
        urlParams.value = undefined;
    }

    if (urlKey.value !== cmd.url) {
        urlKey.value = cmd.url;
        load(urlKey.value);
    }
})

watch(() => props.cmd, (n, _o) => {
    if (urlKey.value !== n?.url) {
        urlKey.value = n?.url ?? "";
        // load(urlKey.value);
    }
})

function readyCheck() {
    const warn_list = mapCheck();
    if (warn_list.length > 0) {
        const log = `缺少必要的数据映射，[${warn_list}]`;
        console.warn(log);
        exportReady.value = false;
        exportCheckInfo.value = log;
        return false;
    }
    exportReady.value = true;
    return true;
}

function initMapData() {
    requestBody.value = props.cmd?.body ?? requestBody.value;
    if (props.mapData) {
        data.value = props.mapData;
        checkList.value = data.value.map(x => x.path);
        downloadData();
    }
}

function getDataMap(item: PropertyItem): ParamMap {
    return data.value.find(x => x.path === item.path) ?? {} as ParamMap;
}

function getTypeTitle(item: ParamMap) {
    if (item.type === "dataMap") {
        return item.name ?? item.path.split('.').pop();
    }
    return DataMap.find(x => x.value === item.type)?.title ?? "";
}

function removeData(path: string) {
    const index = data.value.findIndex(x => x.path === path);
    if (index >= 0)
        data.value.splice(index, 1);
}

function findExtraElements<T>(a: T[], b: T[], compare: (x: T, y: T) => boolean): T[] {
    const add_list = a.filter(x => !b.some(y => compare(x, y)));
    return add_list;
}


async function downloadData() {
    const curlCommand = parseCurl(requestUrl.value);
    responseData.value = await executeCurl(props.cmd ?? curlCommand);
    getPageCount(responseData.value);
}

function getPageCount(obj: any) {
    const totalIndex = data.value.find(x => x.type === "pageTotal")?.path;
    if (totalIndex) itemTotal.value = +getProperty(obj, totalIndex);

    const pageCountIndex = data.value.find(x => x.type === "pageCount")?.path;
    if (pageCountIndex) pageTotal.value = +getProperty(obj, pageCountIndex);

    const pageSizeIndex = data.value.find(x => x.type === "pageSize")?.path;
    let pageSize = 0
    if (pageSizeIndex) pageSize = +getProperty(obj, pageSizeIndex);

    if (isNaN(pageSize)) {
        const listIndex = data.value.find(x => x.type === "pageList")?.path;
        pageSize = getProperty(obj, listIndex)?.length ?? 0;
    }

    if (isNaN(pageTotal.value) || pageTotal.value === 0) {
        pageTotal.value = Math.floor((itemTotal.value / pageSize)) + 1;
    }
}

function mapCheck() {
    const type_list = data.value.map(x => x.type);
    if (exportOnePage.value) {
        const d = findExtraElements(NonePageMap.map(x => x.value), type_list, (x, y) => x === y).filter(x => x !== "pageSize" && x !== "pageCount");
        return d;

    }
    else {
        const d = findExtraElements(DataMap.map(x => x.value), type_list, (x, y) => x === y).filter(x => x !== "pageSize" && x !== "pageCount");
        return d;

    }
}

function getMap(type: string) {
    const item = data.value.find(x => x.type === type) ?? {} as ParamMap;
    return item;
}

async function downloadTask() {
    if (!readyCheck()) return;

    if (exportRuning.value) return;

    exportRuning.value = true;
    save(urlKey.value, data.value);

    const curlCommand = parseCurl(requestUrl.value);

    const req = {
        command: props.cmd ?? curlCommand,
        pageIndex: getMap("pageIndex").path,
        pageTotal: getMap("pageTotal").path,
        pageSize: getMap("pageSize").path,
        listItem: getMap("pageList").path,
        pageRange: requetRange.value,
    }
    const list = await dataExport(req, (m, v) => exportProgress.value = { max: m, pos: v });

    const heads = data.value.filter(x => x.type === "dataMap");


    let ex_list = list.map(x => {
        // 获取heads中匹配path的属性,返回对象 {name:xxx,id:xxx}
        let newObj: any = {};
        for (const head of heads) {
            // 使用 head.name 或者 head.path 的最后一个段作为属性名
            const path = head.path.substring(req.listItem.length + 1);
            const propName = getTypeTitle(head) ?? "";     //(head.name || path.split('.').pop()) ?? "";
            const result = getProperty(x, path);
            if (!Array.isArray(result)) {
                newObj[propName] = result;
            }
            else {
                newObj[propName] = result.join(",");
            }
        }
        return newObj;
    });

    exportExcel(ex_list, "sheet1", props.fileName ?? "导出数据");
    exportRuning.value = false;
}

function load(key?: string) {
    if (!key || key === "") return;
    const list = JSON.parse(localStorage.getItem(key) ?? "[]") as ParamMap[];
    checkList.value = list.map(x => x.path) ?? [];
    data.value = list;
}

function save(key: string, value: any) {
    if (!key || key === "") return;
    localStorage.setItem(key, JSON.stringify(value));
}
</script>