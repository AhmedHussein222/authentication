import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-amber-50">
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-xl">نظام المصادقة</span>
        </div>
        <nav className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700 transition"
          >
            تسجيل الدخول
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-md border border-purple-200 text-purple-700 hover:bg-purple-50 transition"
          >
            لوحة التحكم
          </Link>
        </nav>
      </header>

      <section className="px-6 lg:px-12 py-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-4">
            أهلاً بك في تجربة تسوّق عصرية وآمنة
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            سجّل دخولك بسهولة، وتمتّع بتجربة مخصصة مع حماية كاملة لبياناتك
            باستخدام ملفات تعريف ارتباط آمنة.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-3 rounded-md bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
            >
              ابدأ الآن
            </Link>
            <Link
              href="/dashboard"
              className="px-5 py-3 rounded-md border border-purple-200 text-purple-700 hover:bg-purple-50 transition"
            >
              استكشف اللوحة
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <Image src="/image.png" alt="Hero" width={520} height={520} />
        </div>
      </section>

      <section className="px-6 lg:px-12 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mb-4">
              <Image src="/globe.svg" alt="globe" width={20} height={20} />
            </div>
            <h3 className="font-semibold text-lg mb-2">تجربة سلسة</h3>
            <p className="text-gray-600">
              تصفّح سريع وسهل مع واجهة حديثة تدعم جميع الشاشات.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mb-4">
              <Image src="/window.svg" alt="window" width={20} height={20} />
            </div>
            <h3 className="font-semibold text-lg mb-2">أمان متقدم</h3>
            <p className="text-gray-600">
              تخزين التوكن في كوكي HttpOnly لحماية بياناتك من محاولات الاختراق.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mb-4">
              <Image src="/file.svg" alt="file" width={20} height={20} />
            </div>
            <h3 className="font-semibold text-lg mb-2">تكامل مرن</h3>
            <p className="text-gray-600">
              تكامل مباشر مع واجهات Yeshtery لعرض معلومات المستخدم والطلبات.
            </p>
          </div>
        </div>
      </section>

      <footer className="px-6 lg:px-12 py-8 border-t bg-white text-gray-500 text-sm">
        <div className="flex items-center justify-between">
          <span>© {new Date().getFullYear()} نظام المصادقة</span>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-gray-700">
              الدخول
            </Link>
            <Link href="/dashboard" className="hover:text-gray-700">
              اللوحة
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
