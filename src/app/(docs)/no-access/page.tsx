import type { Metadata } from "next";
import Link from "next/link";
import { DocsBody, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import { allowedRoles } from "@/lib/page-access";

export const metadata: Metadata = { title: "ไม่มีสิทธิ์" };

type Props = { searchParams: Promise<{ next?: string }> };

// ข้อความเลือกจากกฎใน page-access.ts (ที่เดียวที่กำหนดว่าหน้าไหนเปิดให้ role อะไร) ไม่เขียนซ้ำ
// `next` ใช้แค่หาว่าหน้านั้นเปิดให้ใคร ไม่เอาไปแสดงหรือพาไปต่อ จึงไม่เปิดช่องให้ลิงก์หลอก
export default async function NoAccessPage({ searchParams }: Props) {
  const roles = allowedRoles((await searchParams).next ?? "");
  const internOnly = roles?.length === 1 && roles[0] === "intern";
  const devOnly = roles?.length === 1 && roles[0] === "dev";

  return (
    <DocsPage>
      <DocsTitle>บัญชีนี้ยังไม่มีสิทธิ์เปิดหน้านี้</DocsTitle>
      <DocsBody>
        {internOnly ? (
          <p>
            หน้านี้สำหรับน้องฝึกงาน พี่เลี้ยงไม่เช็คอินเอง ดูข้อมูลของน้องได้ที่{" "}
            <Link href="/dev/admin">หลังบ้านพี่เลี้ยง</Link>
          </p>
        ) : devOnly ? (
          <p>
            หน้านี้เปิดให้เฉพาะพี่เลี้ยง (role <strong>Dev</strong>) ถ้าคิดว่าควรเข้าได้ ให้ติดต่อพี่เลี้ยงเพื่อปรับสิทธิ์
          </p>
        ) : (
          <p>บัญชีนี้ยังเปิดหน้านี้ไม่ได้ ถ้าคิดว่าควรเข้าได้ ให้ติดต่อพี่เลี้ยงเพื่อปรับสิทธิ์</p>
        )}
        <p>
          <Link href="/">← กลับหน้าแรก</Link>
        </p>
      </DocsBody>
    </DocsPage>
  );
}
