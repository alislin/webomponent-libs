/*
 * @Author: Lin Ya
 * @Date: 2025-09-30 08:35:57
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-10-13 08:48:39
 * @Description: 组件定义
 */
import { defineCustomElement } from 'vue'
import NumberView from './components/NumberView.ce.vue'
import DataExporterWrap from './components/data-exporter/DataExporterWrap.ce.vue';


createCustomElement('number-view', NumberView);
createCustomElement("data-exporter", DataExporterWrap);


function createCustomElement(name: string, component: any) {
    // console.log("styles:", component.styles);
    const element = defineCustomElement(component, { shadowRoot: true });
    customElements.define(name, element);
}

