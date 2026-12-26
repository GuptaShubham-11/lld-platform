import { HomeLayout } from '@/components/home/home-layout';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <HomeLayout>{children}</HomeLayout>;
}
