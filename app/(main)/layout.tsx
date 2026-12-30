'use client';

import { AppSidebar } from '@/components/dashboard/app-sidebar';
import { BlueprintFooter } from '@/components/home/blueprint-footer';
import { Footer } from '@/components/home/footer';
import { Navbar } from '@/components/home/navbar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useSession } from 'next-auth/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  return (
    <>
      {status === 'authenticated' ? (
        <SidebarProvider open={false} className="bg-secondary p-2">
          <AppSidebar key={'app-sidebar-designLoop'} />
          <main className="bg-background w-full rounded-lg">{children}</main>
        </SidebarProvider>
      ) : (
        <>
          <Navbar />
          <main className="p-4">{children}</main>
          <Footer />
          <BlueprintFooter />
        </>
      )}
    </>
  );
}
