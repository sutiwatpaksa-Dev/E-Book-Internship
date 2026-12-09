import type { Role } from "@/types";

// path ไหนต้องมี role อะไร (dev เห็นทุกอย่างที่ intern เห็น)
// ที่เดียวที่กำหนดกฎ: ฝั่ง server ใช้ตัดสินก่อนส่งหน้า (require-page-access.ts) ฝั่งหน้าเว็บใช้แค่แสดง 🔒
const RULES: { test: RegExp; roles: Role[] }[] = [
  { test: /^\/(starter|steps|projects)(\/|$)/, roles: ["intern", "dev"] },
  { test: /^\/work(\/|$)/, roles: ["intern"] },
  // เช็คอินเฉพาะน้อง (พี่เลี้ยงไม่เช็คอิน ดูของน้องจากหลังบ้านแทน)
  { test: /^\/checkin(\/|$)/, roles: ["intern"] },
  { test: /^\/feed(\/|$)/, roles: ["intern", "dev"] },
  { test: /^\/questions(\/|$)/, roles: ["intern", "dev"] },
  { test: /^\/profile(\/|$)/, roles: ["intern", "dev"] },
  { test: /^\/dev(\/|$)/, roles: ["dev"] },
];

export type GateResult = "allow" | "login" | "forbidden";

export function gate(pathname: string, role: Role | null): GateResult {
  const rule = RULES.find((r) => r.test.test(pathname));
  if (!rule) return "allow";
  if (!role) return "login";
  return rule.roles.includes(role) ? "allow" : "forbidden";
}

// role ที่เปิดหน้านี้ได้ (null = หน้าทั่วไป ไม่ล็อก) ให้หน้า "ไม่มีสิทธิ์" เลือกข้อความจากกฎชุดเดียวกัน ไม่เขียนซ้ำ
export function allowedRoles(pathname: string): Role[] | null {
  return RULES.find((r) => r.test.test(pathname))?.roles ?? null;
}

export const isLocked = (pathname: string) => gate(pathname, null) !== "allow";
