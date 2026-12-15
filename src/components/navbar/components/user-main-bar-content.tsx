'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import Overlay from "@/components/primitives/overlay";
import { authClient } from "@/lib/auth-client";

type UserMainBarContentProps = {
  isLogged: boolean;
  isAdmin: boolean;
};

export const UserMainBarContent = ({ isLogged, isAdmin }: UserMainBarContentProps) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  // Sign out through the auth client (not a Server Action) so the client-side
  // session store used by useSession() is updated and the bar re-renders,
  // even when we are already on /home and nothing remounts.
  const handleLogout = () => {
    startTransition(async () => {
      await authClient.signOut();
      router.push('/home');
      router.refresh();
    });
  };

  const hoverStyle = "hover:underline";
  const wrapperStyle = "space-x-2.5 flex";

  if (!isLogged) {
    return (
      <div className={wrapperStyle}>
        <Link href="/login" className={hoverStyle}>
          <span>Login</span>
        </Link>
      </div>
    );
  }

  const message = isAdmin
    ? "Welcome back! You have admin access."
    : "Welcome! This is a demo account with restricted access.";
  const mobileMessage = isAdmin ? "Admin access." : "Demo account";

  return (
    <>
      {isPending && <Overlay message="Goodbye!" />}
      <p
        data-mobile={mobileMessage}
        data-desktop={message}
        className="before:content-[attr(data-mobile)] md:before:content-none md:before:hidden md:after:content-[attr(data-desktop)] before:block after:hidden md:after:block"
      />
      <div className={wrapperStyle}>
        <Link href="/admin" className={hoverStyle}>
          <span>Admin</span>
        </Link>
        <button
          className={hoverStyle}
          onClick={handleLogout}
        >
          <span>Logout</span>
        </button>
      </div>
    </>
  );
};
