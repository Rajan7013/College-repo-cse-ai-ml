'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Rocket, Shield, User } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useState, useEffect } from 'react';
import { getUserRole } from '@/lib/actions/resources';

export default function BottomNav() {
    const pathname = usePathname();
    const { isSignedIn } = useUser();
    const [userRole, setUserRole] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRole() {
            if (isSignedIn) {
                const role = await getUserRole();
                setUserRole(role);
            }
        }
        fetchRole();
    }, [isSignedIn]);

    const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

    const navItems = [
        { href: '/', icon: Home, label: 'Home', active: pathname === '/' },
        { href: '/resources', icon: BookOpen, label: 'Library', active: isActive('/resources') },
        { href: '/projects', icon: Rocket, label: 'Projects', active: isActive('/projects') },
        userRole === 'admin'
            ? { href: '/admin/dashboard', icon: Shield, label: 'Admin', active: isActive('/admin') }
            : { href: '/profile', icon: User, label: 'Profile', active: isActive('/profile') },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-white/[0.04] z-50">
            <div className="grid grid-cols-4 h-16 items-center px-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex flex-col items-center justify-center gap-1 py-2 rounded-lg transition-colors ${
                            item.active
                                ? 'text-blue-400'
                                : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                    >
                        <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
                        <span className="text-[10px] font-medium">{item.label}</span>
                    </Link>
                ))}
            </div>
            {/* Safe area spacing */}
            <div className="h-[env(safe-area-inset-bottom)] bg-[#0a0a0f]"></div>
        </div>
    );
}
