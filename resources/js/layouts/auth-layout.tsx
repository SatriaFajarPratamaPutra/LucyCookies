import { Link } from '@inertiajs/react';
import React from 'react';

interface Props {
    children: React.ReactNode;
    title: string;
    description: string;
}

export default function AuthSplitLayout({ children, title, description }: Props) {
    return (
        // Gunakan h-screen hanya di desktop, di HP gunakan min-h-screen agar bisa di-scroll
        <div className="relative min-h-screen flex flex-col md:grid md:grid-cols-2 lg:grid-cols-2 bg-white">
            
            {/* SISI KIRI: FORM LOGIN */}
            <div className="flex flex-col items-center justify-center p-6 sm:p-12 lg:p-20 w-full">
                <div className="w-full max-w-sm space-y-8">
                    {/* Logo / Kembali ke Home */}
                    <div className="flex flex-col items-center md:items-start">
                        <Link href="/" className="mb-6 flex items-center gap-2 font-black text-2xl text-[#DE3163]">
                            LucyCookies
                        </Link>
                        <div className="text-center md:text-left">
                            <h1 className="text-3xl font-black tracking-tight text-gray-900">{title}</h1>
                            <p className="mt-2 text-sm text-gray-500">{description}</p>
                        </div>
                    </div>

                    {/* Form Utama */}
                    <div className="mt-8">
                        {children}
                    </div>
                </div>
            </div>

            {/* SISI KANAN: GAMBAR (Hidden di HP, Muncul di Tablet/Desktop) */}
            <div className="hidden md:block relative bg-[#FDF7F7]">
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   {/* Ganti dengan gambar produk cookies kamu */}
                   <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl">
                        <img 
                            src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1000&auto=format&fit=crop" 
                            className="absolute inset-0 w-full h-full object-cover"
                            alt="Cookies"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#DE3163]/60 to-transparent"></div>
                        <div className="absolute bottom-12 left-12 right-12 text-white">
                            <p className="text-2xl font-black italic">"Kelezatan yang tak terlupakan di setiap gigitan."</p>
                        </div>
                   </div>
                </div>
            </div>
        </div>
    );
}