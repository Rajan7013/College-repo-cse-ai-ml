'use client';

import Link from 'next/link';
import { User, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useUser, SignInButton, SignOutButton } from '@clerk/nextjs';
import { getUserRole } from '@/lib/actions/resources';

export default function Navbar() {
    const { isSignedIn, user } = useUser();
    const [userRole, setUserRole] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRole() {
            if (isSignedIn && user) {
                const role = await getUserRole();
                setUserRole(role);
            } else {
                setUserRole(null);
            }
        }
        fetchRole();
    }, [isSignedIn, user]);

    return (
        <nav className="bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/[0.04] sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">E</span>
                        </div>
                        <span className="text-lg font-semibold text-white">
                            EduNexus
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link
                            href="/"
                            className="text-zinc-400 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                        >
                            Home
                        </Link>

                        {isSignedIn && (
                            <>
                                <Link
                                    href="/resources"
                                    className="text-zinc-400 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                                >
                                    Resources
                                </Link>
                                <Link
                                    href="/projects"
                                    className="text-zinc-400 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                                >
                                    Projects
                                </Link>

                                {userRole === 'admin' && (
                                    <>
                                        <Link
                                            href="/admin/curriculum"
                                            className="text-zinc-400 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                                        >
                                            Curriculum
                                        </Link>
                                        <Link
                                            href="/admin/dashboard"
                                            className="text-zinc-400 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                                        >
                                            Dashboard
                                        </Link>
                                    </>
                                )}
                            </>
                        )}
                    </div>

                    {/* Auth Section */}
                    <div className="hidden md:flex items-center gap-3">
                        {isSignedIn ? (
                            <>
                                <Link
                                    href="/profile"
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors"
                                >
                                    <User className="h-4 w-4 text-zinc-400" />
                                    <span className="text-sm text-zinc-300 truncate max-w-[120px]">
                                        {user?.firstName || user?.emailAddresses[0]?.emailAddress?.split('@')[0] || 'Profile'}
                                    </span>
                                </Link>
                                <SignOutButton>
                                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors">
                                        <LogOut className="h-4 w-4" />
                                    </button>
                                </SignOutButton>
                            </>
                        ) : (
                            <SignInButton mode="modal">
                                <button className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white text-sm font-medium rounded-lg transition-colors">
                                    Sign In
                                </button>
                            </SignInButton>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
