'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { useUser } from '@clerk/nextjs';

export default function Footer() {
    const { user } = useUser();
    const isAdmin = user?.publicMetadata?.role === 'admin';

    return (
        <footer className="relative bg-[#0a0a0f] border-t border-white/[0.04] py-12 md:py-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="inline-block mb-4">
                            <span className="text-xl font-bold text-white">
                                EduNexus
                            </span>
                        </Link>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-6 max-w-xs">
                            Empowering students and faculty with next-generation academic tools.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { icon: Github, href: '#' },
                                { icon: Twitter, href: '#' },
                                { icon: Linkedin, href: '#' },
                            ].map(({ icon: Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/[0.04] text-zinc-400 hover:text-white hover:border-white/[0.08] transition-all"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Platform Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm">Platform</h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Resources', href: '/resources' },
                                { label: 'Projects', href: '/projects' },
                                { label: 'Search', href: '/search' },
                            ].map(({ label, href }) => (
                                <li key={label}>
                                    <Link href={href} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Role Based Links */}
                    <div>
                        {isAdmin ? (
                            <>
                                <h3 className="text-white font-semibold mb-4 text-sm">Admin</h3>
                                <ul className="space-y-3">
                                    {[
                                        { label: 'Upload', href: '/admin/upload' },
                                        { label: 'Curriculum', href: '/admin/curriculum' },
                                        { label: 'Dashboard', href: '/dashboard' },
                                    ].map(({ label, href }) => (
                                        <li key={label}>
                                            <Link href={href} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <>
                                <h3 className="text-white font-semibold mb-4 text-sm">Support</h3>
                                <ul className="space-y-3">
                                    {[
                                        { label: 'Help Center', href: '/settings/faqs' },
                                        { label: 'Contact', href: '/settings/contact' },
                                        { label: 'Feedback', href: '/settings/feedback' },
                                    ].map(({ label, href }) => (
                                        <li key={label}>
                                            <Link href={href} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm">Contact</h3>
                        <a
                            href="mailto:support@edunexus.edu"
                            className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
                        >
                            <Mail size={14} />
                            <span>support@edunexus.edu</span>
                        </a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-600 text-xs">
                        © {new Date().getFullYear()} EduNexus. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {[
                            { label: 'Privacy', href: '/settings/privacy' },
                            { label: 'Terms', href: '/settings/terms' },
                        ].map(({ label, href }) => (
                            <Link key={label} href={href} className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
