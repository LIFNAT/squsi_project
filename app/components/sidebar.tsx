import Link from "next/link";

export default function Sidebar() {
  return (
    // เพิ่ม shrink-0 เพื่อป้องกัน Sidebar ถูกบีบ
    <aside className="w-64 h-screen bg-white/50 backdrop-blur-xl border-r border-[#d2d2d7]/50 p-8 sticky top-0 shrink-0 hidden md:block">
      <div className="mb-10">
        <h3 className="text-xl font-bold text-[#1d1d1f] u">
          โปรเจคร้าน สกุชชี่
        </h3>
      </div>
      <nav className="space-y-4">
        {/* ใช้ Link แทน a เพื่อประสิทธิภาพของ Next.js */}
        <Link
          href="#web-models"
          className="block text-[#1d1d1f] hover:text-blue-600 font-medium transition-colors"
        >
          ภาพรวมโครงงาน{" "}
        </Link>
        <Link
          href="#user-modules"
          className="block text-[#1d1d1f] hover:text-blue-600 font-medium transition-colors"
        >
          เป้าหมายทางธุรกิจ
        </Link>
        <Link
          href="#need-tools"
          className="block text-[#1d1d1f] hover:text-blue-600 font-medium transition-colors"
        >
          สถาปัตรกรรมระบบ
        </Link>
        <Link
          href="#need-fuction"
          className="block text-[#1d1d1f] hover:text-blue-600 font-medium transition-colors"
        >
          ความต้องการของฟังก์ชัน
        </Link>
        <Link
          href="#non-fuction"
          className="block text-[#1d1d1f] hover:text-blue-600 font-medium transition-colors"
        >
          ความต้องการโดยไม่ใช้ฟังก์ชัน
        </Link>
        <Link
          href="#system-architecture "
          className="block text-[#1d1d1f] hover:text-blue-600 font-medium transition-colors"
        >
            System Architecture 
        </Link>
      </nav>
    </aside>
  );
}
