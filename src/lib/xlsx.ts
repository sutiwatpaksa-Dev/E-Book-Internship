import ExcelJS from "exceljs";

// สร้างไฟล์ .xlsx จากตาราง (แถวแรกคือหัวคอลัมน์) · เปิดใน Excel / Google Sheets ได้ ภาษาไทยไม่เพี้ยน (ไม่ต้องพึ่ง BOM แบบ CSV)
// ค่าที่เป็น string ถูกเก็บเป็นข้อความเสมอ ไม่ถูกตีเป็นสูตร จึงไม่ต้องใส่ ' นำหน้าเหมือน CSV (ชื่อที่ขึ้นต้นด้วย = + - @ ปลอดภัย)
export type Cell = string | number | boolean | null | undefined;

export async function toXlsx(sheetName: string, rows: Cell[][]): Promise<Uint8Array<ArrayBuffer>> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(sheetName.slice(0, 31).replace(/[\\/?*[\]:]/g, "-"));
  for (const r of rows) ws.addRow(r.map((v) => (v === undefined ? null : v)));
  const head = ws.getRow(1);
  head.font = { bold: true };
  ws.views = [{ state: "frozen", ySplit: 1 }];
  ws.columns.forEach((col, i) => {
    const longest = rows.reduce((m, r) => Math.max(m, String(r[i] ?? "").length), 0);
    col.width = Math.min(Math.max(longest + 2, 10), 40);
  });
  return new Uint8Array((await wb.xlsx.writeBuffer()) as ArrayBuffer);
}
