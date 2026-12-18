"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Bars3Icon,
    XMarkIcon,
    HomeIcon,
    BriefcaseIcon,
    PlusIcon,
    PlusCircleIcon,
    ChatBubbleLeftRightIcon,
    ChatBubbleBottomCenterTextIcon,
    UserCircleIcon,
    UserIcon,
    CreditCardIcon,
    BellIcon,
    ArrowRightOnRectangleIcon,
    ClipboardDocumentListIcon,
    UsersIcon,
    Squares2X2Icon,
    ListBulletIcon,
    MagnifyingGlassPlusIcon,
    CurrencyDollarIcon,
    Cog6ToothIcon,
    QuestionMarkCircleIcon,
    StarIcon,
    ShieldCheckIcon,
    ArrowTrendingUpIcon,
    DocumentTextIcon
} from "@heroicons/react/24/outline";
import { Toaster } from "react-hot-toast";

const REQUESTED_ICONS = {
    StarIcon,
    HomeIcon,
    BriefcaseIcon,
    PlusIcon,
    PlusCircleIcon,
    ChatBubbleLeftRightIcon,
    ChatBubbleBottomCenterTextIcon,
    UserCircleIcon,
    UserIcon,
    CreditCardIcon,
    BellIcon,
    ArrowRightOnRectangleIcon,
    ClipboardDocumentListIcon,
    UsersIcon,
    Squares2X2Icon,
    ListBulletIcon,
    MagnifyingGlassPlusIcon,
    CurrencyDollarIcon,
    Cog6ToothIcon,
    QuestionMarkCircleIcon,
    ShieldCheckIcon,
    ArrowTrendingUpIcon,
    DocumentTextIcon
};

export default function DashboardLayout({ children, navItems, user }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    const handleLogout = async (e) => {
        if (e) e.preventDefault();
        try {
            await fetch("/api/auth/logout", { method: "POST" });
            router.push("/auth/login");
            router.refresh();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#fdfbf7] dark:bg-black font-sans">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm xl:hidden transition-opacity"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 z-50 h-screen w-72 bg-[#fefaf6] dark:bg-zinc-900 border-r border-red-100 dark:border-zinc-800
        transition-transform duration-300 ease-in-out xl:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
                <div className="flex flex-col h-full">
                    {/* Festive Top Accent */}
                    <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-[#14532d] via-[#b91c1c] to-[#d97706]" />
                    {/* Logo Section */}
                    <div className="p-6 flex items-center justify-between">
                        <Link href="/" className="flex items-center">
                            <img
                                src="/allcarepros-logo.png"
                                alt="All Care Pros"
                                className="h-12 w-auto object-contain"
                            />
                        </Link>
                        <button className="xl:hidden p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg" onClick={toggleSidebar}>
                            <XMarkIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4 no-scrollbar">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = REQUESTED_ICONS[item.icon] || HomeIcon;

                            if (item.href.includes("logout")) {
                                return (
                                    <div key={item.name}>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10"
                                        >
                                            <Icon className="w-5 h-5 shrink-0" />
                                            {item.name}
                                        </button>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all
                    ${isActive
                                            ? "bg-[#1149C7] text-white shadow-lg shadow-[#1149C7]/20"
                                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white"
                                        }
                  `}
                                    onClick={() => setIsSidebarOpen(false)}
                                >
                                    <Icon className="w-5 h-5 shrink-0" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Sidebar Footer - User Profile (Mobile Only Context) */}
                    <div className="p-2 border-t border-zinc-200 dark:border-zinc-800">
                        <div className="flex items-center gap-3 mb-4 xl:hidden">
                            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700 overflow-hidden">
                                {user?.profileImage ? (
                                    <img
                                        src={user.profileImage}
                                        alt={user.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <UserCircleIcon className="w-6 h-6 text-zinc-500" />
                                )}
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">{user?.name || user?.email}</p>
                                <p className="text-xs text-zinc-500 truncate">{user?.role}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
                        >
                            <ArrowRightOnRectangleIcon className="w-5 h-5" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="xl:pl-72 flex flex-col min-h-screen max-w-full overflow-x-hidden">
                {/* Header */}
                <header className="sticky top-0 z-30 flex items-center justify-between px-6 h-20 bg-[#fefaf6]/90 dark:bg-black/50 backdrop-blur-md border-b border-red-100 dark:border-zinc-800">
                    <div className="flex items-center xl:hidden">
                        <Link href="/" className="flex items-center">
                            <img
                                src="/allcarepros-logo.png"
                                alt="All Care Pros"
                                className="h-8 w-auto object-contain"
                            />
                        </Link>
                    </div>

                    <div className="flex-1 px-4 xl:px-0 flex items-center gap-3">
                        <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest hidden sm:block">
                            Welcome Back, {user?.name?.split(' ')[0] || user?.email?.split('@')[0]}
                        </h2>
                        <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1 text-[11px] font-bold text-[#991b1b] shadow-xs">
                            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#166534]" />
                            Happy Holidays
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            className="xl:hidden p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
                            onClick={toggleSidebar}
                        >
                            <Bars3Icon className="w-6 h-6" />
                        </button>


                        {/* Desktop User Menu (Hidden on mobile) */}
                        <div className="hidden xl:flex items-center gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                            <div className="text-right">
                                <p className="text-sm font-bold text-zinc-900 dark:text-white">{user?.name || user?.email}</p>
                                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mt-0.5">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1149C7] to-[#155DFC] p-[1px] shadow-lg shadow-[#1149C7]/20">
                                <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center overflow-hidden">
                                    {user?.profileImage ? (
                                        <img
                                            src={user.profileImage}
                                            alt={user.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <UserCircleIcon className="w-6 h-6 text-zinc-400" />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 p-6 xl:p-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    {children}
                </main>
            </div>
            {/* Toast Notifications */}
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 4000,
                    style: {
                        background: '#333',
                        color: '#fff',
                    },
                    success: {
                        duration: 3000,
                        iconTheme: {
                            primary: '#10b981',
                            secondary: '#fff',
                        },
                    },
                    error: {
                        duration: 4000,
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#fff',
                        },
                    },
                }}
            />
        </div>
    );
}
