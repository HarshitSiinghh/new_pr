











// src/routes/admin/_layout/-components/Navbar.tsx
// src/routes/admin/_layout/-components/Navbar.tsx
import ProfileMenu from './ProfileMenu';
import { Bars3Icon } from '@heroicons/react/24/outline';
import useStore from '@/routes/app/AppLayout/store/store';
// Navbar.tsx
export default function Navbar() {
  const { toggleSidebar } = useStore();

  return (
    <header className="fixed top-0 right-0 left-0 h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 z-[1000] flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-4">
        {/* Hamburger Menu - Hidden on Desktop */}
        <button 
          onClick={toggleSidebar} 
          className="p-2 hover:bg-gray-100 rounded-lg md:hidden transition-colors"
        >
          <Bars3Icon className="w-6 h-6 text-gray-700" />
        </button>

        <h1 className="font-bold text-lg text-gray-900 tracking-tight">
          Company <span className="text-blue-600">Logo</span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <ProfileMenu />
      </div>
    </header>
  );
}