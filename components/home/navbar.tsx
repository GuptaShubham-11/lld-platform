'use client';

import { useRouter } from 'next/navigation';
import { BrandName } from '../core/brand-name';
import { Button } from '../ui/button';

export const Navbar = () => {
  const router = useRouter();

  return (
    <header className="flex items-center justify-between gap-4 max-w-7xl mx-auto p-4">
      <BrandName href={'/'} />
      <div className="flex items-center justify-center gap-2">
        <Button className={'cursor-pointer'} onClick={() => router.push('/auth')}>
          Sign Up
        </Button>
        <Button variant={'secondary'} className={'cursor-pointer'}>
          Sign In
        </Button>
      </div>
    </header>
  );
};
