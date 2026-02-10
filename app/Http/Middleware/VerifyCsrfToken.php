<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * Indicates whether the XSRF-TOKEN cookie should be set on the response.
     *
     * @var bool
     */
    protected $addHttpCookie = true;

    /**
     * URIs that should be excluded from CSRF verification.
     *
     * Ini WAJIB untuk React / frontend terpisah
     *
     * @var array<int, string>
     */
    protected $except = [

        // Semua API
        'api/*',

        // Auth basic
        'login',
        'register',
        'logout',

        // Sanctum
        'sanctum/csrf-cookie',

        // Optional (kalau kepake)
        'forgot-password',
        'reset-password',
    ];
}
