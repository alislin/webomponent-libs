import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import * as path from 'path';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // scopeId: 'data-v-web-79sfaxzvfla33'
        }
      }
    }),
    cssInjectedByJsPlugin(),
  ],
  define: {
    // 定义全局常量
    'process.env.NODE_ENV': JSON.stringify('production'),
    'global.process.env.NODE_ENV': JSON.stringify('production'),
  },
  resolve: {
    alias: {
      "@": _resolve("src"),
      "@utils": _resolve("src/utils"),
    }
  },
  build: {
    lib: {
      entry: 'src/main.ts', // 入口文件
      name: 'WebComponentLibs', // 库的名称
      fileName: (format) => `webcomponent-libs.${format}.js`, // 输出文件名
      formats: ['es', 'iife'], // 输出格式为 ES 模块
    },
    rollupOptions: {
      // 确保外部化处理那些你不想打包进库的依赖
      // external: ['vue'],
      output: {
        // 在 UMD 构建模式下为这些外部化的依赖提供一个全局变量
        globals: {
          // vue: 'Vue',
        },
      },
    },
    // cssCodeSplit: false,
    // minify: 'terser',
  },
});


function _resolve(dir: string) {
  return path.resolve(__dirname, dir)
}
