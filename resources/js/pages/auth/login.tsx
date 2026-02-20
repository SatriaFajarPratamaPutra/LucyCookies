import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, Eye, EyeOff } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    const [showPassword, setShowPassword] = useState(false);

    return (
        // AuthLayout biasanya membungkus konten di tengah layar
        <AuthLayout 
            title="Selamat Datang Kembali" 
            description="Masukkan detail akun Anda untuk mengakses dashboard LucyCookies."
        >
            <Head title="Login" />

            {/* Container Utama dengan Max-Width agar tidak terlalu lebar di Desktop */}
            <div className="mx-auto w-full max-w-md space-y-6">
                
                {status && (
                    <div className="rounded-lg bg-green-50 p-4 text-center text-sm font-medium text-green-600 border border-green-200">
                        {status}
                    </div>
                )}

                <form className="flex flex-col gap-5" onSubmit={submit}>
                    <div className="grid gap-4">
                        
                        {/* INPUT EMAIL */}
                        <div className="grid gap-2">
                            <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="email@example.com"
                                className="h-11 shadow-sm focus-visible:ring-[#DE3163]" 
                            />
                            <InputError message={errors.email} />
                        </div>

                        {/* INPUT PASSWORD */}
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-sm font-semibold">Kata Sandi</Label>
                                {canResetPassword && (
                                    <TextLink href={route('password.request')} className="text-xs text-[#DE3163] hover:underline" tabIndex={5}>
                                        Lupa kata sandi?
                                    </TextLink>
                                )}
                            </div>
                            
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'} 
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Masukkan password"
                                    className="h-11 pr-11 shadow-sm focus-visible:ring-[#DE3163]"
                                />
                                
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-[#DE3163] transition-colors"
                                    tabIndex={-1}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-5 w-5" />
                                    ) : (
                                        <Eye className="h-5 w-5" />
                                    )}
                                </button>
                            </div>
                            <InputError message={errors.password} />
                        </div>

                        {/* REMEMBER ME & OTHER OPTIONS */}
                        <div className="flex items-center space-x-2 py-1">
                            <Checkbox
                                id="remember"
                                checked={data.remember}
                                onCheckedChange={(checked) => setData('remember', checked === true)}
                                tabIndex={3}
                                className="border-gray-300 data-[state=checked]:bg-[#DE3163] data-[state=checked]:border-[#DE3163]"
                            />
                            <Label htmlFor="remember" className="text-sm font-medium leading-none cursor-pointer">
                                Ingat saya di perangkat ini
                            </Label>
                        </div>

                        {/* SUBMIT BUTTON */}
                        <Button 
                            type="submit" 
                            className="mt-2 w-full h-11 bg-[#DE3163] hover:bg-[#c22b56] text-white font-bold transition-all shadow-md active:scale-[0.98]" 
                            tabIndex={4} 
                            disabled={processing}
                        >
                            {processing ? (
                                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                            ) : null}
                            Log in
                        </Button>
                    </div>

                    {/* REGISTER LINK */}
                    <div className="text-center text-sm text-muted-foreground mt-2">
                        Belum punya akun?{' '}
                        <TextLink href={route('register')} className="text-[#DE3163] font-bold hover:underline" tabIndex={5}>
                            Daftar Sekarang
                        </TextLink>
                    </div>
                </form>
            </div>
        </AuthLayout>
    );
}