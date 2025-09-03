"use client";

import { SessionProvider } from "next-auth/react";

export default function NextAuthProviderxyz({
  children, session
}: {
  children: React.ReactNode;
  session?: any;
}) {
  // return <SessionProvider>{children}</SessionProvider>;
    return <SessionProvider session={session}>{children}</SessionProvider>;
}
