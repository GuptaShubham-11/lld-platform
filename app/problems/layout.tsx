import { BlueprintFooter } from '@/components/home/blueprint-footer';
import { Footer } from '@/components/home/footer';
import { Navbar } from '@/components/home/navbar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <BlueprintFooter />
    </>
  );
}
