'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { DashboardSquare01Icon, TaskDaily01Icon } from '@hugeicons/core-free-icons';
import { BrandName } from '@/components/core/brand-name';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { cn } from 'cn';
import { useSession } from 'next-auth/react';
import { UserSidebar } from './user-sidebar';

const NAV_ITEMS = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: DashboardSquare01Icon,
    tooltip: 'Dashboard',
  },
  {
    title: 'Problems',
    href: '/problems',
    icon: TaskDaily01Icon,
    tooltip: 'Problems',
  },
] as const;

export function AppSidebar() {
  const pathname = usePathname();
  const { data } = useSession();

  return (
    <Sidebar collapsible="icon" className="border-none">
      {/* <SidebarHeader className="bg-secondary">
                <SidebarTrigger size={'icon-lg'} className={'hover:bg-background'} />
            </SidebarHeader> */}

      <SidebarContent className="bg-secondary">
        <SidebarGroup>
          <SidebarGroupContent className="py-1">
            <SidebarMenu className="gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      className={cn('hover:bg-accent data-active:bg-accent')}
                      isActive={isActive}
                      tooltip={item.tooltip}
                      render={
                        <Link href={item.href} aria-current={isActive ? 'page' : undefined} />
                      }
                    >
                      <HugeiconsIcon icon={item.icon} strokeWidth={2} aria-hidden="true" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className={cn('my-auto rotate-270')}>
          <SidebarGroupContent>
            <BrandName href={'/'} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-secondary">
        {data?.user && <UserSidebar user={data.user} />}
      </SidebarFooter>
    </Sidebar>
  );
}
