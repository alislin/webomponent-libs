/*
 * @Author: Lin Ya
 * @Date: 2024-06-25 11:34:35
 * @LastEditors: Lin Ya
 * @LastEditTime: 2025-09-30 10:40:47
 * @Description: file content
 */
import * as XLSX from 'xlsx';
import { isEmpty, isNumber } from 'zc-js-utils';

export function exportExcel<T>(data: T[], sheetName: string, fileName: string, heads?: any, colsWidth?: number[]) {
    const excel = new ExcelBuilder();
    excel.append(data, sheetName, heads, colsWidth);
    excel.write(fileName);
}

/**
 * 文件上传数据处理方法
 * @param dataHandles 数据处理方法
 * @returns 文件上传 FileReader onload 方法
 */
export function excelOnload(...dataHandles: {
    /** 数据处理方法 */
    dataHandle: (data: Array<unknown>) => void,
    /** sheetname 或 第 n 个表单 */
    sheetName?: number | string,
    /** 失败回调 */
    error?: (e: string) => void,
}[]) {

    function onload(e: ProgressEvent<FileReader>) {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        if (workbook.SheetNames.length === 0) {
            // 找不到数据表单
            console.warn("缺少数据表单");
            return;
        }
        dataHandles.forEach(x => {
            const { sheetName, dataHandle, error } = x;
            let name = workbook.SheetNames[0];
            const sheet_name = sheetName as string;
            if (sheetName && isNumber(sheet_name)) {
                const index = +(sheet_name as unknown as string);
                if (index < workbook.SheetNames.length) {
                    name = workbook.SheetNames[index];
                }
                else {
                    // 表单不存在
                    error && error("表单数量不足，目标表单[" + index + "]");
                    return;
                }
            }
            else if (!isEmpty(sheet_name)) {
                name = sheet_name;
                if (!workbook.SheetNames.includes(name)) {
                    // 表单不存在
                    error && error("表单不存在，目标表单[" + name + "]");
                    return;
                }
            }
            const worksheet = workbook.Sheets[name!];
            const jsonData = XLSX.utils.sheet_to_json(worksheet!);
            dataHandle(jsonData);

        });
    }

    return onload;
}

class ExcelBuilder {
    // 创建工作簿
    private workbook = XLSX.utils.book_new();
    public append(data: any[], sheetName: string, heads?: any, colsWidth?: number[]) {
        const list = [] as any[];
        if (heads) {
            data.map(x => {
                const dataKeys = Object.keys(x);
                const item = {} as any;

                dataKeys.map(y => {
                    let newKey = heads[y];

                    if (newKey) {
                        item[newKey] = x[y];
                    }
                })
                list.push(item);
            })
        }
        else {
            list.push(...data);
        }
        const sheet = XLSX.utils.json_to_sheet(list);
        if (colsWidth) {
            sheet["!cols"] = colsWidth.map(x => ({ wch: x }));
        }
        // 将工作表放入工作簿中
        XLSX.utils.book_append_sheet(this.workbook, sheet, sheetName ?? "sheet");
    }

    public write(fileName: string, timeSign: boolean = true) {
        let fname = fileName;
        if (timeSign) {
            fname += `_${(new Date()).toISOString().replace(/[-:\\.TZ]/g, "")}`;
        }
        if (isEmpty(fname)) {
            fname = (new Date()).toISOString().replace(/[-:\\.TZ]/g, "");
        }
        fname += ".xlsx";
        // 生成文件并下载
        XLSX.writeFile(this.workbook, fname);
    }
}