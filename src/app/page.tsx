import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="w-screen overflow-x-hidden">  {/* กันล้นแนวนอน */}
        <Image
          src="/THTD-Book.png"
          alt="Preview"
          width={1086}     // ใส่สัดส่วนจริงให้ Next คำนวณ
          height={768}
          sizes="100vw"    // บอกว่าใช้เต็ม viewport width
          style={{ width: "100vw", height: "auto", display: "block" }} // ✅ เต็มจอ, คงสัดส่วน
          priority
        />
      </div>
    </main>
  );
}
