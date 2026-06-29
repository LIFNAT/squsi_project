import { RiNextjsFill } from "react-icons/ri";
import { SiExpress, SiSupabase } from "react-icons/si";
import { RiFlowChart } from "react-icons/ri";
export default function DocumentationPage() {
  return (
    <div className="flex border w-full border-[#d2d2d7]/50 bg-[#f5f5f7]">
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-6 pt-10 pb-12">
          <header className="mb-12">
            <h1 className="text-5xl font-semibold tracking-tight text-[#1d1d1f] mb-4">
              โปรเจค สกุชชี่
            </h1>
            <p className="text-xl text-[#86868b]">
              โครงสร้างระบบ Next.js สำหรับการจัดการแพลตฟอร์ม
            </p>
          </header>

        <section className="mb-24 mt-16" id="project-overview">
  <h2 className="text-2xl font-semibold  text-[#1d1d1f] mb-12">
    ภาพรวมโครงงาน
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 p-5">
    
    {/* Concept */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">แนวคิดหลัก</h3>
      <p className="text-[#86868b] leading-relaxed">
        เปลี่ยนร้านขายสกุชชี่ทั่วไปให้เป็นพื้นที่ดิจิทัลที่ยกระดับประสบการณ์การซื้อและการสะสม เน้นความลื่นไหลของข้อมูลและความสวยงามของส่วนติดต่อผู้ใช้ (UI) ที่สะอาดตาและเป็นมิตรต่อผู้ใช้งาน
      </p>
    </div>

    {/* Target Audience */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">กลุ่มเป้าหมาย</h3>
      <p className="text-[#86868b] leading-relaxed">
        ออกแบบมาเพื่อนักสะสมรุ่นใหม่และผู้ที่ชื่นชอบความผ่อนคลาย (Sensory Enthusiasts) ที่ต้องการจัดการคลังสะสมส่วนตัวและเข้าถึงสินค้าคุณภาพอย่างรวดเร็วและปลอดภัย
      </p>
    </div>

    {/* Value Proposition */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">คุณค่าที่ระบบมอบให้</h3>
      <p className="text-[#86868b] leading-relaxed">
        ด้วยเทคโนโลยีที่ผสานความเร็วของ Next.js และความเสถียรของ Supabase ระบบจึงมอบประสบการณ์ที่รวดเร็ว พร้อมระบบจัดการความปลอดภัยที่ช่วยให้ทุกการทำรายการเป็นเรื่องที่น่าเชื่อถือ
      </p>
    </div>

  </div>
</section>
          {/* User Modules Section */}
          <section className="mb-5 mt-20 py-5" id="user-modules">
            <h2 className="text-3xl font-semibold   ">เป้าหมายทางธุรกิจ</h2>
            <div
              className="grid grid-cols-1 md:grid-cols- gap-6"
              id="user-modules-grid"
            >
              <div className="text-[#86868b] p-5 text-sm space-y-8 leading-relaxed ">
                <section>
                  <h3 className="font-semibold text-[#1d1d1f] mb-3 text-base">
                    1. การขาย "ประสบการณ์เชิงสัมผัส" และการบำบัดทางจิตใจ
                    (Sensory & Emotional Relief)
                  </h3>
                  <p>
                    เป้าหมายหลักของธุรกิจสกุชชี่ในยุคปัจจุบัน
                    ได้ก้าวข้ามผ่านการเป็นเพียง "ของเล่น"
                    ไปสู่การเป็นเครื่องมือทางอารมณ์ (Emotional Tool) ที่ทรงพลัง:
                  </p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>
                      <strong>
                        การคลายเครียดเชิงสรีระ (Tactile Satisfaction):
                      </strong>{" "}
                      สกุชชี่ถูกออกแบบด้วยวัสดุโฟมพิเศษที่มีความนุ่มและคืนตัวช้า
                      (Slow-rising) ซึ่งการสัมผัส บีบ หรือคลึง
                      ช่วยลดระดับความเครียดผ่านประสาทสัมผัสโดยตรง
                      เป็นการบำบัดความเครียดในระดับ Micro-moment
                      ที่ทำได้ทุกที่ทุกเวลา
                    </li>
                    <li>
                      <strong>การเยียวยาจิตใจ (Mental Health Support):</strong>{" "}
                      ในยุคที่ผู้คนเผชิญกับภาวะความวิตกกังวลสูง
                      สกุชชี่ทำหน้าที่เป็น "วัตถุแห่งความปลอดภัย" (Comfort
                      Object)
                      ที่ช่วยให้ผู้ใช้รู้สึกผ่อนคลายและมีสมาธิจดจ่ออยู่กับปัจจุบัน
                      ช่วยลดภาวะความเหนื่อยล้าสะสมจากการทำงานหรือการเรียนได้อย่างเรียบง่ายและเป็นธรรมชาติ
                    </li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-semibold text-[#1d1d1f] mb-3 text-base">
                    2. การสร้างมูลค่าในตลาดของสะสมและตลาดมือสอง (Collectibles &
                    Resale Ecosystem)
                  </h3>
                  <p>
                    ธุรกิจนี้ใช้กลยุทธ์การบริหารความหายากเพื่อสร้าง Ecosystem
                    ที่ยั่งยืน:
                  </p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>
                      <strong>
                        การสร้างมูลค่าผ่านความขาดแคลน (Scarcity Marketing):
                      </strong>{" "}
                      แบรนด์ชั้นนำมักใช้กลยุทธ์ผลิตแบบ Limited Edition
                      หรือการร่วมมือกับศิลปิน (Collab)
                      เพื่อสร้างความต้องการในกลุ่มนักสะสม ส่งผลให้เกิด
                      "ตลาดรีเซล" ที่สินค้ามีมูลค่าสูงขึ้นตามกาลเวลา
                    </li>
                    <li>
                      <strong>
                        การเชื่อมโยงกับความทรงจำ (Nostalgia Marketing):
                      </strong>{" "}
                      สกุชชี่กลายเป็นวัตถุที่เชื่อมโยงผู้คนเข้ากับความสุขในวัยเด็ก
                      ทำให้ผู้บริโภคในกลุ่มวัยทำงานพร้อมที่จะจ่ายเงินสูงขึ้นเพื่อครอบครองของสะสมที่เคยพลาดไปในอดีต
                      ซึ่งเป็นการสร้าง Brand Loyalty ที่แข็งแกร่งและยั่งยืน
                    </li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-semibold text-[#1d1d1f] mb-3 text-base">
                    3. การขับเคลื่อนด้วยกลยุทธ์ Viral Content บนแพลตฟอร์มดิจิทัล
                  </h3>
                  <p>
                    หัวใจสำคัญของการตลาดสกุชชี่คือการสร้าง "กระแส" ผ่าน Visual
                    และ Auditory Experience:
                  </p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>
                      <strong>Sensory Content Mastery:</strong>{" "}
                      การใช้เทคนิคถ่ายทำวิดีโอแบบ ASMR
                      ที่เน้นเสียงบีบและภาพการคืนตัวของโฟม เพื่อดึงดูดความสนใจบน
                      TikTok และ Instagram
                      ช่วยให้ผู้บริโภคเกิดความต้องการซื้อทันทีแม้ไม่ได้สัมผัสจริง
                    </li>
                    <li>
                      <strong>ชุมชนและการมีส่วนร่วม (Social Community):</strong>{" "}
                      การสร้างความสัมพันธ์ผ่าน Challenge ต่างๆ
                      รวมถึงการดึงเอาอินฟลูเอนเซอร์สายรีวิวมาสร้างคอนเทนต์ในแง่มุมต่างๆ
                      ทำให้เกิดกระแสบอกต่อ (Word-of-Mouth)
                      ที่ขยายฐานลูกค้าได้อย่างรวดเร็วและประหยัดงบการตลาด
                    </li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-semibold text-[#1d1d1f] mb-3 text-base">
                    4. การขยายฐานกลุ่มเป้าหมาย (Market Expansion & Lifestyle
                    Positioning)
                  </h3>
                  <p>
                    จากการเป็นสินค้าเฉพาะกลุ่ม (Niche Market)
                    ปัจจุบันธุรกิจสกุชชี่ได้วางตำแหน่งสินค้า (Product
                    Positioning) ให้เข้าถึงไลฟ์สไตล์ของคนทุกวัย:
                  </p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>
                      <strong>Lifestyle Integration:</strong>{" "}
                      สกุชชี่ถูกยกระดับให้เป็นไอเทมตกแต่งโต๊ะทำงาน (Desk Decor)
                      หรืออุปกรณ์เสริมสำหรับคลายเครียดของพนักงานออฟฟิศและนักเรียนระดับมหาวิทยาลัย
                    </li>
                    <li>
                      <strong>Market Versatility:</strong>{" "}
                      การปรับเปลี่ยนดีไซน์ให้มีความมินิมอล
                      หรือดูมีความเป็นผู้ใหญ่มากขึ้น
                      ทำให้สกุชชี่กลายเป็นสินค้าที่เข้าถึงไลฟ์สไตล์ของคนรุ่นใหม่ได้อย่างเป็นธรรมชาติ
                      ส่งผลให้ตลาดขยายตัวครอบคลุมตั้งแต่วัยเด็กจนถึงวัยทำงานอย่างมั่นคง
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </section>

          <section className="mb-20 mt-10" id="need-tools">
            <h2 className="text-3xl font-semibold mb-8 text-[#1d1d1f]">
              สถาปัตยกรรมระบบ
            </h2>

            <div className="space-y-6 text-[#86868b] leading-relaxed">
              <p className="max-w-3xl p-5">
                ระบบถูกออกแบบภายใต้แนวคิด{" "}
                <strong>Modern Scalable Architecture</strong>{" "}
                โดยแบ่งการทำงานเป็นส่วนที่ชัดเจนเพื่อประสิทธิภาพสูงสุดและการขยายตัวในอนาคต:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5">
                {/* Frontend Card */}
                <div className="p-6 border border-[#d2d2d7] rounded-[20px] transition-all duration-300 bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-[#1d1d1f]">
                      Frontend (Next.js & Tailwind)
                    </h3>
                    <RiNextjsFill className="text-2xl text-black" />
                  </div>
                  <p className="text-sm">
                    ใช้ Next.js มอบประสบการณ์การใช้งานแบบ Server-Side Rendering
                    (SSR) ที่รวดเร็ว ร่วมกับ Tailwind CSS เพื่อสร้าง UI
                    ที่มีความเป็นเอกภาพ เรียบง่าย และรองรับการแสดงผลทุกอุปกรณ์
                  </p>
                </div>

                {/* Backend Card */}
                <div className="p-6 border border-[#d2d2d7] rounded-[20px]  transition-all duration-300 bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-[#1d1d1f]">
                      Backend (Express.js)
                    </h3>
                    <SiExpress className="text-2xl text-[#303030]" />
                  </div>
                  <p className="text-sm">
                    Node.js ทำหน้าที่เป็น Middleware Layer สำหรับจัดการ Business
                    Logic ที่ซับซ้อน เชื่อมต่อกับ API ภายนอก
                    และควบคุมสิทธิ์การเข้าถึงข้อมูลด้วยความปลอดภัยระดับสูง
                  </p>
                </div>

                {/* Database Card */}
                <div className="p-6 border border-[#d2d2d7] rounded-[20px]  transition-all duration-300 bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-[#1d1d1f]">
                      Database (Supabase)
                    </h3>
                    <SiSupabase className="text-2xl text-[#3ECF8E]" />
                  </div>
                  <p className="text-sm">
                    ใช้ PostgreSQL บน Supabase
                    เพื่อการจัดการข้อมูลเชิงสัมพันธ์ที่มีประสิทธิภาพสูง
                    พร้อมระบบ Real-time Subscription และ Row Level Security
                    (RLS) เพื่อความปลอดภัยสูงสุด
                  </p>
                </div>

                {/* Data Flow Card */}
                <div className="p-6 border border-[#d2d2d7] rounded-[20px]  transition-all duration-300 bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-[#1d1d1f]">Data Flow</h3>
                    <RiFlowChart className="text-2xl text-[#0071e3]" />
                  </div>
                  <p className="text-sm">
                    ข้อมูลถูกจัดการผ่านการสื่อสารแบบ RESTful API โดยมี Supabase
                    เป็น Single Source of Truth พร้อมการตรวจสอบสิทธิ์ผ่าน
                    Supabase Auth เพื่อรักษาความเป็นส่วนตัวของข้อมูลผู้ใช้
                  </p>
                </div>
              </div>
            </div>
          </section>
         <section className="mb-24 mt-16" id="need-function">
  <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] mb-12">
    ความต้องการโดยใช้ฟังก์ชัน
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 p-5">
    
    {/* 1. Shop */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">หน้าร้านค้าออนไลน์</h3>
      <p className="text-[#86868b] leading-relaxed">
        สำรวจคอลเลกชันสกุชชี่ด้วยระบบการค้นหาอัจฉริยะ พร้อมสถานะสินค้าแบบ Real-time และระบบกรองสินค้าขั้นสูง เพื่อให้คุณค้นพบชิ้นงานที่ใช่สำหรับคลังสะสมของคุณ
      </p>
    </div>

    {/* 2. Orders */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">ระบบคำสั่งซื้อที่ปลอดภัย</h3>
      <p className="text-[#86868b] leading-relaxed">
        จัดการทุกขั้นตอนการชำระเงินได้อย่างไร้รอยต่อ ติดตามสถานะพัสดุได้ทุกสถานี และระบบบันทึกประวัติความเป็นเจ้าของเพื่อเพิ่มมูลค่าให้กับของสะสมชิ้นโปรดของคุณ
      </p>
    </div>

    {/* 3. Membership */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">พื้นที่สำหรับนักสะสม</h3>
      <p className="text-[#86868b] leading-relaxed">
        บันทึกคลังสะสมส่วนตัวและรายการสินค้าที่ชื่นชอบ พร้อมรับสิทธิประโยชน์จากระบบสมาชิกที่จะช่วยให้คุณได้รับประสบการณ์ที่เหนือกว่าในทุกการสั่งซื้อ
      </p>
    </div>

    {/* 4. Admin */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">การจัดการหลังบ้าน</h3>
      <p className="text-[#86868b] leading-relaxed">
        วิเคราะห์ภาพรวมธุรกิจด้วยข้อมูลเชิงลึกแบบ Real-time จัดการสต็อกสินค้าและสถานะการจัดส่งได้อย่างแม่นยำ เพื่อผลลัพธ์การดำเนินงานที่มีประสิทธิภาพสูงสุด
      </p>
    </div>

  </div>
</section>  
         <section className="mb-24 mt-16" id="non-function">
  <h2 className="text-2xl font-semibold mb-12">
    ความต้องการโดยไม่ใช้ฟังก์ชัน
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 p-5">
    
    {/* Performance */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">ประสิทธิภาพและความรวดเร็ว</h3>
      <p className="text-[#86868b] leading-relaxed">
        ระบบถูกปรับแต่งให้โหลดหน้าเว็บได้ในระดับมิลลิวินาที รองรับการแสดงผลผ่าน Server-Side Rendering (SSR) เพื่อให้ประสบการณ์การเลือกชมสินค้าเป็นไปอย่างลื่นไหลและไร้รอยต่อ
      </p>
    </div>

    {/* Scalability */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">การขยายตัวอย่างไร้ขีดจำกัด</h3>
      <p className="text-[#86868b] leading-relaxed">
        โครงสร้างฐานข้อมูลบน Supabase ถูกออกแบบมาเพื่อรองรับจำนวนผู้ใช้งานและปริมาณสินค้าที่เพิ่มขึ้นอย่างรวดเร็ว โดยยังคงความเสถียรและประสิทธิภาพสูงสุดในทุกสถานการณ์
      </p>
    </div>

    {/* Security */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">มาตรฐานความปลอดภัยขั้นสูง</h3>
      <p className="text-[#86868b] leading-relaxed">
        ข้อมูลลูกค้าได้รับการคุ้มครองด้วยระบบ Row Level Security (RLS) และการจัดการสิทธิ์ที่รัดกุม เพื่อรักษาความเป็นส่วนตัวและมาตรฐานความปลอดภัยตามหลักสากล
      </p>
    </div>

    {/* Usability */}
    <div className="flex flex-col">
      <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4">ประสบการณ์ผู้ใช้ที่เหนือระดับ</h3>
      <p className="text-[#86868b] leading-relaxed">
        อินเทอร์เฟซที่เรียบง่ายและใช้งานง่าย ออกแบบมาเพื่อทุกอุปกรณ์อย่างเป็นเอกภาพ มอบประสบการณ์การใช้งานที่เป็นหนึ่งเดียวทั้งบนสมาร์ทโฟน แท็บเล็ต และคอมพิวเตอร์
      </p>
    </div>

  </div>
</section>
       
         
        </div>
      </main>
    </div>
  );
}
