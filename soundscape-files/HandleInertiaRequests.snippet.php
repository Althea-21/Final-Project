<?php
// In app/Http/Middleware/HandleInertiaRequests.php, inside share():
// (the starter kit already shares 'auth'; add 'flash' so success toasts work)

return [
    ...parent::share($request),
    'flash' => [
        'success' => fn () => $request->session()->get('success'),
    ],
];
