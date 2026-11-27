import { describe, expect, test } from "bun:test";
import ExcelJS from "exceljs";
import { toXlsx } from "./xlsx";

async function read(buf: Uint8Array) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(buf.buffer as ArrayBuffer);
  return wb.worksheets[0];
}

describe("toXlsx", () => {
  test("อ่านกลับได้ครบ: ภาษาไทย ตัวเลข ค่าว่าง", async () => {
    const ws = await read(await toXlsx("เช็คอิน", [["ชื่อ", "ชั่วโมง"], ["สมชาย", 7.5], ["", null]]));
    expect(ws.name).toBe("เช็คอิน");
    expect(ws.getCell("A2").value).toBe("สมชาย");
    expect(ws.getCell("B2").value).toBe(7.5);
    expect(ws.getCell("A3").value ?? "").toBe("");
  });
  test("ค่าที่ขึ้นต้นด้วย = ถูกเก็บเป็นข้อความ ไม่ใช่สูตร", async () => {
    const ws = await read(await toXlsx("x", [["h"], ["=1+1"], ["@SUM(A1)"]]));
    expect(ws.getCell("A2").value).toBe("=1+1");
    expect(ws.getCell("A3").value).toBe("@SUM(A1)");
  });
  test("ชื่อชีตที่มีอักขระต้องห้ามหรือยาวเกินถูกปรับให้ใช้ได้", async () => {
    const ws = await read(await toXlsx("a/b:c".repeat(10), [["h"]]));
    expect(ws.name.length).toBeLessThanOrEqual(31);
    expect(ws.name).not.toMatch(/[\\/?*[\]:]/);
  });
});
