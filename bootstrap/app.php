<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Support\Facades\Route;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
    $middleware->trustProxies(at: '*');
    })

    ->withMiddleware(function (Middleware $middleware) {
        // 1. Pengaturan Cookie
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        // 2. Middleware Web (Inertia, dll)
        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        // 3. Registrasi Alias Middleware Spatie
        $middleware->alias([
            'role' => \Spatie\Permission\Middleware\RoleMiddleware::class,
            'permission' => \Spatie\Permission\Middleware\PermissionMiddleware::class,
            'role_or_permission' => \Spatie\Permission\Middleware\RoleOrPermissionMiddleware::class,
        ]);

        // 4. Pengecualian CSRF untuk Midtrans Webhook
        // Pastikan path sesuai dengan yang didaftarkan di routes/api.php
        $middleware->validateCsrfTokens(except: [
            'api/midtrans-callback', 
        ]);

        // 5. Pengaturan Redirect Otomatis
        $middleware->redirectTo(
            guests: '/login',
            users: function ($request) {
                if ($request->user() && method_exists($request->user(), 'hasRole')) {
                    if ($request->user()->hasRole('admin')) {
                        return '/admin/dashboard';
                    }
                }
                return '/dashboard';
            }
        );
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();