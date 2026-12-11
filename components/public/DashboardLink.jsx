import { auth } from "@/auth";
import Link from "next/link";
import { MdOutlineSpaceDashboard, MdLogin } from "react-icons/md";

export default async function DashboardLink() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <Link
      href={isLoggedIn ? "/dashboard" : "/login"}
      aria-label={isLoggedIn ? "Buka dashboard admin" : "Masuk ke admin"}
      className="cta-button inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 lg:min-h-11 lg:w-auto lg:px-3"
    >
      {isLoggedIn ? (
        <MdOutlineSpaceDashboard className="size-5" aria-hidden="true" />
      ) : (
        <MdLogin className="size-5" aria-hidden="true" />
      )}
      <span>{isLoggedIn ? "Dashboard" : "Masuk Admin"}</span>
    </Link>
  );
}
