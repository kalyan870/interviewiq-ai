import Link from "next/link";

export const metadata = { title: "Account access | InterviewIQ AI" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f8f8f4] px-6 py-16 text-[#17221c]">
      <section className="w-full max-w-lg rounded-3xl border border-[#dce7df] bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[.14em] text-[#0d5c46]">InterviewIQ AI</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Account sign-in isn’t available in this preview.</h1>
        <p className="mt-4 leading-7 text-[#587066]">You can start a practice interview without an account. Sign-in and cross-device accounts are not enabled in this build.</p>
        <Link href="/#practice" className="mt-7 inline-flex rounded-xl bg-[#0d5c46] px-5 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d5c46]">
          Continue to practice
        </Link>
      </section>
    </main>
  );
}
