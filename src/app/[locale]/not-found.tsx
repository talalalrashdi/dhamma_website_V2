import { Header } from "@/components/layout/Header";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[25rem] items-center overflow-hidden md:min-h-[28rem]">
      <Header />

      <div className="absolute inset-0 z-0 overflow-hidden bg-[linear-gradient(135deg,#17363d_0%,#1E464F_44%,#455D65_72%,#EACF9B_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.24),transparent_22%),radial-gradient(circle_at_top_right,rgba(194,112,104,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_24%)]" />
      </div>

      <div className="section relative z-10 flex min-h-[25rem] items-center justify-center py-24 md:min-h-[28rem]">
        <div className="glass-card max-w-2xl rounded-[2rem] p-8 text-center">
          <p className="eyebrow">404</p>
          <h1 className="display-title mt-4 text-4xl font-black md:text-5xl">
            الصفحة غير موجودة / Page not found
          </h1>
          <p className="muted mt-5 text-lg leading-8">
            قد يكون الرابط غير صحيح أو تم نقل الصفحة.
            <br />
            The link may be incorrect or the page has moved.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              className="rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white"
              href="/"
            >
              الرئيسية
            </Link>
            <Link
              className="rounded-full border border-[var(--color-border)] px-5 py-3 text-sm font-semibold"
              href="/"
              locale="en"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
