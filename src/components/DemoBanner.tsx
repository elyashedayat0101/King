import Link from "next/link";

/**
 * Server-rendered banner shown only when the app runs without a database
 * (public demo mode). In live mode with DATABASE_URL configured it renders nothing.
 */
export function DemoBanner() {
  if (process.env.DATABASE_URL) return null;
  return (
    <div className="demo-banner" role="status">
      <span className="demo-dot" aria-hidden="true" />
      <p>
        حالت نمایشی عمومی — اطلاعات نمونه است و ذخیره نمی‌شود. برای انتشار نسخه واقعی، راهنمای{" "}
        <Link href="/publish">انتشار عمومی</Link> را ببینید.
      </p>
    </div>
  );
}
