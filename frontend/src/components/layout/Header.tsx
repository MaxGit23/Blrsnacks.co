'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
// import { useCart } from '@/context/cart-context';
import { ScrollProgressRail } from './ScrollProgressRail';

const navLinks = [
    { href: '/products', label: 'Collection' },
    { href: '/categories/chips', label: 'Chips' },
    { href: '/categories/mixtures', label: 'Mixtures' },
    { href: '/categories/murukku', label: 'Murukku' },
    { href: '/categories/sweets', label: 'Sweets' },
    { href: '/batch-specials', label: 'Batch Specials' },
];

function BrandMark() {
    return (
        <img
            src="/blr-snacks-logo.webp"
            alt="BLR Snacks crest logo"
            width={80}
            height={80}
            loading="eager"
            decoding="sync"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
        />
    );
}

export default function Header() {
    const { user, isAuthenticated } = useAuth();
    // const { openCart, itemCount } = useCart();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="sticky top-0 z-50 flex flex-col w-full">
            {/* Sleek single-line announcement bar */}
            <div className="w-full bg-[#14110F] text-stone-100 text-sm sm:text-[15px] font-medium tracking-[0.03em] py-2.5 px-4 text-center border-b border-white/10">
                Fresh Morning Batches · Same-Day BLR Delivery · Call{' '}
                <a href="tel:8892981500" className="text-amber-300 hover:text-amber-200 transition-colors duration-150 font-semibold">
                    8892981500
                </a>
            </div>

            <header
                className={`[transition-property:background-color,border-color,box-shadow] duration-200 ease-out ${
                    scrolled
                        ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-stone-200'
                        : 'bg-[#FFFBFA] border-b border-stone-200/80'
                }`}
            >
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group shrink-0 cursor-pointer">
                        <BrandMark />
                        <span className="text-2xl sm:text-[26px] font-bold text-stone-900 font-display tracking-wide whitespace-nowrap">
                            BLR Snacks
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex flex-1 items-center justify-center gap-1.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2.5 text-lg font-semibold tracking-[0.01em] text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-full transition-colors duration-150 cursor-pointer font-body whitespace-nowrap"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                        {/* Cart symbol — commented out
                        <button
                            id="header-cart-trigger"
                            type="button"
                            onClick={openCart}
                            className="pressable relative inline-flex items-center gap-2 px-3 py-2 rounded-full border border-stone-200 bg-white text-stone-800 hover:border-stone-400 hover:text-stone-950 transition-colors duration-150 cursor-pointer"
                            aria-label={`Open tasting cart (${itemCount} items)`}
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                            </svg>
                            <span className="hidden sm:inline text-xs font-semibold font-body">Cart</span>
                            {itemCount > 0 && (
                                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-red-600 text-white tabular-nums">
                                    {itemCount}
                                </span>
                            )}
                        </button>
                        */}

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            className="lg:hidden pressable p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors duration-150 cursor-pointer"
                            onClick={() => setMobileOpen((o) => !o)}
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileOpen}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                                {mobileOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                )}
                            </svg>
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                <div
                    id="mobile-menu"
                    data-open={mobileOpen}
                    className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-xl border-b border-stone-200 menu-panel z-50"
                >
                    <div className="px-4 py-4 space-y-1">
                        {isAuthenticated && (
                            <div className="px-4 py-2 border-b border-stone-100 mb-2 text-sm font-semibold text-stone-900 font-body">
                                Hi, {user?.email?.split('@')[0] || 'Snacker'}
                            </div>
                        )}

                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="flex items-center px-4 py-3 text-lg font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-950 rounded-lg transition-colors duration-150 cursor-pointer font-body"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {isAuthenticated && (
                            <div className="pt-3 mt-2 border-t border-stone-100 space-y-1">
                                <Link
                                    href="/orders"
                                    className="flex items-center px-4 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-lg transition-colors duration-150 cursor-pointer font-body"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    My Orders
                                </Link>
                                <Link
                                    href="/account"
                                    className="flex items-center px-4 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-lg transition-colors duration-150 cursor-pointer font-body"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Account Settings
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>
            <ScrollProgressRail />
        </div>
    );
}
