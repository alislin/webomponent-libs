# WebComponentLibs

## 项目功能
这是一个基于 Vue 3 和 Web Components 的组件库，提供以下功能：
1. **数据导出助手**：通过 `DataExporter` 组件，用户可以输入 URL 获取数据，并对数据进行映射和导出。
2. **自定义元素支持**：通过 `createCustomElement` 方法，将 Vue 组件封装为 Web Components，支持 Shadow DOM。
3. **灵活的构建配置**：使用 Vite 构建工具，支持 ES 模块和 IIFE 格式的输出。

## 使用方法
1. **安装依赖**：
   ```bash
   npm install
   ```
2. **启动开发服务器**：
   ```bash
   npm run dev
   ```
3. **构建生产版本**：
   ```bash
   npm run build
   ```

## 组件说明
### DataExporter 组件
- **功能**：支持从 URL 获取数据，映射数据字段，并导出为指定格式。
- **使用方法**：
  - 输入 URL 并点击“获取数据”按钮。
  - 选择需要映射的字段并设置显示名称。
  - 点击“开始数据导出”按钮完成导出。

## 文档链接
- [Vue 3 官方文档](https://vuejs.org/)
- [Web Components 指南](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
- [Vite 文档](https://vitejs.dev/)