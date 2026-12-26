import { BlueprintFooter } from './blueprint-footer';
import { Footer } from './footer';
import { Navbar } from './navbar';

export const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <BlueprintFooter />
    </>
  );
};
