import AppLogoIcon from '@/components/app-logo-icon';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    title?: string;
    description?: string;
}

export default function AuthSplitLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    const { name, quote } = usePage<SharedData>().props;

    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0 bg-[#E195AB]">
            {/* --- BAGIAN KIRI (GAMBAR UNSPLASH) --- */}
            <div className="bg-muted relative hidden h-full flex-col p-10 text-white lg:flex dark:border-r overflow-hidden">
                {/* Overlay Hitam agar teks tetap terbaca */}
                <div className="absolute inset-0 bg-zinc-900/40 z-10" />
                
                {/* GAMBAR DARI UNSPLASH */}
                <img 
                    src="https://plus.unsplash.com/premium_photo-1673337265958-720aaa08d4ee?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Fresh Bakery" 
                    className="absolute inset-0 h-full w-full object-cover"
                />

                <Link href={route('home')} className="relative z-20 flex items-center text-lg font-medium">
                    <AppLogoIcon className="mr-2 size-24 fill-current text-white shadow-sm" />
                    <span className="drop-shadow-md">{name}</span>
                </Link>

                {quote && (
                    <div className="relative z-20 mt-auto">
                        <blockquote className="space-y-2 bg-black/20 p-4 rounded-lg backdrop-blur-sm">
                            <p className="text-lg italic">&ldquo;{quote.message}&rdquo;</p>
                            <footer className="text-sm text-neutral-200">{quote.author}</footer>
                        </blockquote>
                    </div>
                )}
            </div>

            {/* --- BAGIAN KANAN (FORM LOGIN) --- */}
            <div className="w-full lg:p-8 bg-[#FFEDFA]">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <Link href={route('home')} className="relative z-20 flex items-center justify-center lg:hidden">
                        <AppLogoIcon className="h-10 fill-current text-black sm:h-12" />
                    </Link>
                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-2xl font-bold tracking-tight text-amber-900">{title}</h1>
                        <p className="text-muted-foreground text-sm text-balance">{description}</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}