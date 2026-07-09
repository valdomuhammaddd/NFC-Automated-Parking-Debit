<!-- Design System -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Welcome</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                            "tertiary-fixed-dim": "#ffb877",
                            "on-error-container": "#93000a",
                            "on-primary": "#ffffff",
                            "on-tertiary": "#ffffff",
                            "on-error": "#ffffff",
                            "inverse-primary": "#94ccff",
                            "inverse-surface": "#2d3135",
                            "on-primary-fixed": "#001d32",
                            "outline-variant": "#bfc7d1",
                            "on-surface-variant": "#404850",
                            "tertiary": "#864a00",
                            "error-container": "#ffdad6",
                            "outline": "#707881",
                            "surface-container-lowest": "#ffffff",
                            "tertiary-fixed": "#ffdcc0",
                            "on-secondary": "#ffffff",
                            "primary-fixed": "#cde5ff",
                            "inverse-on-surface": "#eef1f6",
                            "secondary-fixed-dim": "#ffb784",
                            "secondary-container": "#ff850d",
                            "surface-container-highest": "#e0e2e8",
                            "surface-variant": "#e0e2e8",
                            "on-surface": "#181c20",
                            "on-secondary-container": "#602e00",
                            "surface": "#f7f9ff",
                            "on-tertiary-fixed-variant": "#6c3a00",
                            "on-secondary-fixed": "#301400",
                            "surface-container-low": "#f1f4f9",
                            "primary-fixed-dim": "#94ccff",
                            "secondary": "#954a00",
                            "on-tertiary-container": "#fff6f1",
                            "surface-bright": "#f7f9ff",
                            "background": "#f7f9ff",
                            "on-tertiary-fixed": "#2e1600",
                            "on-primary-container": "#f3f7ff",
                            "error": "#ba1a1a",
                            "surface-tint": "#006399",
                            "tertiary-container": "#a95f00",
                            "on-primary-fixed-variant": "#004b74",
                            "primary-container": "#0077b6",
                            "surface-container-high": "#e6e8ee",
                            "on-background": "#181c20",
                            "surface-container": "#ebeef4",
                            "on-secondary-fixed-variant": "#713700",
                            "primary": "#005d90",
                            "secondary-fixed": "#ffdcc6",
                            "surface-dim": "#d7dae0"
                    },
                    "borderRadius": {
                            "DEFAULT": "0.25rem",
                            "lg": "0.5rem",
                            "xl": "0.75rem",
                            "full": "9999px"
                    },
                    "spacing": {
                            "gutter": "16px",
                            "stack-md": "16px",
                            "stack-sm": "8px",
                            "unit": "8px",
                            "container-padding": "24px",
                            "stack-lg": "32px"
                    },
                    "fontFamily": {
                            "title-lg": ["Lexend"],
                            "headline-md": ["Lexend"],
                            "body-md": ["Inter"],
                            "display-lg-mobile": ["Lexend"],
                            "display-lg": ["Lexend"],
                            "body-lg": ["Inter"],
                            "label-md": ["Inter"]
                    },
                    "fontSize": {
                            "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                            "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                            "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                            "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                            "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                            "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                            "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        .clay-button {
            box-shadow: inset -2px -2px 6px rgba(0,0,0,0.2), inset 2px 2px 6px rgba(255,255,255,0.4), 0 8px 15px rgba(255,133,13,0.4);
            border-bottom: 4px solid #a95f00; /* tertiary-container roughly maps to darker orange */
            transition: all 0.15s ease-out;
        }
        .clay-button:active {
            transform: translateY(4px);
            box-shadow: inset -1px -1px 4px rgba(0,0,0,0.2), inset 1px 1px 4px rgba(255,255,255,0.4), 0 2px 5px rgba(255,133,13,0.3);
            border-bottom-width: 0px;
            margin-bottom: 4px;
        }
        .nfc-pulse {
            animation: pulse 2s infinite cubic-bezier(0.4, 0, 0.6, 1);
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: .5; transform: scale(1.05); }
        }
    </style>
</head>
<body class="bg-surface-container-lowest h-screen w-full flex flex-col justify-center items-center overflow-hidden px-container-padding font-body-lg text-on-surface">
<!-- Main Content Area -->
<main class="w-full max-w-[400px] flex flex-col items-center justify-center flex-grow text-center relative z-10">
<!-- Background decorative glow -->
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary-container opacity-20 rounded-full blur-3xl -z-10 nfc-pulse"></div>
<!-- Mascot Image -->
<div class="w-64 h-64 mb-stack-lg relative">
<img alt="The Guard Cone Mascot" class="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,119,182,0.2)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSHFYkYty7IbmvHUzTEzNTMKOypUoBfEaMcb8tx_9414JjwMwmeCr2Bpgtc_WMAoGax4EshtCx5h7PnOf6eU8YBtyckBu98XeFc03FuulgGQ6RA56qAWvX5qtYwXRJljp69ORPpYl948ZdeAT7T0tb_tB2UY_-DIqO2qZ0a7vX1MtTtb9S8OgtGBFEiNW581FQBg2nd8RiAjlV-9gTRNfEX3MXdbPMy0dUY_ZvnJuKwa6RDhyHYZZvlQc6Fp_kHSI3OE8cPpkYNHwA"/>
</div>
<!-- Brand Title -->
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary-container mb-stack-sm tracking-tight drop-shadow-sm">
            MARKIR
        </h1>
<!-- Subtitle -->
<p class="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-[280px]">
            Smart parking management with tactile precision.
        </p>
<!-- CTA Button -->
<button class="clay-button bg-secondary-container text-on-secondary-container w-full py-4 rounded-xl font-headline-md text-title-lg flex items-center justify-center gap-2 cursor-pointer mt-auto mb-stack-lg md:mb-0 max-w-[300px]">
<span>Get Started</span>
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">arrow_forward</span>
</button>
</main>
</body></html>

<!-- The Guard Cone Mascot -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Markir - Admin Home</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config Injection -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary-container": "#f47d00",
                        "on-tertiary": "#4b2700",
                        "on-primary": "#003352",
                        "on-error-container": "#ffdad6",
                        "background": "#101418",
                        "on-secondary": "#502500",
                        "surface-container": "#1c2024",
                        "tertiary-fixed": "#ffdcc0",
                        "inverse-primary": "#006399",
                        "surface": "#101418",
                        "outline": "#8a919b",
                        "surface-container-high": "#272a2f",
                        "on-primary-container": "#f3f7ff",
                        "on-background": "#e0e2e8",
                        "secondary-fixed": "#ffdcc6",
                        "on-surface-variant": "#bfc7d1",
                        "on-primary-fixed": "#001d32",
                        "tertiary": "#ffb877",
                        "on-tertiary-container": "#fff6f1",
                        "outline-variant": "#404850",
                        "surface-tint": "#94ccff",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-low": "#181c20",
                        "primary-fixed": "#cde5ff",
                        "surface-container-highest": "#31353a",
                        "primary": "#94ccff",
                        "primary-container": "#0077b6",
                        "error-container": "#93000a",
                        "on-surface": "#e0e2e8",
                        "tertiary-container": "#a95f00",
                        "primary-fixed-dim": "#94ccff",
                        "on-secondary-fixed": "#301400",
                        "surface-variant": "#31353a",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary-fixed-variant": "#004b74",
                        "error": "#ffb4ab",
                        "on-secondary-container": "#572900",
                        "secondary-fixed-dim": "#ffb784",
                        "secondary": "#ffb784",
                        "inverse-surface": "#e0e2e8",
                        "surface-dim": "#101418",
                        "surface-bright": "#36393e",
                        "inverse-on-surface": "#2d3135"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "margin-desktop": "48px",
                        "md": "24px",
                        "sm": "12px",
                        "base": "8px",
                        "gutter": "16px",
                        "lg": "40px",
                        "xl": "64px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "title-md": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "body-md": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        /* Custom Neumorphic Utilities */
        .neu-extruded {
            box-shadow: 4px 4px 10px #000000, -2px -2px 8px rgba(255, 255, 255, 0.05);
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .neu-inset {
            box-shadow: inset 4px 4px 10px rgba(0, 0, 0, 0.6), inset -2px -2px 8px rgba(255, 255, 255, 0.05);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-[#000000] text-on-surface font-body-md antialiased pb-32 flex flex-col min-h-screen">
<!-- TopAppBar Shared Component -->
<header class="w-full top-0 sticky bg-background dark:bg-background shadow-[inset_1px_1px_0px_rgba(255,255,255,0.1)] bg-surface-container shadow-[4px_4px_10px_#000000,_-2px_-2px_8px_rgba(255,255,255,0.05)] flex justify-between items-center px-margin-mobile py-sm z-50">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full overflow-hidden neu-extruded bg-surface-container-high flex items-center justify-center">
<!-- Avatar Placeholder -->
<img alt="User Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9-OWb5IBy1eJ2ywfbY_V5C6Z3s7r2LXaYxEpNA30JZtNBLCpam0Mtd7s7SAeZsOvMsLz-KGCHOmPulhEt0qmsffF0eIE94BIJM0fnUJJvaip6ty0Ci7W90zIipN3SObxkcgpQ9jZLD3bZhaykNIp5niMgu1goVVMGp-kfZagICA6p3o1HD6zrSgYRG0H6mi7e2ZCy7CxnmxBqRctNHpUssmFKApbMo6f2CyaAW-7H9tUz1XpjJgdUHYKr2BMMHbIUBemzLU55aeFb"/>
</div>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile font-headline-lg text-on-surface font-black tracking-tighter">MARKIR</h1>
</div>
<button class="w-10 h-10 rounded-full neu-extruded bg-surface-container flex items-center justify-center text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined">notifications</span>
</button>
</header>
<main class="px-margin-mobile pt-md flex-1 flex flex-col gap-md pb-16">
<!-- Navy Blue Dominance Header Area (Dashboard Summary) -->
<section class="w-full bg-primary-container rounded-xl p-sm neu-inset flex flex-col gap-2 relative overflow-hidden">
<!-- Background Glow Effect -->
<div class="absolute -top-10 -right-10 w-32 h-32 bg-primary rounded-full blur-[50px] opacity-20 pointer-events-none"></div>
<div class="flex justify-between items-start z-10">
<div>
<p class="font-body-md text-on-primary-container/80 uppercase tracking-widest text-xs font-semibold">Active Shift</p>
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-primary-container font-bold mt-1">Zone A - Gate 1</h2>
</div>
<div class="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center neu-inset">
<span class="material-symbols-outlined text-primary text-sm">local_parking</span>
</div>
</div>
<div class="flex gap-4 mt-2 z-10">
<div class="flex-1 bg-black/30 rounded-lg p-2 neu-inset">
<p class="text-xs text-on-primary-container/70">Vehicles</p>
<p class="font-title-md text-title-md text-white font-semibold">142</p>
</div>
<div class="flex-1 bg-black/30 rounded-lg p-2 neu-inset">
<p class="text-xs text-on-primary-container/70">Revenue</p>
<p class="font-title-md text-title-md text-white font-semibold text-sm mt-1">Rp 425k</p>
</div>
</div>
</section>
<!-- Transaction List Area -->
<section class="flex flex-col gap-3">
<div class="flex justify-between items-center mb-1">
<h3 class="font-title-md text-title-md text-on-surface font-semibold">Recent Logs</h3>
<span class="text-xs text-primary font-semibold uppercase tracking-wider">See All</span>
</div>
<!-- Transaction Card 1 (LUNAS) -->
<div class="bg-surface-container w-full rounded-xl p-3 flex justify-between items-center neu-extruded active:scale-95 transition-transform cursor-pointer">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-lg bg-surface-container-high neu-inset flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant">directions_car</span>
</div>
<div>
<p class="font-title-md text-title-md text-on-surface font-bold tracking-wide">B 1234 XYZ</p>
<p class="font-body-md text-body-md text-outline text-xs mt-0.5">14:22 • 2 hrs</p>
</div>
</div>
<!-- Status Badge LUNAS (Blue) -->
<div class="px-3 py-1 rounded-full bg-[#001d32] border border-primary/30 flex items-center justify-center neu-extruded">
<span class="font-label-caps text-label-caps text-primary tracking-widest">LUNAS</span>
</div>
</div>
<!-- Transaction Card 2 (TERTUNGGAK) -->
<div class="bg-surface-container w-full rounded-xl p-3 flex justify-between items-center neu-extruded active:scale-95 transition-transform cursor-pointer relative overflow-hidden">
<!-- Subtle danger glow for unpaid -->
<div class="absolute inset-0 bg-secondary/5 pointer-events-none"></div>
<div class="flex items-center gap-3 z-10">
<div class="w-12 h-12 rounded-lg bg-surface-container-high neu-inset flex items-center justify-center border border-secondary/20">
<span class="material-symbols-outlined text-secondary">two_wheeler</span>
</div>
<div>
<p class="font-title-md text-title-md text-on-surface font-bold tracking-wide">D 5678 ABC</p>
<p class="font-body-md text-body-md text-outline text-xs mt-0.5">12:05 • 4 hrs</p>
</div>
</div>
<!-- Status Badge TERTUNGGAK (Orange) -->
<div class="px-3 py-1 rounded-full bg-[#4b2700] border border-secondary/30 flex items-center justify-center neu-extruded z-10">
<span class="font-label-caps text-label-caps text-secondary tracking-widest">TERTUNGGAK</span>
</div>
</div>
<!-- Transaction Card 3 (LUNAS) -->
<div class="bg-surface-container w-full rounded-xl p-3 flex justify-between items-center neu-extruded active:scale-95 transition-transform cursor-pointer">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-lg bg-surface-container-high neu-inset flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant">directions_car</span>
</div>
<div>
<p class="font-title-md text-title-md text-on-surface font-bold tracking-wide">L 9999 ZZ</p>
<p class="font-body-md text-body-md text-outline text-xs mt-0.5">11:45 • 1 hr</p>
</div>
</div>
<div class="px-3 py-1 rounded-full bg-[#001d32] border border-primary/30 flex items-center justify-center neu-extruded">
<span class="font-label-caps text-label-caps text-primary tracking-widest">LUNAS</span>
</div>
</div>
<!-- Transaction Card 4 (LUNAS) -->
<div class="bg-surface-container w-full rounded-xl p-3 flex justify-between items-center neu-extruded active:scale-95 transition-transform cursor-pointer opacity-70">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-lg bg-surface-container-high neu-inset flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant">local_shipping</span>
</div>
<div>
<p class="font-title-md text-title-md text-on-surface font-bold tracking-wide">B 8080 K</p>
<p class="font-body-md text-body-md text-outline text-xs mt-0.5">09:10 • 5 hrs</p>
</div>
</div>
<div class="px-3 py-1 rounded-full bg-[#001d32] border border-primary/30 flex items-center justify-center neu-extruded">
<span class="font-label-caps text-label-caps text-primary tracking-widest">LUNAS</span>
</div>
</div>
</section>
</main>
<!-- Prominent Action Button (Floating above Bottom Nav) -->
<div class="fixed bottom-[96px] left-0 w-full px-margin-mobile z-40">
<button class="w-full bg-secondary-container text-on-secondary-container font-headline-lg-mobile text-headline-lg-mobile text-lg font-bold py-4 rounded-xl shadow-[0_8px_20px_rgba(244,125,0,0.4),_inset_0_2px_0_rgba(255,255,255,0.3)] border-t border-white/20 active:shadow-[inset_4px_4px_15px_rgba(0,0,0,0.5)] active:translate-y-1 transition-all flex items-center justify-center gap-3">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">contactless</span>
            TAP KENDARAAN (NFC)
        </button>
</div>
<!-- BottomNavBar Shared Component -->
<!-- Active Nav Logic: "Scan" represents the primary interaction context of the screen (tapping/scanning vehicles) -->
<nav class="fixed bottom-0 w-full z-50 flex justify-around items-end pb-4 pt-2 px-2 h-20 bg-surface-container dark:bg-surface-container border-t border-white/5 bg-surface-container shadow-[0_-4px_12px_#000000] rounded-t-xl">
<!-- Inactive: Find -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline font-label-caps text-label-caps hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-16 gap-1">
<span class="material-symbols-outlined">search</span>
<span>Find</span>
</button>
<!-- Inactive: Wallet -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline font-label-caps text-label-caps hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-16 gap-1">
<span class="material-symbols-outlined">account_balance_wallet</span>
<span>Wallet</span>
</button>
<!-- ACTIVE: Scan -->
<button class="flex flex-col items-center justify-center text-secondary-container dark:text-secondary-container drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] font-label-caps text-label-caps active:inner-shadow transition-all w-16 gap-1 transform -translate-y-1">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
<span>Scan</span>
</button>
<!-- Inactive: History -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline font-label-caps text-label-caps hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-16 gap-1">
<span class="material-symbols-outlined">history</span>
<span>History</span>
</button>
<!-- Inactive: Settings -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline font-label-caps text-label-caps hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-16 gap-1">
<span class="material-symbols-outlined">settings</span>
<span>Settings</span>
</button>
</nav>
</body></html>

<!-- Welcome to MARKIR -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Dark Mode Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style type="text/tailwindcss">
        @layer utilities {
            .material-symbols-outlined {
                font-family: 'Material Symbols Outlined';
                font-weight: normal;
                font-style: normal;
                font-size: 24px;
                line-height: 1;
                letter-spacing: normal;
                text-transform: none;
                display: inline-block;
                white-space: nowrap;
                word-wrap: normal;
                direction: ltr;
                -webkit-font-feature-settings: 'liga';
                -webkit-font-smoothing: antialiased;
            }
            
            /* Custom Neumorphic Utilities based on Style Guide */
            .neu-extruded {
                box-shadow: 6px 6px 14px #000000, -3px -3px 10px rgba(255, 255, 255, 0.05);
            }
            .neu-extruded-sm {
                box-shadow: 4px 4px 10px #000000, -2px -2px 8px rgba(255, 255, 255, 0.05);
            }
            .neu-inset {
                box-shadow: inset 4px 4px 10px #000000, inset -2px -2px 8px rgba(255, 255, 255, 0.05);
            }
            .neu-gloss {
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 6px 6px 14px #000000, -3px -3px 10px rgba(255, 255, 255, 0.05);
            }
            .neu-gloss-primary {
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 8px 8px 16px #000000, -4px -4px 12px rgba(0, 119, 182, 0.2);
            }
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary-container": "#f47d00",
                        "on-tertiary": "#4b2700",
                        "on-primary": "#003352",
                        "on-error-container": "#ffdad6",
                        "background": "#101418",
                        "on-secondary": "#502500",
                        "surface-container": "#1c2024",
                        "tertiary-fixed": "#ffdcc0",
                        "inverse-primary": "#006399",
                        "surface": "#101418",
                        "outline": "#8a919b",
                        "surface-container-high": "#272a2f",
                        "on-primary-container": "#f3f7ff",
                        "on-background": "#e0e2e8",
                        "secondary-fixed": "#ffdcc6",
                        "on-surface-variant": "#bfc7d1",
                        "on-primary-fixed": "#001d32",
                        "tertiary": "#ffb877",
                        "on-tertiary-container": "#fff6f1",
                        "outline-variant": "#404850",
                        "surface-tint": "#94ccff",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-low": "#181c20",
                        "primary-fixed": "#cde5ff",
                        "surface-container-highest": "#31353a",
                        "primary": "#94ccff",
                        "primary-container": "#0077b6",
                        "error-container": "#93000a",
                        "on-surface": "#e0e2e8",
                        "tertiary-container": "#a95f00",
                        "primary-fixed-dim": "#94ccff",
                        "on-secondary-fixed": "#301400",
                        "surface-variant": "#31353a",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary-fixed-variant": "#004b74",
                        "error": "#ffb4ab",
                        "on-secondary-container": "#572900",
                        "secondary-fixed-dim": "#ffb784",
                        "secondary": "#ffb784",
                        "inverse-surface": "#e0e2e8",
                        "surface-dim": "#101418",
                        "surface-bright": "#36393e",
                        "inverse-on-surface": "#2d3135"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "margin-desktop": "48px",
                        "md": "24px",
                        "sm": "12px",
                        "base": "8px",
                        "gutter": "16px",
                        "lg": "40px",
                        "xl": "64px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "title-md": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "body-md": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-[#000000] text-on-surface min-h-screen font-body-md antialiased selection:bg-secondary-container selection:text-white pb-24">
<!-- TopAppBar -->
<header class="w-full top-0 sticky shadow-[inset_1px_1px_0px_rgba(255,255,255,0.1)] bg-surface-container shadow-[4px_4px_10px_#000000,_-2px_-2px_8px_rgba(255,255,255,0.05)] flex justify-between items-center px-margin-mobile py-sm w-full z-50">
<div class="w-10 h-10 rounded-full overflow-hidden neu-inset border border-white/5">
<img alt="User Profile" class="w-full h-full object-cover" data-alt="A close-up portrait of a young man with a neutral expression, suitable for a user profile avatar. The lighting is soft and cinematic, slightly dramatic to fit a dark mode interface. The background is completely dark, ensuring the face stands out prominently within a circular frame." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYY1myuT3rzOTaKFErj2Mz-giy4vxwxkpAEkGnKbfmCEjVO_vFR_GoobzQZcNbyc8F-68lsIHJtO2tg-LkxSCaSrNmbn-KtkaRsO3lEILah5BKVLzilYqLWLUEBlIIA3MpkZoTBgmfDFPhrtA9VgX1CHoPYKy8igvw9PyN-p2ihCBraLcf6p0MxYBZW-6ViI3EAUPZP-N2XHaP02wxdk20lK2PlU0q1EnGmxNoJ4FF11EUdLsRMMLZ_76hnaZYUo2QM4D_HkDniAVx"/>
</div>
<h1 class="font-headline-lg text-on-surface font-black tracking-tighter">MARKIR</h1>
<button class="w-10 h-10 rounded-full flex items-center justify-center neu-extruded-sm bg-surface-container active:scale-95 transition-transform hover:opacity-80">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</header>
<main class="px-margin-mobile pt-md flex flex-col gap-md max-w-md mx-auto">
<!-- Greeting -->
<section>
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-white">Good morning, Alex</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-1">Ready to find a spot?</p>
</section>
<!-- E-Wallet Card (Neumorphic Depth) -->
<section class="bg-primary-container rounded-xl p-margin-mobile neu-gloss-primary relative overflow-hidden group">
<!-- Decorative abstract shape for depth -->
<div class="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
<div class="relative z-10 flex flex-col gap-sm">
<div class="flex justify-between items-center">
<span class="font-body-md text-body-md text-on-primary-container/80 flex items-center gap-2">
<span class="material-symbols-outlined text-[18px]">account_balance_wallet</span>
                        MarkirPay Balance
                    </span>
<span class="material-symbols-outlined text-on-primary-container/50">more_horiz</span>
</div>
<div class="bg-[#000000]/40 rounded-lg p-sm neu-inset flex items-baseline gap-2 mt-2">
<span class="font-title-md text-title-md text-primary-fixed">Rp</span>
<span class="font-display-lg text-display-lg text-white tracking-tight">150.000</span>
</div>
<div class="flex gap-sm mt-2">
<button class="flex-1 bg-surface-container/20 hover:bg-surface-container/30 text-white font-label-caps text-label-caps py-3 rounded-lg backdrop-blur-sm border border-white/10 active:scale-95 transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[16px]">add</span> Top Up
                    </button>
<button class="flex-1 bg-surface-container/20 hover:bg-surface-container/30 text-white font-label-caps text-label-caps py-3 rounded-lg backdrop-blur-sm border border-white/10 active:scale-95 transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[16px]">send</span> Transfer
                    </button>
</div>
</div>
</section>
<!-- Features Grid -->
<section class="mt-sm">
<div class="grid grid-cols-4 gap-sm">
<!-- Button 1 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors" style="font-variation-settings: 'FILL' 1;">local_parking</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Find Spot</span>
</button>
<!-- Button 2 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">directions_car</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">My Vehicles</span>
</button>
<!-- Button 3 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">confirmation_number</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Active Pass</span>
</button>
<!-- Button 4 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">receipt_long</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Receipts</span>
</button>
<!-- Button 5 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">local_offer</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Promos</span>
</button>
<!-- Button 6 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">support_agent</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Support</span>
</button>
<!-- Button 7 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">map</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Zones</span>
</button>
<!-- Button 8 -->
<button class="bg-surface-container aspect-square rounded-xl neu-gloss flex flex-col items-center justify-center gap-2 active:neu-inset active:translate-y-[1px] transition-all group hover:opacity-80">
<span class="material-symbols-outlined text-primary group-active:text-primary-fixed-dim transition-colors">grid_view</span>
<span class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">More</span>
</button>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 w-full rounded-t-xl border-t border-white/5 bg-surface-container shadow-[0_-4px_12px_#000000] z-50 flex justify-around items-end pb-4 pt-2 px-2 h-20 max-w-md mx-auto left-0 right-0">
<!-- Tab 1: Find (Active) -->
<button class="flex flex-col items-center justify-center text-secondary-container dark:text-secondary-container drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] w-[20%] hover:text-primary-fixed-dim transition-colors active:scale-95">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 1;">search</span>
<span class="font-label-caps text-label-caps text-[10px]">Find</span>
</button>
<!-- Tab 2: Wallet -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline w-[20%] hover:text-primary-fixed-dim transition-colors active:scale-95">
<span class="material-symbols-outlined mb-1">account_balance_wallet</span>
<span class="font-label-caps text-label-caps text-[10px]">Wallet</span>
</button>
<!-- Tab 3: Scan (Floating Action Button style within Nav) -->
<div class="relative w-[20%] flex justify-center h-full">
<button class="absolute bottom-4 w-16 h-16 rounded-full bg-secondary-container text-white flex flex-col items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),_0_8px_20px_rgba(244,125,0,0.6)] active:scale-95 transition-all hover:brightness-110 border-4 border-surface-container z-50">
<span class="material-symbols-outlined text-[32px]" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</button>
<!-- Label pushed down below the floating button space -->
<span class="font-label-caps text-label-caps text-outline dark:text-outline text-[10px] absolute bottom-0">Scan</span>
</div>
<!-- Tab 4: History -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline w-[20%] hover:text-primary-fixed-dim transition-colors active:scale-95">
<span class="material-symbols-outlined mb-1">history</span>
<span class="font-label-caps text-label-caps text-[10px]">History</span>
</button>
<!-- Tab 5: Settings -->
<button class="flex flex-col items-center justify-center text-outline dark:text-outline w-[20%] hover:text-primary-fixed-dim transition-colors active:scale-95">
<span class="material-symbols-outlined mb-1">settings</span>
<span class="font-label-caps text-label-caps text-[10px]">Settings</span>
</button>
</nav>
</body></html>

<!-- Admin Home (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Welcome</title>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary-container": "#f47d00",
                        "on-tertiary": "#4b2700",
                        "on-primary": "#003352",
                        "on-error-container": "#ffdad6",
                        "background": "#101418",
                        "on-secondary": "#502500",
                        "surface-container": "#1c2024",
                        "tertiary-fixed": "#ffdcc0",
                        "inverse-primary": "#006399",
                        "surface": "#101418",
                        "outline": "#8a919b",
                        "surface-container-high": "#272a2f",
                        "on-primary-container": "#f3f7ff",
                        "on-background": "#e0e2e8",
                        "secondary-fixed": "#ffdcc6",
                        "on-surface-variant": "#bfc7d1",
                        "on-primary-fixed": "#001d32",
                        "tertiary": "#ffb877",
                        "on-tertiary-container": "#fff6f1",
                        "outline-variant": "#404850",
                        "surface-tint": "#94ccff",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-low": "#181c20",
                        "primary-fixed": "#cde5ff",
                        "surface-container-highest": "#31353a",
                        "primary": "#94ccff",
                        "primary-container": "#0077b6",
                        "error-container": "#93000a",
                        "on-surface": "#e0e2e8",
                        "tertiary-container": "#a95f00",
                        "primary-fixed-dim": "#94ccff",
                        "on-secondary-fixed": "#301400",
                        "surface-variant": "#31353a",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary-fixed-variant": "#004b74",
                        "error": "#ffb4ab",
                        "on-secondary-container": "#572900",
                        "secondary-fixed-dim": "#ffb784",
                        "secondary": "#ffb784",
                        "inverse-surface": "#e0e2e8",
                        "surface-dim": "#101418",
                        "surface-bright": "#36393e",
                        "inverse-on-surface": "#2d3135"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "margin-desktop": "48px",
                        "md": "24px",
                        "sm": "12px",
                        "base": "8px",
                        "gutter": "16px",
                        "lg": "40px",
                        "xl": "64px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "title-md": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "body-md": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #000000; /* Forcing pure black as requested for this specific screen */
            color: #e0e2e8;
        }
        
        .clay-btn {
            background: #F77F00;
            box-shadow: 
                inset 0px 4px 8px rgba(255, 255, 255, 0.4), 
                inset 0px -4px 8px rgba(0, 0, 0, 0.3),
                0px 8px 16px rgba(247, 127, 0, 0.4),
                0px 4px 8px rgba(0,0,0,0.5);
            border-top: 1px solid rgba(255,255,255,0.5);
            transition: all 0.15s ease;
        }
        
        .clay-btn:active {
            transform: translateY(4px);
            box-shadow: 
                inset 0px 6px 12px rgba(0, 0, 0, 0.4),
                inset 0px -2px 4px rgba(255, 255, 255, 0.2),
                0px 2px 4px rgba(247, 127, 0, 0.2);
        }

        .nfc-glow {
            position: relative;
        }

        .nfc-glow::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 120%;
            height: 120%;
            background: radial-gradient(circle, rgba(247,127,0,0.3) 0%, rgba(247,127,0,0) 70%);
            border-radius: 50%;
            z-index: -1;
            animation: pulseGlow 3s infinite alternate;
        }

        @keyframes pulseGlow {
            0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.5; }
            100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
        }

        .neumorphic-card {
            background: #101418;
            box-shadow: 
                8px 8px 16px rgba(0,0,0,0.8), 
                -4px -4px 12px rgba(255,255,255,0.03);
            border-top: 1px solid rgba(255,255,255,0.05);
            border-left: 1px solid rgba(255,255,255,0.02);
        }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-between p-margin-mobile md:p-margin-desktop overflow-hidden">
<!-- Top Spacer for alignment -->
<div class="w-full flex justify-center pt-xl">
<h1 class="font-display-lg text-display-lg text-on-surface tracking-tighter">MARKIR</h1>
</div>
<!-- Main Visual -->
<div class="flex-1 w-full flex flex-col items-center justify-center relative my-lg">
<div class="nfc-glow relative z-10 w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
<img alt="The Guard Cone Mascot" class="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]" src="https://lh3.googleusercontent.com/aida/ADBb0uhvKIGFywTnIqQtn3Flt9KDgpDm863h0qv9ibSzntuaY11JQbrzIoGpVFUnzTv07SH2PB9AT8c21rOm7aY7gZ1KhkLMZWYKRISGdtSqdJXHu2xDIkwzzmdBxn7fKhi-ipkRGMUUy6r2uU4crj8Z-ZnRlIPNxrpLAYNSH3wvwoJ202yZs0zgPjGzAhlF7w3EIWmitxAxb2mEavQfK2h-lsufHhABHY1sRoxs_Vjobz-OkRGfNkmdoWrhMHH7"/>
</div>
<div class="neumorphic-card mt-md p-md rounded-xl text-center max-w-sm w-full z-20">
<h2 class="font-title-md text-title-md text-on-surface mb-sm">Secure Your Gear</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Tap to connect and register your items with industrial-grade NFC tracking.</p>
</div>
</div>
<!-- Bottom CTA -->
<div class="w-full pb-xl flex justify-center">
<button class="clay-btn w-full max-w-md rounded-full py-md font-headline-lg-mobile text-headline-lg-mobile text-[#ffffff] font-bold flex items-center justify-center gap-sm">
<span>Get Started</span>
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">arrow_forward</span>
</button>
</div>
</body></html>

<!-- User Dashboard (Dark) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - User Dashboard</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-error-container": "#93000a",
                        "on-primary": "#ffffff",
                        "on-tertiary": "#ffffff",
                        "on-error": "#ffffff",
                        "inverse-primary": "#94ccff",
                        "inverse-surface": "#2d3135",
                        "on-primary-fixed": "#001d32",
                        "outline-variant": "#bfc7d1",
                        "on-surface-variant": "#404850",
                        "tertiary": "#864a00",
                        "error-container": "#ffdad6",
                        "outline": "#707881",
                        "surface-container-lowest": "#ffffff",
                        "tertiary-fixed": "#ffdcc0",
                        "on-secondary": "#ffffff",
                        "primary-fixed": "#cde5ff",
                        "inverse-on-surface": "#eef1f6",
                        "secondary-fixed-dim": "#ffb784",
                        "secondary-container": "#ff850d",
                        "surface-container-highest": "#e0e2e8",
                        "surface-variant": "#e0e2e8",
                        "on-surface": "#181c20",
                        "on-secondary-container": "#602e00",
                        "surface": "#f7f9ff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-secondary-fixed": "#301400",
                        "surface-container-low": "#f1f4f9",
                        "primary-fixed-dim": "#94ccff",
                        "secondary": "#954a00",
                        "on-tertiary-container": "#fff6f1",
                        "surface-bright": "#f7f9ff",
                        "background": "#f7f9ff",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary-container": "#f3f7ff",
                        "error": "#ba1a1a",
                        "surface-tint": "#006399",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "primary-container": "#0077b6",
                        "surface-container-high": "#e6e8ee",
                        "on-background": "#181c20",
                        "surface-container": "#ebeef4",
                        "on-secondary-fixed-variant": "#713700",
                        "primary": "#005d90",
                        "secondary-fixed": "#ffdcc6",
                        "surface-dim": "#d7dae0"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "stack-md": "16px",
                        "stack-sm": "8px",
                        "unit": "8px",
                        "container-padding": "24px",
                        "stack-lg": "32px"
                    },
                    "fontFamily": {
                        "title-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "body-md": ["Inter"],
                        "display-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Inter"],
                        "label-md": ["Inter"]
                    },
                    "fontSize": {
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Custom Neumorphic and Claymorphic Utilities */
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        .claymorphic-btn {
            box-shadow: inset -2px -2px 5px rgba(255,255,255,0.7), inset 2px 2px 5px rgba(0,0,0,0.1), 4px 4px 10px #D1D9E6, -4px -4px 10px #FFFFFF;
            transition: all 0.1s ease-in-out;
            border-bottom: 4px solid rgba(0,0,0,0.05);
        }
        .claymorphic-btn:active {
            transform: translateY(2px);
            border-bottom: 0px solid rgba(0,0,0,0.05);
            box-shadow: inset -2px -2px 5px rgba(255,255,255,0.7), inset 2px 2px 5px rgba(0,0,0,0.1), 2px 2px 5px #D1D9E6, -2px -2px 5px #FFFFFF;
        }
        .recessed-input {
            box-shadow: inset 4px 4px 8px #D1D9E6, inset -4px -4px 8px #FFFFFF;
        }
        .glossy-wallet {
            background: linear-gradient(135deg, #0077B6 0%, #005d90 100%);
            box-shadow: inset -2px -2px 5px rgba(255,255,255,0.3), inset 2px 2px 5px rgba(0,0,0,0.2), 0 10px 20px rgba(0,93,144,0.3);
            border: 1px solid rgba(255,255,255,0.1);
        }
        .fab-cone {
            background: linear-gradient(135deg, #ff850d 0%, #954a00 100%);
            box-shadow: inset -2px -2px 5px rgba(255,255,255,0.4), inset 2px 2px 5px rgba(0,0,0,0.2), 0 15px 25px rgba(149,74,0,0.4);
            border: 2px solid rgba(255,255,255,0.2);
            transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .fab-cone:active {
            transform: scale(0.95) translateY(4px);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen pb-24 selection:bg-primary-container selection:text-on-primary-container">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-inverse-surface shadow-[8px_8px_20px_#D1D9E6,-8px_-8px_20px_#FFFFFF] dark:shadow-none docked full-width top-0 z-40 sticky">
<div class="flex justify-between items-center w-full px-container-padding py-stack-md h-20">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full neumorphic-card overflow-hidden border-2 border-surface">
<img alt="User Avatar" class="w-full h-full object-cover" data-alt="A close-up portrait of a professional individual looking confidently at the camera. The lighting is soft and flattering, highlighting modern features. The style is hyper-realistic photography with a clean, light-mode background that complements a high-tech UI aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrIgJiHtDBK-vxs7R7F5Vy_BrC-qaPAfEFq1e5wAKC4gm7c3bnSyib881IEH7-cmNmeP8OQhW7aqrvCVQeeSO-ClcokUixGcgjS8JHPcQy4pIyfR8XSQFovUCY2MZTlii14M0K3dBJGLtk5h4GJZRP3NPeOrMgEGaDE0sgONl_HPe594fBmw7NCIpgHY3kw_mvHpCSqNmsYtZA7cxUwQXoiRinZMmKpHfJEgPwoaf-iPEbK8kVbtWmtQksssqUYA49fGXTq8yRKT6P"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">MARKIR</h1>
</div>
<button aria-label="Notifications" class="w-10 h-10 rounded-full claymorphic-btn flex items-center justify-center text-primary bg-surface hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</div>
</header>
<!-- Main Canvas -->
<main class="max-w-[1200px] mx-auto px-container-padding py-stack-lg flex flex-col gap-8">
<!-- Welcome Section -->
<div>
<h2 class="font-headline-md text-headline-md text-on-surface mb-2">Good morning, Alex</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Ready to find a spot?</p>
</div>
<!-- Wallet Card (Tactile 3D) -->
<section class="glossy-wallet rounded-2xl p-6 text-on-primary relative overflow-hidden">
<!-- Decorative Gloss -->
<div class="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
<div class="relative z-10 flex flex-col gap-4">
<div class="flex justify-between items-center">
<div class="flex items-center gap-2 opacity-90">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">account_balance_wallet</span>
<span class="font-label-md text-label-md uppercase tracking-wider">E-Wallet Balance</span>
</div>
<span class="material-symbols-outlined text-[24px] opacity-70">contactless</span>
</div>
<div>
<span class="font-title-lg text-title-lg opacity-80 mr-1">Rp</span>
<span class="font-display-lg-mobile text-display-lg-mobile text-on-primary">150.000</span>
</div>
<div class="flex gap-4 mt-2">
<button class="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-lg py-2 flex items-center justify-center gap-2 font-label-md text-label-md transition-colors border border-white/10">
<span class="material-symbols-outlined text-[16px]">add</span> Top Up
                    </button>
<button class="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg py-2 flex items-center justify-center gap-2 font-label-md text-label-md transition-colors border border-white/10">
<span class="material-symbols-outlined text-[16px]">history</span> Activity
                    </button>
</div>
</div>
</section>
<!-- Feature Grid (Bento/Claymorphic) -->
<section>
<h3 class="font-title-lg text-title-lg text-on-surface mb-4">Quick Actions</h3>
<div class="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
<!-- Action 1: Find Parking -->
<button class="flex flex-col items-center gap-3 group">
<div class="w-16 h-16 rounded-2xl claymorphic-btn bg-surface flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Find Parking</span>
</button>
<!-- Action 2: Wallet -->
<button class="flex flex-col items-center gap-3 group">
<div class="w-16 h-16 rounded-2xl claymorphic-btn bg-surface flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 0;">account_balance_wallet</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Wallet</span>
</button>
<!-- Action 3: History -->
<button class="flex flex-col items-center gap-3 group">
<div class="w-16 h-16 rounded-2xl claymorphic-btn bg-surface flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 0;">history</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">History</span>
</button>
<!-- Action 4: Settings -->
<button class="flex flex-col items-center gap-3 group">
<div class="w-16 h-16 rounded-2xl claymorphic-btn bg-surface flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 0;">settings</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Settings</span>
</button>
</div>
</section>
<!-- Recent Activity (Neumorphic) -->
<section class="mt-4">
<div class="flex justify-between items-center mb-4">
<h3 class="font-title-lg text-title-lg text-on-surface">Recent Activity</h3>
<button class="font-label-md text-label-md text-primary hover:underline">View All</button>
</div>
<div class="flex flex-col gap-4">
<!-- Activity Item 1 -->
<div class="neumorphic-card rounded-xl p-4 flex items-center justify-between bg-surface">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full recessed-input bg-surface flex items-center justify-center text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<div>
<p class="font-body-md text-body-md font-semibold text-on-surface">Grand Indonesia Mall</p>
<p class="font-label-md text-label-md text-on-surface-variant">Today, 14:30 - B2 Area</p>
</div>
</div>
<div class="flex flex-col items-end">
<p class="font-body-md text-body-md font-semibold text-error">-Rp 15.000</p>
<!-- Status Chip -->
<span class="bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full font-label-md text-[10px] mt-1 shadow-sm">LUNAS</span>
</div>
</div>
</div>
</section>
</main>
<!-- Contextual FAB (Scan to Park) -->
<div class="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none w-full max-w-[1200px] flex justify-center md:hidden">
<button aria-label="Scan to Park" class="fab-cone w-20 h-20 rounded-full flex items-center justify-center text-on-secondary pointer-events-auto group relative">
<!-- Inner Ring Glow -->
<div class="absolute inset-2 rounded-full border border-white/30 mix-blend-overlay pointer-events-none"></div>
<span class="material-symbols-outlined text-[36px] drop-shadow-md group-hover:scale-110 transition-transform" style="font-variation-settings: 'FILL' 1;">nfc</span>
</button>
</div>
<!-- BottomNavBar -->
<nav class="bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline shadow-[0_-10px_20px_rgba(209,217,230,0.5)] docked full-width bottom-0 rounded-t-xl fixed left-0 w-full z-40 flex justify-around items-end pb-6 pt-3 px-gutter md:hidden">
<button aria-label="Find" class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-3 py-1 shadow-[0_4px_0_0_#713700] -translate-y-1 transition-all">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 1;">local_parking</span>
<span class="font-label-md text-label-md">Find</span>
</button>
<button aria-label="Wallet" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all px-3 py-1">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">account_balance_wallet</span>
<span class="font-label-md text-label-md">Wallet</span>
</button>
<button aria-label="Scan Placeholder" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all px-3 py-1 invisible pointer-events-none">
<!-- Hidden placeholder to make room for FAB -->
<span class="material-symbols-outlined mb-1">nfc</span>
<span class="font-label-md text-label-md">Scan</span>
</button>
<button aria-label="History" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all px-3 py-1">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">history</span>
<span class="font-label-md text-label-md">History</span>
</button>
<button aria-label="Settings" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all px-3 py-1">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</button>
</nav>
<script>
        // Simple micro-interaction for claymorphic buttons
        document.querySelectorAll('.claymorphic-btn').forEach(btn => {
            btn.addEventListener('mousedown', () => {
                btn.style.transform = 'translateY(2px)';
            });
            btn.addEventListener('mouseup', () => {
                btn.style.transform = 'translateY(0)';
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translateY(0)';
            });
        });
    </script>
</body></html>

<!-- Design System -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Admin Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "tertiary-fixed-dim": "#ffb877",
                      "on-error-container": "#93000a",
                      "on-primary": "#ffffff",
                      "on-tertiary": "#ffffff",
                      "on-error": "#ffffff",
                      "inverse-primary": "#94ccff",
                      "inverse-surface": "#2d3135",
                      "on-primary-fixed": "#001d32",
                      "outline-variant": "#bfc7d1",
                      "on-surface-variant": "#404850",
                      "tertiary": "#864a00",
                      "error-container": "#ffdad6",
                      "outline": "#707881",
                      "surface-container-lowest": "#ffffff",
                      "tertiary-fixed": "#ffdcc0",
                      "on-secondary": "#ffffff",
                      "primary-fixed": "#cde5ff",
                      "inverse-on-surface": "#eef1f6",
                      "secondary-fixed-dim": "#ffb784",
                      "secondary-container": "#ff850d",
                      "surface-container-highest": "#e0e2e8",
                      "surface-variant": "#e0e2e8",
                      "on-surface": "#181c20",
                      "on-secondary-container": "#602e00",
                      "surface": "#f7f9ff",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "on-secondary-fixed": "#301400",
                      "surface-container-low": "#f1f4f9",
                      "primary-fixed-dim": "#94ccff",
                      "secondary": "#954a00",
                      "on-tertiary-container": "#fff6f1",
                      "surface-bright": "#f7f9ff",
                      "background": "#f7f9ff",
                      "on-tertiary-fixed": "#2e1600",
                      "on-primary-container": "#f3f7ff",
                      "error": "#ba1a1a",
                      "surface-tint": "#006399",
                      "tertiary-container": "#a95f00",
                      "on-primary-fixed-variant": "#004b74",
                      "primary-container": "#0077b6",
                      "surface-container-high": "#e6e8ee",
                      "on-background": "#181c20",
                      "surface-container": "#ebeef4",
                      "on-secondary-fixed-variant": "#713700",
                      "primary": "#005d90",
                      "secondary-fixed": "#ffdcc6",
                      "surface-dim": "#d7dae0"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "gutter": "16px",
                      "stack-md": "16px",
                      "stack-sm": "8px",
                      "unit": "8px",
                      "container-padding": "24px",
                      "stack-lg": "32px"
              },
              "fontFamily": {
                      "title-lg": [
                              "Lexend"
                      ],
                      "headline-md": [
                              "Lexend"
                      ],
                      "body-md": [
                              "Inter"
                      ],
                      "display-lg-mobile": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "label-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "title-lg": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "36px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "40px",
                              {
                                      "lineHeight": "48px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-md": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ]
              }
            }
          }
        }
    </script>
<style>
        body {
            background-color: theme('colors.background');
            color: theme('colors.on-background');
        }
        .neumorphic-card {
            box-shadow: 8px 8px 20px #D1D9E6, -8px -8px 20px #FFFFFF;
        }
        .clay-button {
            box-shadow: inset 0 -4px 0 0 rgba(0,0,0,0.2), 0 4px 6px rgba(0,0,0,0.1);
            transition: all 0.1s ease;
        }
        .clay-button:active {
            transform: translateY(2px);
            box-shadow: inset 0 -2px 0 0 rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.1);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="min-h-screen pb-32">
<!-- TopAppBar -->
<header class="sticky top-0 z-40 bg-surface dark:bg-inverse-surface shadow-[inset_-2px_-2px_5px_rgba(255,255,255,0.7),inset_2px_2px_5px_rgba(0,0,0,0.1)] flex justify-between items-center w-full px-container-padding py-stack-md h-20">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-container overflow-hidden border-2 border-surface neumorphic-card">
<img alt="Avatar" class="w-full h-full object-cover" data-alt="A close-up portrait of a professional parking attendant in uniform, looking friendly and attentive. The lighting is soft and natural, emphasizing a trustworthy and approachable demeanor. The background is slightly blurred, suggesting an outdoor urban environment. The color palette aligns with a modern, tactile precision aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUnhiQa2Azsp2osjZQBl4kAtj6OPjb0-G78h2X8mmAYyQoEhTYSaiWEkiLVU7QkjQPCgynPpZdQjqcySdf693KqyDmeqadC7tP33xdeuTtUtuvwz5a19hske-IR1_XTlh09t4W-NyAc0kSw1qwG79BeEKJkhOv_BqmrLfM48W9AS61tMiRKcqOyv7TX6tywmNZVS38rSAMsOfX1lYVuwgvgHmKNlSDg929VqUf4aRKdBn0S2pyfCpCKXEiBdkkYDE2CXEBJNWXiXOP"/>
</div>
<div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary dark:text-primary-fixed-dim tracking-tight">MARKIR</h1>
<p class="font-label-md text-label-md text-on-surface-variant">Petugas: Budi Santoso</p>
</div>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 duration-100 text-primary dark:text-primary-fixed-dim">
<span class="material-symbols-outlined">notifications</span>
</button>
</header>
<main class="px-gutter pt-stack-lg max-w-3xl mx-auto">
<div class="flex justify-between items-end mb-stack-md">
<h2 class="font-title-lg text-title-lg text-primary">Transaksi Terbaru</h2>
<button class="font-label-md text-label-md text-primary flex items-center gap-1">
                Filter <span class="material-symbols-outlined text-[16px]">filter_list</span>
</button>
</div>
<div class="flex flex-col gap-stack-md">
<!-- Transaction Card 1 (Paid) -->
<div class="bg-surface rounded-xl p-4 neumorphic-card flex flex-col gap-3">
<div class="flex justify-between items-start">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[28px]">directions_car</span>
</div>
<div>
<h3 class="font-headline-md text-title-lg text-on-surface">B 1234 XYZ</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Mobil • Masuk: 08:15</p>
</div>
</div>
<span class="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-md text-label-md uppercase">LUNAS</span>
</div>
<div class="border-t border-outline-variant/30 pt-3 flex justify-between items-center mt-1">
<p class="font-body-md text-body-md text-outline">Durasi: 2 Jam</p>
<p class="font-title-lg text-title-lg text-primary">Rp 10.000</p>
</div>
</div>
<!-- Transaction Card 2 (Pending) -->
<div class="bg-surface rounded-xl p-4 neumorphic-card flex flex-col gap-3">
<div class="flex justify-between items-start">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[28px]">two_wheeler</span>
</div>
<div>
<h3 class="font-headline-md text-title-lg text-on-surface">D 5678 ABC</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Motor • Masuk: 09:30</p>
</div>
</div>
<span class="bg-[#FFF3E0] text-[#E65100] px-3 py-1 rounded-full font-label-md text-label-md uppercase">TERTUNGGAK</span>
</div>
<div class="border-t border-outline-variant/30 pt-3 flex justify-between items-center mt-1">
<p class="font-body-md text-body-md text-outline">Durasi: 45 Menit</p>
<p class="font-title-lg text-title-lg text-primary">Rp 2.000</p>
</div>
</div>
<!-- Transaction Card 3 (Paid) -->
<div class="bg-surface rounded-xl p-4 neumorphic-card flex flex-col gap-3">
<div class="flex justify-between items-start">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[28px]">directions_car</span>
</div>
<div>
<h3 class="font-headline-md text-title-lg text-on-surface">A 9999 KKK</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Mobil • Masuk: 07:00</p>
</div>
</div>
<span class="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-md text-label-md uppercase">LUNAS</span>
</div>
<div class="border-t border-outline-variant/30 pt-3 flex justify-between items-center mt-1">
<p class="font-body-md text-body-md text-outline">Durasi: 3.5 Jam</p>
<p class="font-title-lg text-title-lg text-primary">Rp 15.000</p>
</div>
</div>
</div>
</main>
<!-- Floating Action CTA -->
<div class="fixed bottom-24 left-0 w-full px-gutter z-30 pointer-events-none flex justify-center">
<button class="pointer-events-auto w-full max-w-sm bg-secondary-container text-on-secondary-container font-title-lg text-title-lg py-4 rounded-xl flex items-center justify-center gap-2 clay-button">
<span class="material-symbols-outlined">nfc</span>
            TAP KENDARAAN (NFC)
        </button>
</div>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end pb-6 pt-3 px-gutter bg-surface dark:bg-inverse-surface rounded-t-xl shadow-[0_-10px_20px_rgba(209,217,230,0.5)] border-t border-outline-variant dark:border-outline md:hidden">
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16">
<span class="material-symbols-outlined mb-1">local_parking</span>
<span class="font-label-md text-label-md">Find</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16">
<span class="material-symbols-outlined mb-1">account_balance_wallet</span>
<span class="font-label-md text-label-md">Wallet</span>
</button>
<button class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-3 py-1 shadow-[0_4px_0_0_#713700] -translate-y-1 transition-all w-16">
<span class="material-symbols-outlined mb-1">nfc</span>
<span class="font-label-md text-label-md">Scan</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16">
<span class="material-symbols-outlined mb-1">history</span>
<span class="font-label-md text-label-md">History</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16">
<span class="material-symbols-outlined mb-1">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</button>
</nav>
</body></html>

<!-- Welcome to MARKIR (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Find Parking</title>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary-container": "#f47d00",
                        "on-tertiary": "#4b2700",
                        "on-primary": "#003352",
                        "on-error-container": "#ffdad6",
                        "background": "#101418",
                        "on-secondary": "#502500",
                        "surface-container": "#1c2024",
                        "tertiary-fixed": "#ffdcc0",
                        "inverse-primary": "#006399",
                        "surface": "#101418",
                        "outline": "#8a919b",
                        "surface-container-high": "#272a2f",
                        "on-primary-container": "#f3f7ff",
                        "on-background": "#e0e2e8",
                        "secondary-fixed": "#ffdcc6",
                        "on-surface-variant": "#bfc7d1",
                        "on-primary-fixed": "#001d32",
                        "tertiary": "#ffb877",
                        "on-tertiary-container": "#fff6f1",
                        "outline-variant": "#404850",
                        "surface-tint": "#94ccff",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-low": "#181c20",
                        "primary-fixed": "#cde5ff",
                        "surface-container-highest": "#31353a",
                        "primary": "#94ccff",
                        "primary-container": "#0077b6",
                        "error-container": "#93000a",
                        "on-surface": "#e0e2e8",
                        "tertiary-container": "#a95f00",
                        "primary-fixed-dim": "#94ccff",
                        "on-secondary-fixed": "#301400",
                        "surface-variant": "#31353a",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary-fixed-variant": "#004b74",
                        "error": "#ffb4ab",
                        "on-secondary-container": "#572900",
                        "secondary-fixed-dim": "#ffb784",
                        "secondary": "#ffb784",
                        "inverse-surface": "#e0e2e8",
                        "surface-dim": "#101418",
                        "surface-bright": "#36393e",
                        "inverse-on-surface": "#2d3135"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "margin-desktop": "48px",
                        "md": "24px",
                        "sm": "12px",
                        "base": "8px",
                        "gutter": "16px",
                        "lg": "40px",
                        "xl": "64px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "title-md": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "body-md": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            font-family: 'Lexend', sans-serif;
            background-color: theme('colors.background');
            color: theme('colors.on-background');
            margin: 0;
            padding: 0;
            -webkit-font-smoothing: antialiased;
        }

        /* Neumorphic Extruded - Soft */
        .neu-extruded {
            box-shadow: 4px 4px 10px #000000, -2px -2px 8px rgba(255, 255, 255, 0.05);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* Neumorphic Inset */
        .neu-inset {
            box-shadow: inset 4px 4px 8px #000000, inset -2px -2px 6px rgba(255, 255, 255, 0.05);
        }

        /* Primary Button Glossy Highlight */
        .btn-primary {
            background-color: theme('colors.primary-container');
            color: theme('colors.on-primary-container');
            border-top: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow: 4px 4px 10px #000000, -2px -2px 8px rgba(255, 255, 255, 0.05);
            transition: all 0.2s ease;
        }
        .btn-primary:active {
            box-shadow: inset 4px 4px 8px #000000, inset -2px -2px 6px rgba(255, 255, 255, 0.05);
            transform: translateY(2px);
            border-top: 1px solid transparent;
        }

        /* Secondary Button Outer Glow */
        .btn-secondary {
            background-color: theme('colors.secondary-container');
            color: theme('colors.on-tertiary-container');
            box-shadow: 0 0 15px rgba(244, 125, 0, 0.4), 4px 4px 10px #000000;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.2s ease;
        }
        .btn-secondary:active {
            box-shadow: inset 4px 4px 8px #000000;
            transform: translateY(2px);
            border-top: 1px solid transparent;
        }

        /* Custom Map Style Overlay */
        .map-overlay {
            background: 
                linear-gradient(rgba(16, 20, 24, 0.7), rgba(16, 20, 24, 0.9)),
                url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1474&auto=format&fit=crop');
            background-size: cover;
            background-position: center;
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 0;
            filter: contrast(1.2) grayscale(0.2);
        }

        /* Map Marker Cones */
        .marker-cone {
            position: absolute;
            transform: translate(-50%, -100%);
            z-index: 10;
            cursor: pointer;
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            filter: drop-shadow(4px 4px 6px rgba(0,0,0,0.8));
        }
        .marker-cone:hover, .marker-cone.active {
            transform: translate(-50%, -110%) scale(1.1);
        }
        
        .marker-cone-available {
            width: 48px;
            height: 48px;
        }
        .marker-cone-full {
            width: 40px;
            height: 40px;
            opacity: 0.7;
            filter: grayscale(0.5) drop-shadow(2px 2px 4px rgba(0,0,0,0.8));
        }

        /* Bottom Sheet Pull Indicator */
        .pull-indicator {
            width: 40px;
            height: 4px;
            background-color: theme('colors.outline');
            border-radius: 2px;
            margin: 0 auto 12px;
        }

        /* Floating Search Bar */
        .search-bar {
            background-color: theme('colors.surface-container');
            border-radius: theme('borderRadius.full');
            box-shadow: 0 8px 24px rgba(0,0,0,0.8), inset 1px 1px 0px rgba(255,255,255,0.05);
            padding: theme('spacing.sm') theme('spacing.margin-mobile');
            display: flex;
            align-items: center;
            gap: theme('spacing.sm');
            margin: theme('spacing.margin-mobile');
            position: relative;
            z-index: 20;
        }

    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="relative h-screen w-full overflow-hidden flex flex-col bg-background">
<!-- The Map Background -->
<div class="map-overlay" data-alt="A dark-themed digital map interface showing city blocks and roads. The map is stylized with deep blacks, subtle grays, and high contrast to emphasize the layout of the city. Soft, futuristic glows illuminate main arteries, creating a moody, tech-forward navigation aesthetic suitable for a high-end mobile application." data-location="Jakarta" style=""></div>
<!-- Top App Bar (Shared Component) -->
<header class="flex justify-between items-center px-margin-mobile py-sm w-full z-50 bg-background dark:bg-background text-primary dark:text-primary font-headline-lg-mobile text-headline-lg-mobile w-full top-0 sticky shadow-[inset_1px_1px_0px_rgba(255,255,255,0.1)] bg-surface-container shadow-[4px_4px_10px_#000000, -2px_-2px_8px_rgba(255,255,255,0.05)]">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full neu-extruded overflow-hidden bg-surface-container-high flex items-center justify-center">
<img alt="User Profile" class="w-full h-full object-cover" data-alt="A close-up portrait of a young man with a slight smile, looking directly at the camera. He has short dark hair and is wearing a simple t-shirt. The lighting is soft and natural, casting gentle shadows. The background is a blurred, neutral light tone." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYrYzh2JlWimEwqY5bwBkov7fieQFIT1qfKYexNxPCQm4aFIH-BNN6jFM-a7jl9PxFu9WNYLaPipXORoIRkKCN93ZrGYAZzS3RjUT_H2ZDduciMvMzkcet159wi1IvdkFGC-Ban8hMK79tRUv5EtC8Dd93VCtT3_VbRRtlNCiNPnT2GCXYeayEItjMqvuoIOfFwjKPROzLxLS3ZdoytsnLYton5sP50zqJBZT7WPWUwODyuAXcTexXukmPyX5OorAbYGRf5MMjzcWG"/>
</div>
<h1 class="font-headline-lg text-on-surface font-black tracking-tighter">MARKIR</h1>
</div>
<button class="w-10 h-10 rounded-full neu-inset bg-surface-container flex items-center justify-center text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</header>
<!-- Floating Search Bar -->
<div class="search-bar mt-4">
<span class="material-symbols-outlined text-outline">search</span>
<input class="bg-transparent border-none outline-none text-on-surface w-full font-body-lg text-body-lg placeholder-outline-variant focus:ring-0" placeholder="Search destination..." type="text"/>
<button class="text-primary-fixed-dim hover:text-primary transition-colors">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">mic</span>
</button>
</div>
<!-- Map Canvas Area -->
<main class="flex-grow relative z-10 w-full h-full">
<!-- Markers (Simulated positions) -->
<!-- Available Location 1 (Active) -->
<div class="marker-cone marker-cone-available active" style="top: 45%; left: 50%;">
<img alt="The Guard Cone" class="w-full h-full object-contain" data-alt="A 3D rendered, cute, glossy orange traffic cone character with large expressive eyes and small arms. It is wearing a small blue cap. The cone has a smooth, plastic-like texture with bright specular highlights, giving it a tactile, toy-like appearance. The background is isolated, allowing the bright orange to pop." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgq286rkYcUZXEuCx11Yg2aTY439bc7WTcqWnsiLrm5qWpjOdIgO-1tPCVmQyEoWhk_9hn-qm1jxkCKTmrmAtLd2BuuJZlexbDgZuQCUjWimyYoNCgB0F313WwVoXZS2IkqFJV_78Xw5rrbSjn69Agjcnk7DqZPcAWgjzsqi-r3an4ExbC8plEewFq7DPrq33q-e7Ra7Cc_u2nLyiQG8GamArkUKB3W6q-xIccoYPvovd_Loh3QPk2Kspnidz_rCiIk9ZU2NdVOgYc"/>
<div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-surface-container px-3 py-1 rounded-full neu-extruded whitespace-nowrap border-b border-secondary-container">
<span class="font-label-caps text-label-caps text-secondary-container">Rp 15k/hr</span>
</div>
</div>
<!-- Available Location 2 -->
<div class="marker-cone marker-cone-available" style="top: 30%; left: 70%;">
<img alt="The Guard Cone" class="w-full h-full object-contain" data-alt="A 3D rendered, cute, glossy orange traffic cone character with large expressive eyes and small arms. It is wearing a small blue cap. The cone has a smooth, plastic-like texture with bright specular highlights, giving it a tactile, toy-like appearance. The background is isolated, allowing the bright orange to pop." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPPWG2DqM_SPVEDG5C83_2KErQQVMqYhVuGRJWWBSGPjRuScqGkiXc8cvtXK_ng3CjmXd8NPtNNM2UnjmrlC_ZivsXwVxMjFGD3E1kpNMpXCSBSV-XGafeJ4xbw766ur0uB0GMFg2FozhrVXKEMGxkTL5Kir0vnV7_Xl-fJnfG8vq9DaH-Aqzuu8eH3shONrR2Iho3DGe4VDHetKqhJAiFFcPS3-W_5r-SlXm61xtPsb6c3VyyR8vvYskHmph0pE-zoZ_7lIqnmAq_"/>
<div class="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container px-2 py-0.5 rounded-full neu-extruded opacity-80 scale-75 origin-bottom">
<span class="font-label-caps text-[10px] font-bold text-on-surface-variant">Rp 10k/hr</span>
</div>
</div>
<!-- Full Location -->
<div class="marker-cone marker-cone-full" style="top: 60%; left: 25%;">
<img alt="Full Guard Cone" class="w-full h-full object-contain hue-rotate-[200deg] brightness-75" data-alt="A 3D rendered traffic cone character, identical in shape to the orange one, but colored in a deep, matte navy blue. It lacks the bright glossy highlights, appearing subdued and inactive. It stands in an isolated environment, serving as an indicator for a 'full' or unavailable status." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbQWej7OfWF51_mvYJqHV2n1tQ87Al6sFPIbB8ykNbW3ztKv3A2aihMVSntsK0NT6OeKnt-oumwb3YUDkz9ZTcoOsfPTlGLRpa5YDfbGMFtIvVCkKkCO_48wtMz4CM8XX2d7BYYNCu7uj3RBMxFI1z4qXoR7PdQtIrjgnzjvgdWMCdkCDRlrANOtbtvamJ1qM9BK3wdzvsytKKLmNeC5qzF8884-EEZUcbf5NNPBsjXLZSKAMnafKJ5bK4BCHC9Q1D4jYG3Ozvxm7M"/>
<div class="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container-highest px-2 py-0.5 rounded-full neu-inset">
<span class="font-label-caps text-[10px] font-bold text-outline">FULL</span>
</div>
</div>
</main>
<!-- Bottom Info Card (Selected Location) -->
<div class="absolute bottom-[80px] w-full px-margin-mobile z-40 pb-4">
<div class="bg-surface-container rounded-xl neu-extruded p-sm relative overflow-hidden">
<!-- decorative glow behind the card -->
<div class="absolute -top-10 -right-10 w-32 h-32 bg-secondary-container rounded-full blur-[50px] opacity-20"></div>
<div class="pull-indicator"></div>
<div class="flex justify-between items-start mb-sm">
<div>
<h2 class="font-title-md text-title-md text-on-surface mb-1">Sudirman Central</h2>
<p class="font-body-md text-body-md text-outline flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">directions_car</span>
                        5 mins away
                    </p>
</div>
<div class="bg-surface-container-highest px-3 py-1.5 rounded-lg neu-inset flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_8px_rgba(244,125,0,0.8)]"></span>
<span class="font-label-caps text-label-caps text-secondary-container">45 Spots</span>
</div>
</div>
<!-- Bento style info -->
<div class="grid grid-cols-2 gap-sm mb-md">
<div class="bg-surface-container-low rounded-lg p-2 neu-inset flex flex-col justify-center items-center">
<span class="font-body-md text-body-md text-outline mb-1">Rate</span>
<span class="font-title-md text-title-md text-on-surface">Rp 15.000<span class="font-body-md text-body-md text-on-surface-variant">/hr</span></span>
</div>
<div class="bg-surface-container-low rounded-lg p-2 neu-inset flex flex-col justify-center items-center">
<span class="font-body-md text-body-md text-outline mb-1">Security</span>
<span class="font-body-md text-body-md text-primary-fixed-dim flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">verified_user</span>
                        Valet + CCTV
                    </span>
</div>
</div>
<div class="flex gap-sm">
<button class="flex-1 btn-secondary py-3 rounded-lg font-label-caps text-label-caps flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">bookmark</span>
                    BOOK NOW
                </button>
<button class="w-14 btn-primary rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-[20px]">info</span>
</button>
<button class="w-14 bg-surface-container-high neu-extruded rounded-lg flex items-center justify-center text-primary-fixed-dim hover:text-primary transition-colors active:neu-inset active:border-transparent">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">directions</span>
</button>
</div>
</div>
</div>
<!-- BottomNavBar (Shared Component) -->
<nav class="bg-surface-container dark:bg-surface-container fixed bottom-0 w-full rounded-t-xl border-t border-white/5 bg-surface-container shadow-[0_-4px_12px_#000000] fixed bottom-0 w-full z-50 flex justify-around items-end pb-4 pt-2 px-2 h-20">
<!-- 'Find' is Active based on the page context -->
<button class="flex flex-col items-center justify-center text-secondary-container dark:text-secondary-container drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] active:inner-shadow transition-all w-full h-full">
<span class="material-symbols-outlined mb-1 text-[24px]" style="font-variation-settings: 'FILL' 1;">search</span>
<span class="font-label-caps text-label-caps">Find</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-full h-full">
<span class="material-symbols-outlined mb-1 text-[24px]" style="font-variation-settings: 'FILL' 0;">account_balance_wallet</span>
<span class="font-label-caps text-label-caps">Wallet</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-full h-full relative">
<!-- Prominent Scan FAB embedded in nav -->
<div class="absolute -top-6 w-14 h-14 bg-primary-container rounded-full neu-extruded flex items-center justify-center border-2 border-surface-container group hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-on-primary-container text-[28px]" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</div>
<span class="font-label-caps text-label-caps mt-8">Scan</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-full h-full">
<span class="material-symbols-outlined mb-1 text-[24px]" style="font-variation-settings: 'FILL' 0;">history</span>
<span class="font-label-caps text-label-caps">History</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors active:inner-shadow transition-all w-full h-full">
<span class="material-symbols-outlined mb-1 text-[24px]" style="font-variation-settings: 'FILL' 0;">settings</span>
<span class="font-label-caps text-label-caps">Settings</span>
</button>
</nav>
<script>
        // Simple micro-interaction for the map cones
        document.addEventListener('DOMContentLoaded', () => {
            const cones = document.querySelectorAll('.marker-cone-available');
            
            cones.forEach(cone => {
                cone.addEventListener('click', function() {
                    // Remove active from all
                    cones.forEach(c => c.classList.remove('active'));
                    // Add active to clicked
                    this.classList.add('active');
                    
                    // Add a tiny bump animation to the card when a marker is clicked
                    const card = document.querySelector('.bottom-\\[80px\\] > div');
                    card.style.transform = 'translateY(5px)';
                    setTimeout(() => {
                        card.style.transform = 'translateY(0)';
                    }, 150);
                });
            });
        });
    </script>
</body></html>

<!-- User Dashboard -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Find Parking</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "tertiary-fixed-dim": "#ffb877",
                      "on-error-container": "#93000a",
                      "on-primary": "#ffffff",
                      "on-tertiary": "#ffffff",
                      "on-error": "#ffffff",
                      "inverse-primary": "#94ccff",
                      "inverse-surface": "#2d3135",
                      "on-primary-fixed": "#001d32",
                      "outline-variant": "#bfc7d1",
                      "on-surface-variant": "#404850",
                      "tertiary": "#864a00",
                      "error-container": "#ffdad6",
                      "outline": "#707881",
                      "surface-container-lowest": "#ffffff",
                      "tertiary-fixed": "#ffdcc0",
                      "on-secondary": "#ffffff",
                      "primary-fixed": "#cde5ff",
                      "inverse-on-surface": "#eef1f6",
                      "secondary-fixed-dim": "#ffb784",
                      "secondary-container": "#ff850d",
                      "surface-container-highest": "#e0e2e8",
                      "surface-variant": "#e0e2e8",
                      "on-surface": "#181c20",
                      "on-secondary-container": "#602e00",
                      "surface": "#f7f9ff",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "on-secondary-fixed": "#301400",
                      "surface-container-low": "#f1f4f9",
                      "primary-fixed-dim": "#94ccff",
                      "secondary": "#954a00",
                      "on-tertiary-container": "#fff6f1",
                      "surface-bright": "#f7f9ff",
                      "background": "#f7f9ff",
                      "on-tertiary-fixed": "#2e1600",
                      "on-primary-container": "#f3f7ff",
                      "error": "#ba1a1a",
                      "surface-tint": "#006399",
                      "tertiary-container": "#a95f00",
                      "on-primary-fixed-variant": "#004b74",
                      "primary-container": "#0077b6",
                      "surface-container-high": "#e6e8ee",
                      "on-background": "#181c20",
                      "surface-container": "#ebeef4",
                      "on-secondary-fixed-variant": "#713700",
                      "primary": "#005d90",
                      "secondary-fixed": "#ffdcc6",
                      "surface-dim": "#d7dae0"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "gutter": "16px",
                      "stack-md": "16px",
                      "stack-sm": "8px",
                      "unit": "8px",
                      "container-padding": "24px",
                      "stack-lg": "32px"
              },
              "fontFamily": {
                      "title-lg": ["Lexend"],
                      "headline-md": ["Lexend"],
                      "body-md": ["Inter"],
                      "display-lg-mobile": ["Lexend"],
                      "display-lg": ["Lexend"],
                      "body-lg": ["Inter"],
                      "label-md": ["Inter"]
              },
              "fontSize": {
                      "title-lg": ["20px", {"lineHeight": "28px", "fontWeight": "600"}],
                      "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                      "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                      "display-lg-mobile": ["32px", {"lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "display-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                      "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}]
              }
            }
          }
        }
    </script>
<style>
        /* Neumorphic Shadows */
        .neu-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        .neu-input {
            box-shadow: inset -4px -4px 8px #FFFFFF, inset 4px 4px 8px #D1D9E6;
        }
        .clay-btn {
            box-shadow: inset 0px -4px 0px rgba(0,0,0,0.2), 0 4px 6px rgba(0,0,0,0.1);
        }
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: inset 0px -2px 0px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.1);
        }
        
        /* Map Styles (Simulated) */
        .map-bg {
            background-color: #f0f4f8;
            background-image: 
                radial-gradient(circle at 20% 30%, #e1eaf2 2%, transparent 3%),
                radial-gradient(circle at 70% 60%, #e1eaf2 2%, transparent 3%),
                linear-gradient(45deg, transparent 48%, rgba(209, 217, 230, 0.4) 49%, rgba(209, 217, 230, 0.4) 51%, transparent 52%),
                linear-gradient(-45deg, transparent 48%, rgba(209, 217, 230, 0.4) 49%, rgba(209, 217, 230, 0.4) 51%, transparent 52%);
            background-size: 100px 100px, 150px 150px, 60px 60px, 60px 60px;
        }

        /* Marker Animations */
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        .marker-anim {
            animation: bounce 2s infinite ease-in-out;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface text-on-surface font-body-md h-screen w-screen overflow-hidden flex flex-col antialiased">
<!-- Map Canvas (Background) -->
<div class="absolute inset-0 z-0 map-bg">
<!-- Markers -->
<!-- Available Marker (Orange) -->
<div class="absolute top-1/4 left-1/3 marker-anim" style="animation-delay: 0s;">
<div class="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center neu-card shadow-[0_10px_20px_rgba(255,133,13,0.3)]">
<span class="material-symbols-outlined text-on-secondary-container" data-icon="local_parking" data-weight="fill" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<div class="w-2 h-2 bg-on-surface-variant rounded-full mx-auto mt-2 opacity-30 shadow-[0_0_5px_rgba(0,0,0,0.5)]"></div>
</div>
<!-- Available Marker 2 (Orange) -->
<div class="absolute top-1/2 left-2/3 marker-anim" style="animation-delay: 0.5s;">
<div class="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center neu-card shadow-[0_10px_20px_rgba(255,133,13,0.3)]">
<span class="material-symbols-outlined text-on-secondary-container" data-icon="local_parking" data-weight="fill" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<div class="w-2 h-2 bg-on-surface-variant rounded-full mx-auto mt-2 opacity-30 shadow-[0_0_5px_rgba(0,0,0,0.5)]"></div>
</div>
<!-- Full Marker (Navy Blue) -->
<div class="absolute bottom-1/3 left-1/4">
<div class="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center neu-card opacity-70">
<span class="material-symbols-outlined text-on-primary-container text-sm" data-icon="block" data-weight="fill" style="font-variation-settings: 'FILL' 1;">block</span>
</div>
</div>
</div>
<!-- UI Overlay Z-10 -->
<div class="relative z-10 flex flex-col h-full pointer-events-none">
<!-- TopAppBar (From JSON) -->
<header class="flex justify-between items-center w-full px-container-padding py-stack-md h-20 bg-surface dark:bg-inverse-surface shadow-[inset_-2px_-2px_5px_rgba(255,255,255,0.7),inset_2px_2px_5px_rgba(0,0,0,0.1)] docked full-width top-0 pointer-events-auto">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center neu-card overflow-hidden">
<img alt="User profile avatar" class="w-full h-full object-cover" data-alt="A close-up studio portrait of a young professional wearing a bright blue jacket against a soft white background. The lighting is bright and even, creating a clean, modern aesthetic suitable for a high-end app profile picture. The mood is friendly and approachable." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPI93oDq31O8S75fVjKs5BcVl5fhCffYdSIdkBNQO5lJHMRE5ThnmxdGMzAoQLKaJMpek9vQR8zs5n7a0kLxPURdtCEFAV6nnjOl4_hEDltDu4hHi5QkzBStETPxD7o84mVK5IJJzssQa4LF8-QA6J8_YCRQGjen4yYSCieG0zmjKfTvt9UWTQ603D7sbh4iI-jjbXnK6P5xupS3asXzHpz3_1p_VB17xwLd8X6SKEV-C6IGZhQFfAuKAFf7q8NM2wRv1ol-EUMa48"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary dark:text-primary-fixed-dim tracking-tight">MARKIR</h1>
</div>
<button class="w-10 h-10 flex items-center justify-center text-primary dark:text-primary-fixed-dim hover:bg-surface-container-high transition-colors rounded-full active:scale-95 duration-100">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
</header>
<!-- Main Content Area (Search & Filters) -->
<main class="flex-grow flex flex-col p-container-padding gap-stack-lg w-full max-w-[1200px] mx-auto pointer-events-auto">
<!-- Search Bar -->
<div class="w-full neu-card bg-surface rounded-xl p-2 flex items-center mt-stack-md">
<span class="material-symbols-outlined text-outline ml-2" data-icon="search">search</span>
<input class="bg-transparent border-none focus:ring-0 w-full font-body-lg text-body-lg text-on-surface placeholder-outline-variant outline-none px-4" placeholder="Search destination..." type="text"/>
<button class="bg-primary text-on-primary p-2 rounded-lg clay-btn flex items-center justify-center">
<span class="material-symbols-outlined" data-icon="tune">tune</span>
</button>
</div>
<div class="flex-grow"></div>
<!-- Bottom Action Area -->
<div class="flex justify-end mb-stack-lg">
<!-- Near Me FAB -->
<button class="bg-secondary-container text-on-secondary-container font-label-md text-label-md rounded-full px-6 py-4 flex items-center gap-2 neu-card clay-btn transition-transform">
<span class="material-symbols-outlined" data-icon="my_location" data-weight="fill" style="font-variation-settings: 'FILL' 1;">my_location</span>
                    NEAR ME
                </button>
</div>
<!-- Location Details Card (Preview) -->
<div class="w-full bg-surface rounded-2xl p-container-padding neu-card mb-24 flex flex-col gap-stack-md">
<div class="flex justify-between items-start">
<div>
<h2 class="font-title-lg text-title-lg text-on-surface">Sudirman Central</h2>
<p class="font-body-md text-body-md text-on-surface-variant flex items-center gap-1 mt-1">
<span class="material-symbols-outlined text-[16px]" data-icon="directions_car">directions_car</span> 5 mins away
                        </p>
</div>
<div class="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-label-md flex items-center gap-1 shadow-[inset_0px_2px_4px_rgba(255,255,255,0.4)]">
<span class="w-2 h-2 bg-on-secondary-container rounded-full"></span>
                        45 Spots
                    </div>
</div>
<div class="flex gap-stack-md mt-2">
<button class="flex-1 bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg clay-btn text-center">BOOK NOW</button>
<button class="flex-1 bg-surface-container text-on-surface font-label-md text-label-md py-3 rounded-lg neu-card text-center">DETAILS</button>
</div>
</div>
</main>
<!-- BottomNavBar (From JSON) -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end pb-6 pt-3 px-gutter bg-surface dark:bg-inverse-surface docked full-width bottom-0 rounded-t-xl border-t border-outline-variant dark:border-outline shadow-[0_-10px_20px_rgba(209,217,230,0.5)] md:hidden pointer-events-auto">
<a class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-3 py-1 shadow-[0_4px_0_0_#713700] -translate-y-1 transition-all w-16 active:translate-y-0 active:shadow-none duration-75" href="#">
<span class="material-symbols-outlined text-[24px] mb-1" data-icon="local_parking">local_parking</span>
<span class="font-label-md text-label-md">Find</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16 py-1" href="#">
<span class="material-symbols-outlined text-[24px] mb-1" data-icon="account_balance_wallet">account_balance_wallet</span>
<span class="font-label-md text-label-md">Wallet</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16 py-1" href="#">
<span class="material-symbols-outlined text-[24px] mb-1" data-icon="nfc">nfc</span>
<span class="font-label-md text-label-md">Scan</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16 py-1" href="#">
<span class="material-symbols-outlined text-[24px] mb-1" data-icon="history">history</span>
<span class="font-label-md text-label-md">History</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:bg-surface-variant rounded-xl transition-all w-16 py-1" href="#">
<span class="material-symbols-outlined text-[24px] mb-1" data-icon="settings">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</a>
</nav>
</div>
</body></html>
<!-- A high-end 3D skeuomorphic illustration of a modern digital data vault and city dashboard. Glossy 3D bar charts and line graphs rise from the dashboard. Golden coins with a glossy finish flow seamlessly into the vault, symbolizing secure digitized revenue. Style: claymorphism, soft depth, high-gloss finish, professional lighting, isolated on a white background. Colors: deep marine blue #0077B6, vibrant orange #F77F00, and gold. 8k resolution. -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR Onboarding</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-container-low": "#f1f4f9",
                        "primary-fixed": "#cde5ff",
                        "on-error": "#ffffff",
                        "on-secondary-fixed-variant": "#713700",
                        "primary-container": "#0077b6",
                        "error-container": "#ffdad6",
                        "surface-container-highest": "#e0e2e8",
                        "primary": "#005d90",
                        "on-surface": "#181c20",
                        "tertiary-container": "#a95f00",
                        "primary-fixed-dim": "#94ccff",
                        "surface-variant": "#e0e2e8",
                        "on-secondary-fixed": "#301400",
                        "surface-container-lowest": "#ffffff",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary-fixed-variant": "#004b74",
                        "secondary": "#954a00",
                        "inverse-surface": "#2d3135",
                        "surface-dim": "#d7dae0",
                        "error": "#ba1a1a",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-container": "#602e00",
                        "inverse-on-surface": "#eef1f6",
                        "surface-bright": "#f7f9ff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-error-container": "#93000a",
                        "secondary-container": "#ff850d",
                        "on-tertiary": "#ffffff",
                        "on-primary": "#ffffff",
                        "background": "#f7f9ff",
                        "surface-container": "#ebeef4",
                        "on-secondary": "#ffffff",
                        "tertiary-fixed": "#ffdcc0",
                        "inverse-primary": "#94ccff",
                        "outline": "#707881",
                        "surface-container-high": "#e6e8ee",
                        "on-primary-container": "#f3f7ff",
                        "surface": "#f7f9ff",
                        "tertiary": "#864a00",
                        "on-primary-fixed": "#001d32",
                        "secondary-fixed": "#ffdcc6",
                        "on-background": "#181c20",
                        "on-surface-variant": "#404850",
                        "surface-tint": "#006399",
                        "outline-variant": "#bfc7d1",
                        "on-tertiary-container": "#fff6f1"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "container-padding": "24px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "display-lg": ["Lexend", "sans-serif"],
                        "body-md": ["Inter", "sans-serif"],
                        "body-lg": ["Inter", "sans-serif"],
                        "label-md": ["Inter", "sans-serif"],
                        "display-lg-mobile": ["Lexend", "sans-serif"],
                        "title-lg": ["Lexend", "sans-serif"],
                        "headline-md": ["Lexend", "sans-serif"]
                    },
                    "fontSize": {
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Smooth scrolling and anti-aliasing */
        html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        
        /* Utility class for Material Icons */
        .material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-weight: normal; font-style: normal; font-size: 24px; line-height: 1; letter-spacing: normal; text-transform: none; display: inline-block; white-space: nowrap; word-wrap: normal; direction: ltr; -webkit-font-feature-settings: 'liga'; -webkit-font-smoothing: antialiased; }
    </style>
</head>
<body class="bg-surface-container-lowest min-h-screen flex flex-col overflow-hidden mx-auto max-w-md relative select-none">
<!-- Top Action Area (Skip) -->
<header class="w-full flex justify-end px-container-padding pt-stack-md pb-stack-sm z-10">
<button class="font-label-md text-label-md text-primary tracking-wide px-4 py-2 rounded-full hover:bg-surface-container-low transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-fixed">
            Lewati
        </button>
</header>
<!-- Main Content Canvas -->
<main class="flex-1 flex flex-col px-container-padding justify-between pb-stack-lg z-10">
<!-- Central 3D Illustration -->
<section class="flex-1 flex items-center justify-center relative w-full h-full min-h-[40vh] mt-stack-sm mb-stack-lg">
<!-- Subtle glowing aura behind the image for depth -->
<div class="absolute inset-0 bg-primary/5 blur-[80px] rounded-full mix-blend-multiply"></div>
<div class="relative w-full max-w-[320px] aspect-square flex items-center justify-center animate-[float_6s_ease-in-out_infinite]">
<img class="w-full h-full object-contain drop-shadow-[0_24px_32px_rgba(0,93,144,0.15)] z-10 relative" draggable="false" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO1YgN_e8Rj3pmIjcyERR9a3PKWTlAx-3gRvHlpRPj5LZwrUG59oWbiVTuOPA5QFKb5JshWQuqJjPUjLKbBLre3xCPgPwDbC143C7J2G7DpzNHh9T_U4lIFGMnOZHWaElL_--6TigopVqgiO-xuWA54v6JB6IMQdezlEJkPlszmef11nB_cF37io7xG_h2HvWUC65R3OYRwEm3ZxneBZ7bmyEA5YR4w__CqE_WjcgJZY6Gp0fZ8ESSRAn6SyAlaw1-X0rCtWhwp4Ni"/>
</div>
</section>
<!-- Typography & Context -->
<section class="flex flex-col gap-stack-sm mt-auto z-20">
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight leading-tight">
                Optimalisasi PAD Daerah
            </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-[90%] opacity-90 leading-relaxed">
                Transparansi dan akuntabilitas retribusi parkir tepi jalan secara real-time.
            </p>
</section>
<!-- Bottom Action Row (Pagination & CTA) -->
<section class="flex items-center justify-between w-full mt-stack-lg pt-stack-sm z-20">
<!-- Tactile Pagination Indicators -->
<div class="flex items-center gap-2">
<!-- Active Dot (Claymorphism style) -->
<div class="h-2.5 w-8 rounded-full bg-secondary-container shadow-[inset_-1px_-1px_3px_rgba(0,0,0,0.15),inset_1px_1px_3px_rgba(255,255,255,0.4)] transition-all duration-300"></div>
<!-- Inactive Dots (Neumorphic recessed style) -->
<div class="h-2.5 w-2.5 rounded-full bg-surface-variant shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1),inset_-1px_-1px_3px_rgba(255,255,255,0.8)] transition-all duration-300"></div>
<div class="h-2.5 w-2.5 rounded-full bg-surface-variant shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1),inset_-1px_-1px_3px_rgba(255,255,255,0.8)] transition-all duration-300"></div>
</div>
<!-- Primary 3D Tactile Button -->
<button class="relative group outline-none">
<!-- Button Body & 3D Shadow Lip -->
<div class="bg-secondary-container text-white font-title-lg text-title-lg px-8 py-3.5 rounded-[20px] flex items-center justify-center gap-2 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.3),_0_6px_0_0_#c26500,_0_16px_24px_rgba(255,133,13,0.3)] group-active:translate-y-[4px] group-active:shadow-[inset_2px_2px_4px_rgba(255,255,255,0.3),_0_2px_0_0_#c26500,_0_8px_12px_rgba(255,133,13,0.2)] transition-all duration-100 ease-out z-10 relative cursor-pointer">
<span>Next</span>
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</div>
</button>
</section>
</main>
<!-- Simple CSS animation for floating effect -->
<style>
        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
        }
    </style>
</body></html>

<!-- Local Revenue Optimization (Light) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Onboarding</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "surface-container": "#1c2024",
                    "on-secondary": "#502500",
                    "background": "#101418",
                    "secondary-container": "#f47d00",
                    "on-tertiary": "#4b2700",
                    "on-primary": "#003352",
                    "on-error-container": "#ffdad6",
                    "tertiary-fixed-dim": "#ffb877",
                    "on-tertiary-fixed-variant": "#6c3a00",
                    "on-tertiary-container": "#fff6f1",
                    "surface-tint": "#94ccff",
                    "outline-variant": "#404850",
                    "secondary-fixed": "#ffdcc6",
                    "on-background": "#e0e2e8",
                    "on-surface-variant": "#bfc7d1",
                    "tertiary": "#ffb877",
                    "on-primary-fixed": "#001d32",
                    "surface": "#101418",
                    "outline": "#8a919b",
                    "surface-container-high": "#272a2f",
                    "on-primary-container": "#f3f7ff",
                    "tertiary-fixed": "#ffdcc0",
                    "inverse-primary": "#006399",
                    "tertiary-container": "#a95f00",
                    "primary-fixed-dim": "#94ccff",
                    "on-surface": "#e0e2e8",
                    "surface-container-highest": "#31353a",
                    "primary": "#94ccff",
                    "primary-container": "#0077b6",
                    "error-container": "#93000a",
                    "on-error": "#690005",
                    "on-secondary-fixed-variant": "#713700",
                    "surface-container-low": "#181c20",
                    "primary-fixed": "#cde5ff",
                    "surface-bright": "#36393e",
                    "inverse-on-surface": "#2d3135",
                    "error": "#ffb4ab",
                    "secondary-fixed-dim": "#ffb784",
                    "on-secondary-container": "#572900",
                    "secondary": "#ffb784",
                    "inverse-surface": "#e0e2e8",
                    "surface-dim": "#101418",
                    "surface-container-lowest": "#0b0f12",
                    "on-tertiary-fixed": "#2e1600",
                    "on-primary-fixed-variant": "#004b74",
                    "surface-variant": "#31353a",
                    "on-secondary-fixed": "#301400"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "8px",
                    "xl": "64px",
                    "lg": "40px",
                    "gutter": "16px",
                    "margin-mobile": "20px",
                    "margin-desktop": "48px",
                    "xs": "4px",
                    "md": "24px",
                    "sm": "12px"
            },
            "fontFamily": {
                    "display-lg": [
                            "Lexend"
                    ],
                    "body-md": [
                            "Lexend"
                    ],
                    "body-lg": [
                            "Lexend"
                    ],
                    "title-md": [
                            "Lexend"
                    ],
                    "headline-lg-mobile": [
                            "Lexend"
                    ],
                    "label-caps": [
                            "Lexend"
                    ],
                    "headline-lg": [
                            "Lexend"
                    ]
            },
            "fontSize": {
                    "display-lg": [
                            "48px",
                            {
                                    "lineHeight": "56px",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ],
                    "body-md": [
                            "14px",
                            {
                                    "lineHeight": "20px",
                                    "fontWeight": "400"
                            }
                    ],
                    "body-lg": [
                            "16px",
                            {
                                    "lineHeight": "24px",
                                    "fontWeight": "400"
                            }
                    ],
                    "title-md": [
                            "20px",
                            {
                                    "lineHeight": "28px",
                                    "fontWeight": "500"
                            }
                    ],
                    "headline-lg-mobile": [
                            "28px",
                            {
                                    "lineHeight": "36px",
                                    "fontWeight": "600"
                            }
                    ],
                    "label-caps": [
                            "12px",
                            {
                                    "lineHeight": "16px",
                                    "letterSpacing": "0.05em",
                                    "fontWeight": "700"
                            }
                    ],
                    "headline-lg": [
                            "32px",
                            {
                                    "lineHeight": "40px",
                                    "letterSpacing": "-0.01em",
                                    "fontWeight": "600"
                            }
                    ]
            }
    },
        },
      }
    </script>
<style>
        .neumorphic-button {
            box-shadow: 4px 4px 10px #000000, -2px -2px 8px rgba(255,255,255,0.05);
            border-top: 1px solid rgba(255,255,255,0.1);
        }
        .neumorphic-button:active {
            box-shadow: inset 4px 4px 10px #000000, inset -2px -2px 8px rgba(255,255,255,0.05);
        }
        .orange-glow {
            box-shadow: 0 0 20px rgba(244, 125, 0, 0.4);
        }
    </style>
</head>
<body class="bg-background dark:bg-background text-on-background font-body-md min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
<!-- Decorative background glow -->
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-secondary-container rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
<main class="w-full max-w-[400px] h-[100dvh] flex flex-col justify-between px-margin-mobile py-md relative z-10">
<!-- Top space -->
<div class="flex-1"></div>
<!-- Central Illustration -->
<div class="flex-none flex items-center justify-center mb-xl relative">
<div class="w-full aspect-square relative z-10 flex items-center justify-center">
<img alt="3D illustration of a digital data vault and glossy charts" class="max-w-full max-h-full object-contain filter drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO1YgN_e8Rj3pmIjcyERR9a3PKWTlAx-3gRvHlpRPj5LZwrUG59oWbiVTuOPA5QFKb5JshWQuqJjPUjLKbBLre3xCPgPwDbC143C7J2G7DpzNHh9T_U4lIFGMnOZHWaElL_--6TigopVqgiO-xuWA54v6JB6IMQdezlEJkPlszmef11nB_cF37io7xG_h2HvWUC65R3OYRwEm3ZxneBZ7bmyEA5YR4w__CqE_WjcgJZY6Gp0fZ8ESSRAn6SyAlaw1-X0rCtWhwp4Ni"/>
</div>
</div>
<!-- Content & Navigation Area -->
<div class="flex-none flex flex-col gap-lg">
<!-- Text Content -->
<div class="flex flex-col gap-base text-center md:text-left">
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Optimalisasi PAD Daerah</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Transparansi dan akuntabilitas retribusi parkir tepi jalan secara real-time</p>
</div>
<!-- Bottom Actions -->
<div class="flex items-center justify-between w-full pt-gutter pb-sm">
<!-- Pagination -->
<div class="flex gap-2">
<div class="w-3 h-3 rounded-full bg-secondary-container"></div>
<div class="w-3 h-3 rounded-full bg-surface-container-high"></div>
<div class="w-3 h-3 rounded-full bg-surface-container-high"></div>
</div>
<!-- Next Button CTA -->
<button class="neumorphic-button orange-glow bg-secondary-container text-on-secondary font-title-md text-title-md px-lg py-sm rounded-full flex items-center justify-center transition-all hover:opacity-90">
                    Next
                </button>
</div>
</div>
</main>
</body></html>

<!-- Local Revenue Optimization (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Onboarding</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-family: 'Material Symbols Outlined';
            font-weight: normal;
            font-style: normal;
            font-size: 24px;
            line-height: 1;
            letter-spacing: normal;
            text-transform: none;
            display: inline-block;
            white-space: nowrap;
            word-wrap: normal;
            direction: ltr;
            -webkit-font-feature-settings: 'liga';
            -webkit-font-smoothing: antialiased;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-error": "#690005",
                        "surface-bright": "#36393e",
                        "secondary-fixed": "#ffdcc6",
                        "primary-fixed-dim": "#94ccff",
                        "surface-container-low": "#181c20",
                        "error-container": "#93000a",
                        "on-surface": "#e0e2e8",
                        "surface": "#101418",
                        "on-background": "#e0e2e8",
                        "surface-container-highest": "#31353a",
                        "surface-container": "#1c2024",
                        "on-tertiary-container": "#fff6f1",
                        "on-primary": "#003352",
                        "primary-fixed": "#cde5ff",
                        "surface-tint": "#94ccff",
                        "secondary-container": "#f47d00",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "outline": "#8a919b",
                        "inverse-on-surface": "#2d3135",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "on-tertiary": "#4b2700",
                        "surface-container-high": "#272a2f",
                        "background": "#101418",
                        "on-tertiary-fixed": "#2e1600",
                        "surface-dim": "#101418",
                        "on-primary-container": "#f3f7ff",
                        "surface-variant": "#31353a",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed-variant": "#713700",
                        "tertiary-fixed": "#ffdcc0",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "error": "#ffb4ab",
                        "on-primary-fixed": "#001d32",
                        "primary-container": "#0077b6",
                        "inverse-primary": "#006399",
                        "tertiary": "#ffb877",
                        "outline-variant": "#404850",
                        "on-secondary": "#502500",
                        "on-surface-variant": "#bfc7d1",
                        "secondary": "#ffb784",
                        "primary": "#94ccff",
                        "on-error-container": "#ffdad6",
                        "inverse-surface": "#e0e2e8",
                        "on-secondary-container": "#572900"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "sm": "12px",
                        "md": "24px",
                        "lg": "40px",
                        "gutter": "16px",
                        "margin-desktop": "48px",
                        "xl": "64px",
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "base": "8px"
                    },
                    "fontFamily": {
                        "label-caps": ["Lexend"],
                        "headline-lg": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "title-md": ["Lexend"],
                        "body-md": ["Lexend"],
                        "display-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-[#000000] text-on-surface font-sans antialiased h-screen w-full flex flex-col relative overflow-hidden">
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-secondary-container opacity-10 blur-[120px] rounded-full pointer-events-none z-0"></div>
<div class="flex justify-end p-margin-mobile pt-8 z-10">
<button class="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary-container transition-colors duration-300">
            SKIP
        </button>
</div>
<main class="flex-1 flex flex-col justify-center px-margin-mobile relative z-10 pb-8">
<div class="w-full flex items-center justify-center mb-12 relative">
<img alt="" class="max-w-[120%] max-h-[45vh] object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.9)] z-10 transform -rotate-3 hover:rotate-0 transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5EXKsyyL2AWcN4Su7q-c7hNAQvg9d5U0UZq-hH_Ai7y2GzJxZrc_1Boc0UG4c02C1M3aBA2sP4yx3WxEQhdDBTYd28no9TNXVeNEbCmZ_ISVbpbhlSlI9-hM_viMp0_hrBHd4X02N08z6PIUZmKBrYllHRAXv0W5NG_M5ZEpUn0uA7WIrMwQrmiwkd6S_wsBjkIFCYOLYuKDusa3Y6zQowZerseaxhJpSMhGT1xru63-sqqy2VWDS0JpnxYHtqzB3Zpe33uAM2akV"/>
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-secondary-container/20 blur-[60px] rounded-full z-0"></div>
</div>
<div class="flex flex-col gap-4 mb-auto">
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-white tracking-tight drop-shadow-md">
                Penagihan Non-Tunai Instan
            </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-sm">
                Proses identifikasi kendaraan dan pemotongan saldo aman hanya dengan sekali tap kartu
            </p>
</div>
</main>
<footer class="w-full px-margin-mobile pb-10 flex justify-between items-center z-10">
<div class="flex items-center gap-2">
<div class="w-2 h-2 rounded-full bg-surface-variant shadow-[inset_1px_1px_3px_rgba(0,0,0,0.8)]"></div>
<div class="w-8 h-2 rounded-full bg-secondary-container shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),_0_0_10px_rgba(244,125,0,0.5)]"></div>
<div class="w-2 h-2 rounded-full bg-surface-variant shadow-[inset_1px_1px_3px_rgba(0,0,0,0.8)]"></div>
</div>
<button class="flex items-center justify-center px-8 py-4 bg-secondary-container text-white font-title-md text-title-md rounded-[20px] shadow-[inset_0_2px_4px_rgba(255,255,255,0.5),_8px_8px_16px_#000000,_-4px_-4px_12px_rgba(244,125,0,0.15)] drop-shadow-[0_0_20px_rgba(244,125,0,0.4)] active:scale-95 active:shadow-[inset_2px_4px_8px_rgba(0,0,0,0.3),_2px_2px_4px_#000000] transition-all duration-200 ease-out select-none">
            Next
        </button>
</footer>
</body></html>

<!-- NFC Tap-to-Pay (Dark) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Onboarding NFC</title>
<!-- Tailwind CSS (v3 with forms & container queries) -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts (Lexend & Inter) -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind Config injected from instructions -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#301400",
                        "secondary-fixed-dim": "#ffb784",
                        "outline": "#707881",
                        "inverse-on-surface": "#eef1f6",
                        "surface-container-lowest": "#ffffff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary-container": "#ff850d",
                        "surface-tint": "#006399",
                        "primary-fixed": "#cde5ff",
                        "on-primary": "#ffffff",
                        "surface-container": "#ebeef4",
                        "on-tertiary-container": "#fff6f1",
                        "surface-container-highest": "#e0e2e8",
                        "surface": "#f7f9ff",
                        "on-background": "#181c20",
                        "on-surface": "#181c20",
                        "surface-container-low": "#f1f4f9",
                        "error-container": "#ffdad6",
                        "surface-bright": "#f7f9ff",
                        "secondary-fixed": "#ffdcc6",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#ffffff",
                        "on-secondary-container": "#602e00",
                        "secondary": "#954a00",
                        "primary": "#005d90",
                        "on-error-container": "#93000a",
                        "inverse-surface": "#2d3135",
                        "on-surface-variant": "#404850",
                        "on-secondary": "#ffffff",
                        "tertiary": "#864a00",
                        "outline-variant": "#bfc7d1",
                        "primary-container": "#0077b6",
                        "inverse-primary": "#94ccff",
                        "on-primary-fixed": "#001d32",
                        "error": "#ba1a1a",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "tertiary-fixed": "#ffdcc0",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-variant": "#e0e2e8",
                        "surface-dim": "#d7dae0",
                        "on-primary-container": "#f3f7ff",
                        "on-tertiary-fixed": "#2e1600",
                        "background": "#f7f9ff",
                        "surface-container-high": "#e6e8ee",
                        "on-tertiary": "#ffffff"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "stack-sm": "8px",
                        "container-padding": "24px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "body-lg": ["Inter"],
                        "title-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "display-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "body-md": ["Inter"]
                    },
                    "fontSize": {
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                    }
                },
            },
        }
    </script>
<style>
        /* Tactile Precision - Custom CSS for Buttons and Cards based on Style Guidance */
        .btn-tactile {
            box-shadow: 0 4px 0 0 #713700, 0 4px 10px rgba(0,0,0,0.1); /* Assuming vibrant orange maps to secondary-container */
            transition: all 0.1s ease-in-out;
        }
        .btn-tactile:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 0 #713700, 0 2px 5px rgba(0,0,0,0.1);
        }
        
        .card-neumorphic {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        
        .input-recessed {
            box-shadow: inset -2px -2px 5px rgba(255,255,255,0.7), inset 2px 2px 5px rgba(0,0,0,0.1);
        }
        
        /* Hide scrollbar for clean look */
        ::-webkit-scrollbar {
            display: none;
        }
    </style>
</head>
<body class="bg-surface-container-lowest text-on-background h-screen flex flex-col overflow-hidden font-body-lg">
<!-- 
        Navigation Shell (Suppressed):
        Intent: Linear/Transactional (Onboarding splash screen).
        The TopAppBar and BottomNavBar are deliberately excluded to focus the user on the primary canvas.
    -->
<!-- Main Canvas -->
<main class="flex-1 flex flex-col justify-between p-container-padding max-w-[480px] mx-auto w-full h-full relative">
<!-- Skip Button (Top Right) -->
<div class="flex justify-end pt-4">
<button class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors bg-surface-container-low px-4 py-2 rounded-full input-recessed active:scale-95 duration-100">
                Skip
            </button>
</div>
<!-- Central Visual Canvas -->
<div class="flex-1 flex flex-col justify-center items-center py-stack-lg relative w-full aspect-square max-h-[50vh]">
<!-- Claymorphism Soft Backdrop Blob -->
<div class="absolute inset-0 flex items-center justify-center -z-10 opacity-40">
<div class="w-64 h-64 bg-primary-fixed rounded-full filter blur-3xl"></div>
<div class="w-48 h-48 bg-secondary-fixed rounded-full filter blur-2xl absolute -bottom-10 -right-4"></div>
</div>
<!-- Core 3D Illustration -->
<img alt="3D illustration of a smartphone communicating with an NFC card, accompanied by The Guard Cone mascot in a high-gloss finish" class="w-full h-full object-contain filter drop-shadow-2xl z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5EXKsyyL2AWcN4Su7q-c7hNAQvg9d5U0UZq-hH_Ai7y2GzJxZrc_1Boc0UG4c02C1M3aBA2sP4yx3WxEQhdDBTYd28no9TNXVeNEbCmZ_ISVbpbhlSlI9-hM_viMp0_hrBHd4X02N08z6PIUZmKBrYllHRAXv0W5NG_M5ZEpUn0uA7WIrMwQrmiwkd6S_wsBjkIFCYOLYuKDusa3Y6zQowZerseaxhJpSMhGT1xru63-sqqy2VWDS0JpnxYHtqzB3Zpe33uAM2akV"/>
</div>
<!-- Content & Navigation Area (Bottom) -->
<div class="flex flex-col gap-stack-md bg-surface-container-lowest pb-stack-lg z-20">
<!-- Typography block -->
<div class="text-left space-y-stack-sm pr-12">
<!-- Using semantic primary-container color to map to Marine Blue -->
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary-container">
                    Penagihan Non-Tunai Instan
                </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">
                    Proses identifikasi kendaraan dan pemotongan saldo aman hanya dengan sekali tap kartu
                </p>
</div>
<!-- Footer Navigation & CTA -->
<div class="flex justify-between items-center mt-stack-md">
<!-- Pagination Indicators -->
<div class="flex gap-2 items-center">
<!-- Inactive Dot -->
<div class="w-2 h-2 rounded-full bg-surface-variant"></div>
<!-- Active Dot (Vibrant Orange mapped to secondary-container) -->
<div class="w-6 h-2 rounded-full bg-secondary-container transition-all duration-300"></div>
<!-- Inactive Dot -->
<div class="w-2 h-2 rounded-full bg-surface-variant"></div>
</div>
<!-- Floating CTA Button (Tactile 3D) -->
<button class="bg-secondary-container text-on-secondary btn-tactile rounded-xl px-8 py-3 flex items-center gap-2">
<span class="font-title-lg text-title-lg">Next</span>
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</button>
</div>
</div>
</main>
</body></html>

<!-- NFC Tap-to-Pay (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Onboarding 3</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config from Brand Anchors -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "outline-variant": "#bfc7d1",
                        "primary-fixed": "#cde5ff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "inverse-primary": "#94ccff",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary-fixed": "#2e1600",
                        "surface": "#f7f9ff",
                        "on-primary-fixed-variant": "#004b74",
                        "secondary-container": "#ff850d",
                        "on-primary-fixed": "#001d32",
                        "outline": "#707881",
                        "on-tertiary-container": "#fff6f1",
                        "on-secondary": "#ffffff",
                        "on-surface-variant": "#404850",
                        "inverse-surface": "#2d3135",
                        "on-surface": "#181c20",
                        "surface-tint": "#006399",
                        "primary-container": "#0077b6",
                        "on-tertiary": "#ffffff",
                        "surface-container-highest": "#e0e2e8",
                        "on-primary": "#ffffff",
                        "on-error-container": "#93000a",
                        "on-secondary-fixed-variant": "#713700",
                        "tertiary-fixed": "#ffdcc0",
                        "tertiary-container": "#a95f00",
                        "surface-dim": "#d7dae0",
                        "tertiary": "#864a00",
                        "inverse-on-surface": "#eef1f6",
                        "surface-container": "#ebeef4",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "primary": "#005d90",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary-container": "#602e00",
                        "error-container": "#ffdad6",
                        "surface-container-high": "#e6e8ee",
                        "surface-variant": "#e0e2e8",
                        "on-error": "#ffffff",
                        "primary-fixed-dim": "#94ccff",
                        "surface-bright": "#f7f9ff",
                        "on-background": "#181c20",
                        "surface-container-low": "#f1f4f9",
                        "error": "#ba1a1a",
                        "background": "#f7f9ff",
                        "secondary": "#954a00",
                        "on-primary-container": "#f3f7ff"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px",
                        "2xl": "1rem",
                        "3xl": "1.5rem"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-md": "16px",
                        "gutter": "16px",
                        "stack-sm": "8px",
                        "stack-lg": "32px",
                        "container-padding": "24px"
                    },
                    "fontFamily": {
                        "title-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "label-md": ["Inter"],
                        "display-lg-mobile": ["Lexend"]
                    },
                    "fontSize": {
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
                    }
                }
            }
        }
    </script>
<style type="text/tailwindcss">
        @layer utilities {
            .tactile-btn {
                @apply bg-secondary-container text-on-secondary shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_6px_0_#c75e00,0_8px_16px_rgba(255,133,13,0.4)] transition-all duration-150 active:translate-y-[4px] active:shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_2px_0_#c75e00,0_4px_8px_rgba(255,133,13,0.4)];
            }
        }
    </style>
</head>
<body class="bg-surface-container-lowest text-on-surface font-body-md h-screen flex flex-col items-center justify-center antialiased selection:bg-primary-container selection:text-on-primary-container md:bg-surface-dim">
<!-- Mobile Device Simulator Container (for desktop viewing, full width on mobile) -->
<div class="w-full h-full max-w-[480px] md:h-[850px] md:rounded-[40px] md:overflow-hidden md:shadow-[0_20px_50px_rgba(0,0,0,0.1),inset_0_4px_10px_rgba(255,255,255,0.8)] bg-surface-container-lowest relative flex flex-col">
<!-- Top App Bar (Shared Component - Modified for Onboarding) -->
<header class="w-full top-0 sticky flex justify-between items-center px-container-padding py-stack-md bg-surface-container-lowest z-10">
<!-- Back button placeholder for visual consistency, hidden or disabled on first/last screens usually, but we'll show skip/back conceptually -->
<button aria-label="Kembali" class="w-10 h-10 flex items-center justify-center rounded-full bg-surface shadow-[-4px_-4px_10px_#FFFFFF,4px_4px_10px_#D1D9E6] active:shadow-[inset_-2px_-2px_5px_#FFFFFF,inset_2px_2px_5px_#D1D9E6] transition-all text-primary hover:opacity-80">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_back_ios_new</span>
</button>
<div class="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary">MARKIR</div>
<button class="font-label-md text-label-md text-primary font-bold hover:opacity-80 transition-transform active:scale-95">
                Lewati
            </button>
</header>
<!-- Main Content Area -->
<main class="flex-1 flex flex-col items-center justify-center px-container-padding pb-stack-lg z-0 relative overflow-y-auto">
<!-- Central Visual Container (Claymorphism/Neumorphism fusion) -->
<div class="relative w-full max-w-[320px] aspect-square mb-stack-lg flex items-center justify-center">
<!-- Decorative background glow -->
<div class="absolute inset-0 bg-primary-fixed rounded-full blur-3xl opacity-30"></div>
<!-- Main Image -->
<img alt="Sistem proteksi data berlapis menggunakan RBAC" class="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,93,144,0.2)] animate-[float_6s_ease-in-out_infinite]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6d89j6sNxlXHQllQUAebXZ4GwH5DhQstkBItpVAndrMOGJ6b0-_W94XrUbFJg9RC0Tj0Y6QCRL4RDigbObUWY26eRFTS9NZqQzO6KoOtn46geFcgL8rd2VVSxMgxezE4tc5dytg5UKtFn_DlpUSUL_1KeP7-S4IFK7_4ncoBEsdqGOsYQhxsvonUqc8bmd1R-gaXMsBv2OU2RpDr91_XnkRFLIL1rQiQhQrlrS4E2y-MQuHxeiSz5zJfz9d9GqpXANDLFWSzfw7HE" style="animation: float 6s ease-in-out infinite;"/>
<style>
                    @keyframes float {
                        0% { transform: translateY(0px); }
                        50% { transform: translateY(-15px); }
                        100% { transform: translateY(0px); }
                    }
                </style>
</div>
<!-- Text Content -->
<div class="text-center w-full max-w-sm mb-stack-lg">
<h1 class="font-headline-md text-headline-md text-primary mb-stack-sm tracking-tight">
                    Keamanan Akses Terjamin
                </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    Sistem proteksi data berlapis menggunakan RBAC untuk mencegah manipulasi data transaksi retribusi.
                </p>
</div>
</main>
<!-- Bottom Action Bar -->
<footer class="w-full px-container-padding pb-stack-lg pt-stack-sm flex justify-between items-center bg-surface-container-lowest relative z-10">
<!-- Pagination Indicators -->
<div class="flex space-x-2">
<div class="w-2.5 h-2.5 rounded-full bg-surface-variant shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1)]"></div>
<div class="w-2.5 h-2.5 rounded-full bg-surface-variant shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1)]"></div>
<!-- Active Indicator -->
<div class="w-8 h-2.5 rounded-full bg-secondary-container shadow-[0_2px_4px_rgba(255,133,13,0.3)] transition-all duration-300"></div>
</div>
<!-- Primary CTA Button -->
<button class="tactile-btn font-title-lg text-title-lg px-8 py-3 rounded-2xl flex items-center justify-center gap-2 group">
                Mulai
                <span class="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1" style="font-variation-settings: 'FILL' 1;">arrow_forward</span>
</button>
</footer>
</div>
</body></html>

<!-- A high-end 3D claymorphic illustration for a fintech app. A smartphone screen is emitting vibrant orange contactless NFC radio waves (#F77F00) towards a sleek, glossy 3D motorcycle smart card or digital tag. The friendly mascot 'The Guard Cone' (a glossy orange traffic cone with big eyes) is subtly integrated, holding the smartphone. Soft depth, high-gloss finish, professional studio lighting, isolated on a white background. Colors: vibrant orange #F77F00, deep marine blue #0077B6, and silver. 8k resolution. -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Onboarding 3</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-error": "#690005",
                        "surface-bright": "#36393e",
                        "primary-fixed-dim": "#94ccff",
                        "surface-variant": "#31353a",
                        "error": "#ffb4ab",
                        "background": "#000000", /* Override to pure black for onboarding intent */
                        "on-primary-container": "#f3f7ff",
                        "secondary": "#ffb784",
                        "surface-container-low": "#181c20",
                        "on-background": "#e0e2e8",
                        "surface-container": "#1c2024",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "tertiary": "#ffb877",
                        "inverse-on-surface": "#2d3135",
                        "surface-container-lowest": "#0b0f12",
                        "on-secondary-container": "#572900",
                        "primary": "#94ccff",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-highest": "#31353a",
                        "on-primary": "#003352",
                        "on-error-container": "#ffdad6",
                        "tertiary-container": "#a95f00",
                        "surface-dim": "#101418",
                        "tertiary-fixed": "#ffdcc0",
                        "surface-container-high": "#272a2f",
                        "error-container": "#93000a",
                        "on-tertiary-container": "#fff6f1",
                        "on-secondary": "#502500",
                        "on-surface-variant": "#bfc7d1",
                        "on-primary-fixed": "#001d32",
                        "outline": "#8a919b",
                        "on-surface": "#e0e2e8",
                        "surface-tint": "#94ccff",
                        "primary-container": "#0077b6",
                        "on-tertiary": "#4b2700",
                        "inverse-surface": "#e0e2e8",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "inverse-primary": "#006399",
                        "tertiary-fixed-dim": "#ffb877",
                        "outline-variant": "#404850",
                        "primary-fixed": "#cde5ff",
                        "surface": "#101418",
                        "on-primary-fixed-variant": "#004b74",
                        "secondary-container": "#f47d00",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary-fixed": "#2e1600"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "xs": "4px",
                        "lg": "40px",
                        "base": "8px",
                        "xl": "64px",
                        "margin-desktop": "48px",
                        "margin-mobile": "24px",
                        "sm": "12px",
                        "md": "24px"
                    },
                    "fontFamily": {
                        "title-md": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "body-md": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "headline-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "title-md": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
                        "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700"}],
                        "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}],
                        "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}]
                    }
                }
            }
        }
    </script>
<style>
        body {
            font-family: 'Lexend', sans-serif;
            background-color: #000000;
        }
        
        /* Neumorphic / Claymorphic Utility Classes */
        .neu-extruded {
            box-shadow: -4px -4px 10px rgba(255, 255, 255, 0.05), 4px 4px 10px rgba(0, 0, 0, 0.8);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .neu-inset {
            box-shadow: inset 4px 4px 10px rgba(0, 0, 0, 0.6), inset -4px -4px 10px rgba(255, 255, 255, 0.05);
        }
        .btn-glow-orange {
            box-shadow: 0 0 20px rgba(244, 125, 0, 0.4), -4px -4px 10px rgba(255, 255, 255, 0.05), 4px 4px 10px rgba(0, 0, 0, 0.8);
            border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        .btn-glow-orange:active {
            box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.3), 0 0 10px rgba(244, 125, 0, 0.6);
            transform: translateY(2px);
        }
    </style>
</head>
<body class="bg-background text-on-surface h-screen w-screen overflow-hidden flex flex-col justify-between">
<!-- Top Spacer / Skip Button (Optional, usually on onboarding but not requested, keeping clean) -->
<div class="w-full flex justify-end px-margin-mobile pt-margin-mobile">
<!-- Invisible spacer to balance layout -->
</div>
<!-- Central Illustration Canvas -->
<main class="flex-grow flex flex-col justify-center items-center px-margin-mobile pb-xl relative">
<!-- Image Container with soft ambient glow behind it -->
<div class="relative w-full max-w-[320px] aspect-square flex justify-center items-center mb-md z-10">
<!-- Subtle background glow for the image -->
<div class="absolute inset-0 bg-primary-container rounded-full blur-[80px] opacity-20 transform scale-75"></div>
<img alt="A highly detailed 3D illustration of a metallic security shield flanked by two raised app icons. The left icon is blue featuring a silver key and the word ADMIN. The right icon is light grey featuring a blue user profile silhouette and the word USER. Glowing fiber optic cables connect the icons through the shield. Floating text tags read STRICT DATA SEPARATION, RBAC SECURITY, and FRAUD PREVENTION. The aesthetic is modern, glossy, neo-skeuomorphic, against a pristine studio lighting setup." class="w-full h-full object-contain relative z-20 drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6d89j6sNxlXHQllQUAebXZ4GwH5DhQstkBItpVAndrMOGJ6b0-_W94XrUbFJg9RC0Tj0Y6QCRL4RDigbObUWY26eRFTS9NZqQzO6KoOtn46geFcgL8rd2VVSxMgxezE4tc5dytg5UKtFn_DlpUSUL_1KeP7-S4IFK7_4ncoBEsdqGOsYQhxsvonUqc8bmd1R-gaXMsBv2OU2RpDr91_XnkRFLIL1rQiQhQrlrS4E2y-MQuHxeiSz5zJfz9d9GqpXANDLFWSzfw7HE"/>
</div>
<!-- Typography Section -->
<div class="w-full text-center space-y-sm z-20">
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">
                Keamanan Akses Terjamin
            </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-[300px] mx-auto leading-relaxed">
                Sistem proteksi data berlapis menggunakan RBAC untuk mencegah manipulasi data transaksi retribusi
            </p>
</div>
</main>
<!-- Bottom Navigation / Action Area -->
<footer class="w-full px-margin-mobile pb-margin-mobile pt-sm flex justify-between items-center z-50">
<!-- Pagination Indicators -->
<div class="flex space-x-2 items-center">
<div class="w-2 h-2 rounded-full bg-surface-variant neu-inset"></div>
<div class="w-2 h-2 rounded-full bg-surface-variant neu-inset"></div>
<div class="w-6 h-2 rounded-full bg-secondary-container shadow-[0_0_8px_rgba(244,125,0,0.5)]"></div>
</div>
<!-- CTA Button -->
<button class="bg-secondary-container text-on-secondary-container font-title-md text-title-md px-xl py-sm rounded-xl btn-glow-orange transition-all duration-200 flex items-center justify-center min-w-[120px]">
            Mulai
        </button>
</footer>
</body></html>

<!-- A high-end 3D claymorphic and skeuomorphic illustration for a security-focused app. A glossy, metallic security shield is floating in mid-air. The shield is split or connected to two glowing nodes: one node is a deep marine blue (#0077B6) badge labeled 'ADMIN' with a small silver key icon; the other node is a clean white/gray badge labeled 'USER'. The illustration symbolizes strict data separation, RBAC security, and fraud prevention. Soft depth, high-gloss finish, professional studio lighting, isolated on a white background. Colors: marine blue #0077B6, vibrant orange #F77F00 accents, silver, and white. 8k resolution. -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Welcome Gateway</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-container": "#ebeef4",
                        "secondary": "#954a00",
                        "on-secondary-fixed-variant": "#713700",
                        "inverse-primary": "#94ccff",
                        "primary": "#005d90",
                        "on-tertiary": "#ffffff",
                        "surface-container-low": "#f1f4f9",
                        "surface": "#f7f9ff",
                        "on-primary-container": "#f3f7ff",
                        "surface-container-lowest": "#ffffff",
                        "secondary-fixed-dim": "#ffb784",
                        "tertiary": "#864a00",
                        "inverse-surface": "#2d3135",
                        "on-surface": "#181c20",
                        "outline": "#707881",
                        "background": "#f7f9ff",
                        "tertiary-fixed-dim": "#ffb877",
                        "surface-variant": "#e0e2e8",
                        "surface-dim": "#d7dae0",
                        "on-background": "#181c20",
                        "primary-fixed": "#cde5ff",
                        "on-tertiary-fixed": "#2e1600",
                        "error": "#ba1a1a",
                        "on-error-container": "#93000a",
                        "inverse-on-surface": "#eef1f6",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#ffffff",
                        "on-primary-fixed-variant": "#004b74",
                        "surface-container-high": "#e6e8ee",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "surface-container-highest": "#e0e2e8",
                        "surface-bright": "#f7f9ff",
                        "on-primary": "#ffffff",
                        "on-surface-variant": "#404850",
                        "on-primary-fixed": "#001d32",
                        "surface-tint": "#006399",
                        "primary-container": "#0077b6",
                        "outline-variant": "#bfc7d1",
                        "on-tertiary-container": "#fff6f1",
                        "on-secondary-fixed": "#301400",
                        "secondary-fixed": "#ffdcc6",
                        "on-secondary-container": "#602e00",
                        "tertiary-fixed": "#ffdcc0",
                        "error-container": "#ffdad6",
                        "secondary-container": "#ff850d",
                        "on-secondary": "#ffffff",
                        "tertiary-container": "#a95f00"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-lg": "32px",
                        "gutter": "16px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "container-padding": "24px",
                        "unit": "8px"
                    },
                    "fontFamily": {
                        "headline-md": ["Lexend", "sans-serif"],
                        "display-lg-mobile": ["Lexend", "sans-serif"],
                        "body-lg": ["Inter", "sans-serif"],
                        "display-lg": ["Lexend", "sans-serif"],
                        "body-md": ["Inter", "sans-serif"],
                        "label-md": ["Inter", "sans-serif"],
                        "title-lg": ["Lexend", "sans-serif"]
                    },
                    "fontSize": {
                        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                        "display-lg-mobile": ["32px", {"lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "display-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "title-lg": ["20px", {"lineHeight": "28px", "fontWeight": "600"}]
                    }
                }
            }
        }
    </script>
<style>
        /* Tactile Precision Animations & Utilities */
        .tactile-btn {
            position: relative;
            transform-style: preserve-3d;
            transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .tactile-btn:active {
            transform: translateY(4px);
        }

        .btn-orange-clay {
            box-shadow: 
                inset 0 2px 4px rgba(255, 255, 255, 0.4), /* Soft top highlight */
                inset 0 -4px 8px rgba(149, 74, 0, 0.5), /* Inner bottom shadow */
                0 8px 0 #954a00, /* 3D pop bottom edge */
                0 12px 20px rgba(255, 133, 13, 0.3); /* Drop shadow */
        }

        .btn-orange-clay:active {
            box-shadow: 
                inset 0 2px 4px rgba(255, 255, 255, 0.4),
                inset 0 -2px 4px rgba(149, 74, 0, 0.5),
                0 4px 0 #954a00,
                0 6px 10px rgba(255, 133, 13, 0.2);
        }

        .btn-hollow-neu {
            box-shadow: 
                inset 0 2px 4px rgba(255, 255, 255, 0.8), /* Subtle top highlight */
                inset 0 -4px 8px rgba(0, 93, 144, 0.1), /* Subtle inner shadow */
                0 6px 0 #e0e2e8, /* 3D pop edge */
                0 10px 15px rgba(0, 0, 0, 0.05); /* Soft drop shadow */
        }

        .btn-hollow-neu:active {
            box-shadow: 
                inset 0 2px 4px rgba(255, 255, 255, 0.8),
                inset 0 -2px 4px rgba(0, 93, 144, 0.1),
                0 2px 0 #e0e2e8,
                0 4px 8px rgba(0, 0, 0, 0.05);
        }

        .float-animation {
            animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
        }
    </style>
</head>
<body class="bg-surface-container-lowest min-h-screen flex items-center justify-center font-body-lg text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
<main class="w-full max-w-md min-h-screen flex flex-col relative overflow-hidden bg-surface-container-lowest">
<!-- Ambient Background Glows -->
<div class="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary-fixed/20 to-transparent pointer-events-none rounded-b-[40%]"></div>
<div class="absolute top-[-10%] right-[-20%] w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none"></div>
<div class="absolute bottom-[-10%] left-[-10%] w-72 h-72 bg-primary-container/5 rounded-full blur-3xl pointer-events-none"></div>
<!-- Canvas Core Content -->
<div class="flex-1 flex flex-col justify-between px-container-padding pt-stack-lg pb-10 z-10">
<!-- Top Section: Mascot & Branding -->
<div class="flex-1 flex flex-col items-center justify-center">
<!-- Mascot Container (Top 40%) -->
<div class="relative w-64 h-64 mb-stack-lg float-animation">
<!-- Subtle Neumorphic Pedestal under Mascot -->
<div class="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-surface-container-lowest rounded-[100%] shadow-[-8px_-8px_20px_#FFFFFF,8px_8px_20px_#D1D9E6] opacity-60"></div>
<img alt="A high-end 3D claymorphic minimalist mascot of an orange traffic cone (#F77F00). The cone features a sleek, embossed metallic marine blue ring (#0077B6) around its center. Soft rounded edges, high tactile depth, glossy premium finish, and clean realistic ambient occlusion shadows. Professional studio lighting, isolated on a pure white background. 8k resolution, premium fintech aesthetic." class="w-full h-full object-contain relative z-10 drop-shadow-[0_20px_30px_rgba(0,0,0,0.1)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_pkGmV9oSP96dYS4mW3CpqcH5FT02Mxcr1ol_xkc4shIyvybQP-Xwmi29Dqg1XKE6iCIgK_rcQYMclhbiBXo2j_hYHWFa1pT7_VgV258HgHe3pPreUj9cWPFcd1BwXDvzCEXI1nZimEpJ5WTxVLsXaX1dtF0UVpt4O-8UNWwmYw_54itzsx0rlx8tg2ahMBWKlVVfA2oO6q3NWsnNUTkXrmoA7_HotvcSQ3ZOvLT340yi9obVu5T-YDKqipo5oKNnXFr-Sq8enHzh"/>
</div>
<!-- Brand Name -->
<div class="text-center">
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary-container tracking-tight drop-shadow-sm">
                        MARKIR
                    </h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-stack-sm max-w-[250px] mx-auto opacity-80">
                        Solusi parkir digital yang aman, mudah, dan transparan.
                    </p>
</div>
</div>
<!-- Bottom Section: Call to Actions -->
<div class="flex flex-col gap-stack-md mt-stack-lg">
<!-- Top Button: Masuk Ke Akun -->
<button class="tactile-btn btn-orange-clay w-full bg-secondary-container rounded-xl py-4 px-6 flex items-center justify-center gap-3 group">
<span class="font-title-lg text-title-lg text-surface-container-lowest">Masuk Ke Akun</span>
<span class="material-symbols-outlined text-surface-container-lowest font-medium transition-transform group-hover:translate-x-1">arrow_forward</span>
</button>
<!-- Bottom Button: Daftar Akun Baru -->
<button class="tactile-btn btn-hollow-neu w-full bg-surface-container-lowest border-2 border-primary-container/10 rounded-xl py-4 px-6 flex items-center justify-center gap-3 group">
<span class="font-title-lg text-title-lg text-primary-container">Daftar Akun Baru</span>
</button>
</div>
</div>
</main>
</body></html>

<!-- RBAC Security Onboarding (Light) -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Welcome</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "error": "#ffb4ab",
                      "on-error-container": "#ffdad6",
                      "inverse-on-surface": "#2d3135",
                      "primary-fixed": "#cde5ff",
                      "on-tertiary-fixed": "#2e1600",
                      "surface-variant": "#31353a",
                      "surface-dim": "#101418",
                      "on-background": "#e0e2e8",
                      "background": "#101418",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-primary-fixed-variant": "#004b74",
                      "on-error": "#690005",
                      "primary-fixed-dim": "#94ccff",
                      "surface-container-lowest": "#0b0f12",
                      "secondary-fixed-dim": "#ffb784",
                      "on-primary-container": "#f3f7ff",
                      "primary": "#94ccff",
                      "on-tertiary": "#4b2700",
                      "surface-container-low": "#181c20",
                      "surface": "#101418",
                      "surface-container": "#1c2024",
                      "secondary": "#ffb784",
                      "on-secondary-fixed-variant": "#713700",
                      "inverse-primary": "#006399",
                      "outline": "#8a919b",
                      "on-surface": "#e0e2e8",
                      "tertiary": "#ffb877",
                      "inverse-surface": "#e0e2e8",
                      "tertiary-fixed": "#ffdcc0",
                      "error-container": "#93000a",
                      "secondary-container": "#f47d00",
                      "secondary-fixed": "#ffdcc6",
                      "on-secondary-container": "#572900",
                      "outline-variant": "#404850",
                      "on-tertiary-container": "#fff6f1",
                      "on-secondary-fixed": "#301400",
                      "on-secondary": "#502500",
                      "tertiary-container": "#a95f00",
                      "surface-bright": "#36393e",
                      "surface-container-highest": "#31353a",
                      "surface-container-high": "#272a2f",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "surface-tint": "#94ccff",
                      "primary-container": "#0077b6",
                      "on-primary-fixed": "#001d32",
                      "on-surface-variant": "#bfc7d1",
                      "on-primary": "#003352"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-desktop": "48px",
                      "lg": "40px",
                      "base": "8px",
                      "gutter": "16px",
                      "margin-mobile": "20px",
                      "md": "24px",
                      "xl": "64px",
                      "sm": "12px",
                      "xs": "4px"
              },
              "fontFamily": {
                      "headline-lg-mobile": ["Lexend"],
                      "display-lg": ["Lexend"],
                      "body-md": ["Lexend"],
                      "label-caps": ["Lexend"],
                      "headline-lg": ["Lexend"],
                      "title-md": ["Lexend"],
                      "body-lg": ["Lexend"]
              },
              "fontSize": {
                      "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}],
                      "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                      "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700"}],
                      "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                      "title-md": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
                      "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
              }
            }
          }
        }
    </script>
<style>
        body {
            background-color: #000000;
        }
        
        .neo-button-primary {
            background: linear-gradient(180deg, #F88A1A 0%, #E67200 100%);
            box-shadow: 
                inset 0 1px 1px rgba(255, 255, 255, 0.4),
                inset 0 -2px 4px rgba(0, 0, 0, 0.2),
                0 4px 12px rgba(247, 127, 0, 0.4),
                0 8px 24px rgba(247, 127, 0, 0.2);
            border-top: 1px solid rgba(255, 255, 255, 0.5);
            transition: all 0.2s ease;
        }

        .neo-button-primary:active {
            transform: translateY(2px);
            box-shadow: 
                inset 0 2px 4px rgba(0, 0, 0, 0.4),
                0 2px 4px rgba(247, 127, 0, 0.3);
        }

        .neo-button-secondary {
            background: #000000;
            border: 2px solid #0077B6;
            box-shadow: 
                inset 0 2px 4px rgba(0, 119, 182, 0.1),
                0 4px 12px rgba(0, 119, 182, 0.2);
            transition: all 0.2s ease;
        }

        .neo-button-secondary:active {
            transform: translateY(2px);
            background: rgba(0, 119, 182, 0.1);
            box-shadow: 
                inset 0 4px 8px rgba(0, 119, 182, 0.3),
                0 2px 4px rgba(0, 119, 182, 0.1);
        }

        .mascot-glow {
            filter: drop-shadow(0 0 40px rgba(247, 127, 0, 0.15));
        }
    </style>
</head>
<body class="h-screen w-full flex flex-col items-center justify-between overflow-hidden relative">
<!-- Background Ambient Glow -->
<div class="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
<div class="w-[600px] h-[600px] rounded-full bg-primary-container/10 blur-[100px] absolute top-[-10%] opacity-50"></div>
</div>
<!-- Top Section: Mascot & Branding -->
<div class="w-full h-[60%] flex flex-col items-center justify-end z-10 pb-8 px-margin-mobile">
<div class="w-64 h-64 md:w-80 md:h-80 relative mb-md mascot-glow flex items-center justify-center">
<!-- Using the specified 3D mascot image -->
<img alt="MARKIR 3D Mascot" class="w-full h-full object-contain drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_pkGmV9oSP96dYS4mW3CpqcH5FT02Mxcr1ol_xkc4shIyvybQP-Xwmi29Dqg1XKE6iCIgK_rcQYMclhbiBXo2j_hYHWFa1pT7_VgV258HgHe3pPreUj9cWPFcd1BwXDvzCEXI1nZimEpJ5WTxVLsXaX1dtF0UVpt4O-8UNWwmYw_54itzsx0rlx8tg2ahMBWKlVVfA2oO6q3NWsnNUTkXrmoA7_HotvcSQ3ZOvLT340yi9obVu5T-YDKqipo5oKNnXFr-Sq8enHzh"/>
</div>
<h1 class="font-display-lg text-display-lg text-[#0077B6] tracking-tight drop-shadow-[0_2px_4px_rgba(0,119,182,0.4)]">
            MARKIR
        </h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-sm text-center max-w-xs">
            Smart mobility &amp; parking solutions at your fingertips.
        </p>
</div>
<!-- Bottom Section: Actions -->
<div class="w-full max-w-md px-margin-mobile pb-12 z-10 flex flex-col gap-md">
<button class="w-full h-14 rounded-full neo-button-primary flex items-center justify-center text-white font-title-md text-title-md">
            Masuk Ke Akun
        </button>
<button class="w-full h-14 rounded-full neo-button-secondary flex items-center justify-center text-[#0077B6] font-title-md text-title-md">
            Daftar Akun Baru
        </button>
</div>
</body></html>
<!-- Login (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Login</title>
<!-- Material Symbols Outlined -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config -->
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface-container-low": "#f1f4f9",
                      "on-secondary-container": "#602e00",
                      "surface-container-lowest": "#ffffff",
                      "on-tertiary-fixed": "#2e1600",
                      "on-surface": "#181c20",
                      "tertiary-fixed": "#ffdcc0",
                      "secondary-container": "#ff850d",
                      "primary-fixed": "#cde5ff",
                      "on-background": "#181c20",
                      "secondary": "#954a00",
                      "surface-variant": "#e0e2e8",
                      "surface-tint": "#006399",
                      "outline": "#707881",
                      "secondary-fixed": "#ffdcc6",
                      "on-primary-fixed-variant": "#004b74",
                      "on-error": "#ffffff",
                      "surface-bright": "#f7f9ff",
                      "inverse-on-surface": "#eef1f6",
                      "on-surface-variant": "#404850",
                      "tertiary": "#864a00",
                      "primary-fixed-dim": "#94ccff",
                      "primary-container": "#0077b6",
                      "background": "#f7f9ff",
                      "surface-container-high": "#e6e8ee",
                      "on-tertiary": "#ffffff",
                      "error-container": "#ffdad6",
                      "on-primary-fixed": "#001d32",
                      "inverse-surface": "#2d3135",
                      "surface": "#f7f9ff",
                      "surface-container": "#ebeef4",
                      "outline-variant": "#bfc7d1",
                      "inverse-primary": "#94ccff",
                      "tertiary-container": "#a95f00",
                      "error": "#ba1a1a",
                      "on-secondary-fixed": "#301400",
                      "tertiary-fixed-dim": "#ffb877",
                      "surface-dim": "#d7dae0",
                      "on-secondary": "#ffffff",
                      "on-primary-container": "#f3f7ff",
                      "on-error-container": "#93000a",
                      "surface-container-highest": "#e0e2e8",
                      "primary": "#005d90",
                      "on-tertiary-container": "#fff6f1",
                      "on-secondary-fixed-variant": "#713700",
                      "on-primary": "#ffffff",
                      "secondary-fixed-dim": "#ffb784",
                      "on-tertiary-fixed-variant": "#6c3a00"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "container-padding": "24px",
                      "gutter": "16px",
                      "stack-md": "16px",
                      "stack-lg": "32px",
                      "unit": "8px",
                      "stack-sm": "8px"
              },
              "fontFamily": {
                      "label-md": [
                              "Inter"
                      ],
                      "title-lg": [
                              "Lexend"
                      ],
                      "display-lg-mobile": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "headline-md": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "body-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "label-md": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "title-lg": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "36px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "40px",
                              {
                                      "lineHeight": "48px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ]
              }
            }
          }
        }
    </script>
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 0,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        .material-symbols-outlined.filled {
          font-variation-settings:
          'FILL' 1,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        
        /* Neumorphic Input Shadows (Recessed) */
        .shadow-inset-neumorphic {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.05), inset -4px -4px 8px rgba(255, 255, 255, 0.8);
        }
        
        /* Claymorphic Button Effects */
        .btn-clay {
            box-shadow: 0 4px 0 rgba(0, 75, 116, 1), 0 8px 16px rgba(0, 93, 144, 0.3);
            transition: all 0.15s ease;
        }
        .btn-clay:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 rgba(0, 75, 116, 1), 0 4px 8px rgba(0, 93, 144, 0.3);
        }
    </style>
</head>
<body class="bg-surface-container-lowest min-h-screen flex items-center justify-center font-body-md text-on-surface antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<main class="w-full max-w-md mx-auto min-h-screen flex flex-col justify-center px-container-padding relative">
<!-- Background Tonal Shift (Subtle) -->
<div class="absolute inset-0 z-0 bg-gradient-to-b from-surface-bright to-surface-container-lowest opacity-50 pointer-events-none"></div>
<div class="relative z-10 w-full flex flex-col items-center">
<!-- Branding Header -->
<div class="flex flex-col items-center mb-stack-lg animate-fade-in-up">
<!-- Mascot Container (Claymorphic) -->
<div class="w-24 h-24 mb-stack-md rounded-[24px] bg-surface shadow-[8px_8px_20px_#D1D9E6,-8px_-8px_20px_#FFFFFF] flex items-center justify-center relative overflow-visible">
<img alt="MARKIR Guard Cone Mascot" class="w-28 h-28 object-contain scale-125 z-20 drop-shadow-xl" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">MARKIR</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-unit">Sistem Parkir Pintar &amp; Terpadu</p>
</div>
<!-- Login Form Container -->
<form class="w-full flex flex-col gap-stack-md" onsubmit="event.preventDefault();">
<!-- Input Group 1: Email/Phone -->
<div class="relative w-full group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
<span class="material-symbols-outlined">mail</span>
</div>
<input class="w-full bg-surface-bright rounded-xl border-none pl-12 pr-4 py-4 font-body-lg text-body-lg text-on-surface placeholder-outline-variant shadow-inset-neumorphic focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" id="username" placeholder="Email atau Nomor Telepon" required="" type="text"/>
</div>
<!-- Input Group 2: Password -->
<div class="relative w-full group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
<span class="material-symbols-outlined">lock</span>
</div>
<input class="w-full bg-surface-bright rounded-xl border-none pl-12 pr-12 py-4 font-body-lg text-body-lg text-on-surface placeholder-outline-variant shadow-inset-neumorphic focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" id="password" placeholder="Kata Sandi" required="" type="password"/>
<button class="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors cursor-pointer" onclick="togglePassword()" type="button">
<span class="material-symbols-outlined" id="visibility-icon">visibility</span>
</button>
</div>
<!-- Forgot Password Link -->
<div class="w-full flex justify-end">
<a class="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="#">Lupa Kata Sandi?</a>
</div>
<!-- Primary Action Button -->
<button class="w-full mt-stack-md bg-primary-container text-on-primary-container font-title-lg text-title-lg py-4 rounded-xl flex items-center justify-center gap-2 btn-clay" type="submit">
                    Login
                    <span class="material-symbols-outlined filled text-lg">arrow_forward</span>
</button>
</form>
<!-- Secondary Link / Sign Up -->
<div class="mt-stack-lg text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                    Belum punya akun? 
                    <a class="font-label-md text-label-md text-secondary-container hover:text-secondary font-semibold ml-1 transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-secondary-container after:bottom-[-2px] after:left-0 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left" href="#">
                        Daftar Akun
                    </a>
</p>
</div>
</div>
</main>
<script>
        function togglePassword() {
            const pwdInput = document.getElementById('password');
            const icon = document.getElementById('visibility-icon');
            
            if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                pwdInput.type = 'password';
                icon.textContent = 'visibility';
            }
        }
    </script>
</body></html>

<!-- Login (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Login</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed": "#001d32",
                        "surface": "#101418",
                        "inverse-surface": "#e0e2e8",
                        "error-container": "#93000a",
                        "on-secondary-fixed": "#301400",
                        "tertiary-fixed-dim": "#ffb877",
                        "tertiary-container": "#a95f00",
                        "error": "#ffb4ab",
                        "surface-container": "#1c2024",
                        "outline-variant": "#404850",
                        "inverse-primary": "#006399",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed-variant": "#713700",
                        "on-primary": "#003352",
                        "on-primary-container": "#f3f7ff",
                        "on-error-container": "#ffdad6",
                        "surface-dim": "#101418",
                        "on-secondary": "#502500",
                        "surface-container-highest": "#31353a",
                        "primary": "#94ccff",
                        "on-tertiary-container": "#fff6f1",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary": "#ffb784",
                        "tertiary-fixed": "#ffdcc0",
                        "secondary-container": "#f47d00",
                        "primary-fixed": "#cde5ff",
                        "on-background": "#e0e2e8",
                        "surface-variant": "#31353a",
                        "on-secondary-container": "#572900",
                        "surface-container-low": "#181c20",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed": "#2e1600",
                        "on-surface": "#e0e2e8",
                        "secondary-fixed": "#ffdcc6",
                        "on-primary-fixed-variant": "#004b74",
                        "on-error": "#690005",
                        "outline": "#8a919b",
                        "surface-tint": "#94ccff",
                        "tertiary": "#ffb877",
                        "primary-fixed-dim": "#94ccff",
                        "on-surface-variant": "#bfc7d1",
                        "primary-container": "#0077b6",
                        "background": "#000000", // Solid black as requested
                        "surface-bright": "#36393e",
                        "inverse-on-surface": "#2d3135",
                        "on-tertiary": "#4b2700",
                        "surface-container-high": "#272a2f"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "md": "24px",
                        "xl": "64px",
                        "sm": "12px",
                        "lg": "40px",
                        "gutter": "16px",
                        "margin-mobile": "20px",
                        "base": "8px",
                        "xs": "4px",
                        "margin-desktop": "48px"
                    },
                    "fontFamily": {
                        "label-caps": ["Lexend"],
                        "headline-lg": ["Lexend"],
                        "title-md": ["Lexend"],
                        "body-md": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .neumorphic-input {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.8), inset -2px -2px 6px rgba(255, 255, 255, 0.05);
        }
        .neumorphic-button {
            box-shadow: 4px 4px 10px #000000, -2px -2px 8px rgba(255, 255, 255, 0.05), inset 0px 1px 0px rgba(255,255,255,0.2);
        }
        .neumorphic-button:active {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.6), inset -2px -2px 6px rgba(255, 255, 255, 0.05);
            transform: scale(0.98);
        }
    </style>
</head>
<body class="bg-background text-on-surface min-h-screen flex flex-col font-body-md items-center justify-center p-margin-mobile antialiased">
<!-- Top AppBar Style Header for Branding (Suppressed actual Nav as per rules for Login intent) -->
<header class="w-full flex flex-col items-center justify-center mb-xl">
<div class="relative w-32 h-32 mb-md drop-shadow-[0_10px_20px_rgba(244,125,0,0.3)]">
<!-- Mascot Image -->
<img alt="MARKIR Mascot" class="w-full h-full object-contain drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg text-display-lg text-on-surface font-black tracking-tighter shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            MARKIR
        </h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-base text-center max-w-xs">
            Secure access to your mobility dashboard.
        </p>
</header>
<!-- Login Form Area -->
<main class="w-full max-w-sm">
<form class="flex flex-col gap-md">
<!-- Input 1: Email/Phone -->
<div class="relative flex flex-col gap-xs">
<label class="sr-only" for="identifier">Email atau Nomor Telepon</label>
<div class="relative flex items-center w-full h-14 bg-background rounded-xl overflow-hidden neumorphic-input border border-white/5 transition-all focus-within:border-primary-container/50">
<span class="material-symbols-outlined text-outline absolute left-sm z-10 pointer-events-none">mail</span>
<input class="w-full h-full bg-transparent text-on-surface font-body-lg pl-12 pr-sm outline-none placeholder:text-outline-variant focus:ring-0" id="identifier" name="identifier" placeholder="Email atau Nomor Telepon" type="text"/>
</div>
</div>
<!-- Input 2: Password -->
<div class="relative flex flex-col gap-xs">
<label class="sr-only" for="password">Kata Sandi</label>
<div class="relative flex items-center w-full h-14 bg-background rounded-xl overflow-hidden neumorphic-input border border-white/5 transition-all focus-within:border-primary-container/50">
<span class="material-symbols-outlined text-outline absolute left-sm z-10 pointer-events-none">lock</span>
<input class="w-full h-full bg-transparent text-on-surface font-body-lg pl-12 pr-12 outline-none placeholder:text-outline-variant focus:ring-0" id="password" name="password" placeholder="Kata Sandi" type="password"/>
<button aria-label="Toggle password visibility" class="absolute right-sm text-outline hover:text-on-surface transition-colors focus:outline-none" type="button">
<span class="material-symbols-outlined">visibility</span>
</button>
</div>
<div class="flex justify-end mt-xs">
<a class="text-secondary font-label-caps text-label-caps hover:text-secondary-fixed-dim transition-colors drop-shadow-[0_0_4px_rgba(244,125,0,0.3)]" href="#">Lupa Sandi?</a>
</div>
</div>
<!-- Primary Action -->
<button class="w-full h-14 mt-sm bg-primary-container text-on-primary-container font-headline-lg-mobile text-headline-lg-mobile rounded-xl flex items-center justify-center neumorphic-button transition-all" type="submit">
                Login
            </button>
</form>
<!-- Secondary Action -->
<div class="mt-lg flex justify-center items-center gap-xs font-body-md text-body-md text-on-surface-variant">
<span>Belum punya akun?</span>
<a class="text-primary hover:text-primary-fixed-dim font-title-md text-title-md transition-colors drop-shadow-[0_0_6px_rgba(148,204,255,0.4)]" href="#">Daftar Akun</a>
</div>
</main>
<!-- Suppressed TopAppBar and BottomNavBar as this is a transactional Login flow -->
</body></html>

<!-- Login - Focused Input State (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Login</title>
<!-- Material Symbols Outlined -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config -->
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface-container-low": "#f1f4f9",
                      "on-secondary-container": "#602e00",
                      "surface-container-lowest": "#ffffff",
                      "on-tertiary-fixed": "#2e1600",
                      "on-surface": "#181c20",
                      "tertiary-fixed": "#ffdcc0",
                      "secondary-container": "#ff850d",
                      "primary-fixed": "#cde5ff",
                      "on-background": "#181c20",
                      "secondary": "#954a00",
                      "surface-variant": "#e0e2e8",
                      "surface-tint": "#006399",
                      "outline": "#707881",
                      "secondary-fixed": "#ffdcc6",
                      "on-primary-fixed-variant": "#004b74",
                      "on-error": "#ffffff",
                      "surface-bright": "#f7f9ff",
                      "inverse-on-surface": "#eef1f6",
                      "on-surface-variant": "#404850",
                      "tertiary": "#864a00",
                      "primary-fixed-dim": "#94ccff",
                      "primary-container": "#0077b6",
                      "background": "#f7f9ff",
                      "surface-container-high": "#e6e8ee",
                      "on-tertiary": "#ffffff",
                      "error-container": "#ffdad6",
                      "on-primary-fixed": "#001d32",
                      "inverse-surface": "#2d3135",
                      "surface": "#f7f9ff",
                      "surface-container": "#ebeef4",
                      "outline-variant": "#bfc7d1",
                      "inverse-primary": "#94ccff",
                      "tertiary-container": "#a95f00",
                      "error": "#ba1a1a",
                      "on-secondary-fixed": "#301400",
                      "tertiary-fixed-dim": "#ffb877",
                      "surface-dim": "#d7dae0",
                      "on-secondary": "#ffffff",
                      "on-primary-container": "#f3f7ff",
                      "on-error-container": "#93000a",
                      "surface-container-highest": "#e0e2e8",
                      "primary": "#005d90",
                      "on-tertiary-container": "#fff6f1",
                      "on-secondary-fixed-variant": "#713700",
                      "on-primary": "#ffffff",
                      "secondary-fixed-dim": "#ffb784",
                      "on-tertiary-fixed-variant": "#6c3a00"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "container-padding": "24px",
                      "gutter": "16px",
                      "stack-md": "16px",
                      "stack-lg": "32px",
                      "unit": "8px",
                      "stack-sm": "8px"
              },
              "fontFamily": {
                      "label-md": [
                              "Inter"
                      ],
                      "title-lg": [
                              "Lexend"
                      ],
                      "display-lg-mobile": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "headline-md": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "body-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "label-md": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "title-lg": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "36px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "40px",
                              {
                                      "lineHeight": "48px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ]
              }
            }
          }
        }
    </script>
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 0,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        .material-symbols-outlined.filled {
          font-variation-settings:
          'FILL' 1,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        
        /* Neumorphic Input Shadows (Recessed) */
        .shadow-inset-neumorphic {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.05), inset -4px -4px 8px rgba(255, 255, 255, 0.8);
        }
        
        /* Claymorphic Button Effects */
        .btn-clay {
            box-shadow: 0 4px 0 rgba(0, 75, 116, 1), 0 8px 16px rgba(0, 93, 144, 0.3);
            transition: all 0.15s ease;
        }
        .btn-clay:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 rgba(0, 75, 116, 1), 0 4px 8px rgba(0, 93, 144, 0.3);
        }
    </style>
<style>\n        .focused-state {\n            outline: none !important;\n            box-shadow: 0 0 15px rgba(0, 119, 182, 0.4), inset 4px 4px 8px rgba(0, 0, 0, 0.05), inset -4px -4px 8px rgba(255, 255, 255, 0.8) !important;\n            border: 2px solid #0077B6 !important;\n            transform: translateY(-2px);\n            transition: all 0.3s ease;\n        }\n        .cursor-sim {\n            display: inline-block;\n            width: 2px;\n            height: 20px;\n            background-color: #0077B6;\n            animation: blink 1s step-end infinite;\n            position: absolute;\n            left: 48px;\n            top: 50%;\n            transform: translateY(-50%);\n            pointer-events: none;\n        }\n        @keyframes blink {\n            from, to { opacity: 1; }\n            50% { opacity: 0; }\n        }\n    </style></head>
<body class="bg-surface-container-lowest min-h-screen flex items-center justify-center font-body-md text-on-surface antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<main class="w-full max-w-md mx-auto min-h-screen flex flex-col justify-center px-container-padding relative">
<!-- Background Tonal Shift (Subtle) -->
<div class="absolute inset-0 z-0 bg-gradient-to-b from-surface-bright to-surface-container-lowest opacity-50 pointer-events-none"></div>
<div class="relative z-10 w-full flex flex-col items-center">
<!-- Branding Header -->
<div class="flex flex-col items-center mb-stack-lg animate-fade-in-up">
<!-- Mascot Container (Claymorphic) -->
<div class="w-24 h-24 mb-stack-md rounded-[24px] bg-surface shadow-[8px_8px_20px_#D1D9E6,-8px_-8px_20px_#FFFFFF] flex items-center justify-center relative overflow-visible">
<img alt="MARKIR Guard Cone Mascot" class="w-28 h-28 object-contain scale-125 z-20 drop-shadow-xl" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">MARKIR</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-unit">Sistem Parkir Pintar &amp; Terpadu</p>
</div>
<!-- Login Form Container -->
<form class="w-full flex flex-col gap-stack-md" onsubmit="event.preventDefault();">
<!-- Input Group 1: Email/Phone -->
<div class="relative w-full group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors text-primary">
<span class="material-symbols-outlined">mail</span>
</div>
<input class="w-full bg-surface-bright rounded-xl border-none pl-12 pr-4 py-4 font-body-lg text-body-lg text-on-surface placeholder-outline-variant shadow-inset-neumorphic focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all focused-state" id="username" placeholder="" required="" type="text"/><div class='\"cursor-sim\"'></div>
</div>
<!-- Input Group 2: Password -->
<div class="relative w-full group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
<span class="material-symbols-outlined">lock</span>
</div>
<input class="w-full bg-surface-bright rounded-xl border-none pl-12 pr-12 py-4 font-body-lg text-body-lg text-on-surface placeholder-outline-variant shadow-inset-neumorphic focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" id="password" placeholder="Kata Sandi" required="" type="password"/>
<button class="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors cursor-pointer" onclick="togglePassword()" type="button">
<span class="material-symbols-outlined" id="visibility-icon">visibility</span>
</button>
</div>
<!-- Forgot Password Link -->
<div class="w-full flex justify-end">
<a class="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="#">Lupa Kata Sandi?</a>
</div>
<!-- Primary Action Button -->
<button class="w-full mt-stack-md bg-primary-container text-on-primary-container font-title-lg text-title-lg py-4 rounded-xl flex items-center justify-center gap-2 btn-clay" type="submit">
                    Login
                    <span class="material-symbols-outlined filled text-lg">arrow_forward</span>
</button>
</form>
<!-- Secondary Link / Sign Up -->
<div class="mt-stack-lg text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                    Belum punya akun? 
                    <a class="font-label-md text-label-md text-secondary-container hover:text-secondary font-semibold ml-1 transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-secondary-container after:bottom-[-2px] after:left-0 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left" href="#">
                        Daftar Akun
                    </a>
</p>
</div>
</div>
</main>
<script>
        function togglePassword() {
            const pwdInput = document.getElementById('password');
            const icon = document.getElementById('visibility-icon');
            
            if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                pwdInput.type = 'password';
                icon.textContent = 'visibility';
            }
        }
    </script>
</body></html>

<!-- Login - Error State (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Login</title>
<!-- Material Symbols Outlined -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config -->
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface-container-low": "#f1f4f9",
                      "on-secondary-container": "#602e00",
                      "surface-container-lowest": "#ffffff",
                      "on-tertiary-fixed": "#2e1600",
                      "on-surface": "#181c20",
                      "tertiary-fixed": "#ffdcc0",
                      "secondary-container": "#ff850d",
                      "primary-fixed": "#cde5ff",
                      "on-background": "#181c20",
                      "secondary": "#954a00",
                      "surface-variant": "#e0e2e8",
                      "surface-tint": "#006399",
                      "outline": "#707881",
                      "secondary-fixed": "#ffdcc6",
                      "on-primary-fixed-variant": "#004b74",
                      "on-error": "#ffffff",
                      "surface-bright": "#f7f9ff",
                      "inverse-on-surface": "#eef1f6",
                      "on-surface-variant": "#404850",
                      "tertiary": "#864a00",
                      "primary-fixed-dim": "#94ccff",
                      "primary-container": "#0077b6",
                      "background": "#f7f9ff",
                      "surface-container-high": "#e6e8ee",
                      "on-tertiary": "#ffffff",
                      "error-container": "#ffdad6",
                      "on-primary-fixed": "#001d32",
                      "inverse-surface": "#2d3135",
                      "surface": "#f7f9ff",
                      "surface-container": "#ebeef4",
                      "outline-variant": "#bfc7d1",
                      "inverse-primary": "#94ccff",
                      "tertiary-container": "#a95f00",
                      "error": "#ba1a1a",
                      "on-secondary-fixed": "#301400",
                      "tertiary-fixed-dim": "#ffb877",
                      "surface-dim": "#d7dae0",
                      "on-secondary": "#ffffff",
                      "on-primary-container": "#f3f7ff",
                      "on-error-container": "#93000a",
                      "surface-container-highest": "#e0e2e8",
                      "primary": "#005d90",
                      "on-tertiary-container": "#fff6f1",
                      "on-secondary-fixed-variant": "#713700",
                      "on-primary": "#ffffff",
                      "secondary-fixed-dim": "#ffb784",
                      "on-tertiary-fixed-variant": "#6c3a00"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "container-padding": "24px",
                      "gutter": "16px",
                      "stack-md": "16px",
                      "stack-lg": "32px",
                      "unit": "8px",
                      "stack-sm": "8px"
              },
              "fontFamily": {
                      "label-md": [
                              "Inter"
                      ],
                      "title-lg": [
                              "Lexend"
                      ],
                      "display-lg-mobile": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "headline-md": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "body-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "label-md": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "title-lg": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "36px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "40px",
                              {
                                      "lineHeight": "48px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ]
              }
            }
          }
        }
    </script>
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 0,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        .material-symbols-outlined.filled {
          font-variation-settings:
          'FILL' 1,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        
        /* Neumorphic Input Shadows (Recessed) */
        .shadow-inset-neumorphic {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.05), inset -4px -4px 8px rgba(255, 255, 255, 0.8);
        }
        
        /* Claymorphic Button Effects */
        .btn-clay {
            box-shadow: 0 4px 0 rgba(0, 75, 116, 1), 0 8px 16px rgba(0, 93, 144, 0.3);
            transition: all 0.15s ease;
        }
        .btn-clay:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 rgba(0, 75, 116, 1), 0 4px 8px rgba(0, 93, 144, 0.3);
        }
    </style>
</head>
<body class="bg-surface-container-lowest min-h-screen flex items-center justify-center font-body-md text-on-surface antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<main class="w-full max-w-md mx-auto min-h-screen flex flex-col justify-center px-container-padding relative">
<!-- Background Tonal Shift (Subtle) -->
<div class="absolute inset-0 z-0 bg-gradient-to-b from-surface-bright to-surface-container-lowest opacity-50 pointer-events-none"></div>
<div class="relative z-10 w-full flex flex-col items-center">
<!-- Branding Header -->
<div class="flex flex-col items-center mb-stack-lg animate-fade-in-up">
<!-- Mascot Container (Claymorphic) -->
<div class="w-24 h-24 mb-stack-md rounded-[24px] bg-surface shadow-[8px_8px_20px_#D1D9E6,-8px_-8px_20px_#FFFFFF] flex items-center justify-center relative overflow-visible">
<img alt="MARKIR Guard Cone Mascot" class="w-28 h-28 object-contain scale-125 z-20 drop-shadow-xl" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">MARKIR</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-unit">Sistem Parkir Pintar &amp; Terpadu</p>
</div>
<!-- Login Form Container -->
<form class="w-full flex flex-col gap-stack-md" onsubmit="event.preventDefault();">
<!-- Input Group 1: Email/Phone -->
<div class="relative w-full group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
<span class="material-symbols-outlined">mail</span>
</div>
<input class="w-full bg-surface-bright rounded-xl border-none pl-12 pr-4 py-4 font-body-lg text-body-lg text-on-surface placeholder-outline-variant shadow-inset-neumorphic focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" id="username" placeholder="Email atau Nomor Telepon" required="" type="text"/>
</div>
<!-- Input Group 2: Password -->
<div class="relative w-full group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
<span class="material-symbols-outlined">lock</span>
</div>
<input class="w-full bg-surface-bright rounded-xl border-none pl-12 pr-12 py-4 font-body-lg text-body-lg text-on-surface placeholder-outline-variant shadow-inset-neumorphic focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all ring-2 ring-error" id="password" placeholder="Kata Sandi" required="" type="password"/>
<button class="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors cursor-pointer" onclick="togglePassword()" type="button">
<span class="material-symbols-outlined" id="visibility-icon">visibility</span>
</button>
</div><div class="flex items-center gap-1.5 mt-1.5 text-error animate-shake"><span class="material-symbols-outlined filled !text-[14px]">warning</span><p class="font-label-md text-label-md leading-none">Kata sandi yang Anda masukkan salah. Silakan coba lagi</p></div>
<!-- Forgot Password Link -->
<div class="w-full flex justify-end">
<a class="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="#">Lupa Kata Sandi?</a>
</div>
<!-- Primary Action Button -->
<button class="w-full mt-stack-md font-title-lg text-title-lg py-4 rounded-xl flex items-center justify-center gap-2 btn-clay" style="background-color: #4A90B2; color: #E0E2E8;" type="submit">
                    Login
                    <span class="material-symbols-outlined filled text-lg">arrow_forward</span>
</button>
</form>
<!-- Secondary Link / Sign Up -->
<div class="mt-stack-lg text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                    Belum punya akun? 
                    <a class="font-label-md text-label-md text-secondary-container hover:text-secondary font-semibold ml-1 transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-secondary-container after:bottom-[-2px] after:left-0 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left" href="#">
                        Daftar Akun
                    </a>
</p>
</div>
</div>
</main>
<script>
        function togglePassword() {
            const pwdInput = document.getElementById('password');
            const icon = document.getElementById('visibility-icon');
            
            if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                pwdInput.type = 'password';
                icon.textContent = 'visibility';
            }
        }
    </script>
</body></html>

<!-- Login - Error State (Dark) v2 -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Error Login</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-container-lowest": "#0b0f12",
                        "on-secondary-container": "#572900",
                        "primary": "#94ccff",
                        "surface-container": "#1c2024",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "tertiary": "#ffb877",
                        "inverse-on-surface": "#2d3135",
                        "tertiary-container": "#a95f00",
                        "surface-dim": "#101418",
                        "tertiary-fixed": "#ffdcc0",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-highest": "#31353a",
                        "on-primary": "#003352",
                        "on-error-container": "#ffdad6",
                        "surface-container-high": "#272a2f",
                        "error-container": "#93000a",
                        "surface-bright": "#36393e",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#690005",
                        "surface-variant": "#31353a",
                        "on-primary-container": "#f3f7ff",
                        "secondary": "#ffb784",
                        "error": "#ffb4ab",
                        "background": "#101418",
                        "surface-container-low": "#181c20",
                        "on-background": "#e0e2e8",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "inverse-primary": "#006399",
                        "primary-fixed": "#cde5ff",
                        "tertiary-fixed-dim": "#ffb877",
                        "outline-variant": "#404850",
                        "secondary-container": "#f47d00",
                        "surface": "#101418",
                        "on-primary-fixed-variant": "#004b74",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary-fixed": "#2e1600",
                        "on-surface-variant": "#bfc7d1",
                        "on-tertiary-container": "#fff6f1",
                        "on-secondary": "#502500",
                        "outline": "#8a919b",
                        "on-primary-fixed": "#001d32",
                        "surface-tint": "#94ccff",
                        "primary-container": "#0077b6",
                        "on-tertiary": "#4b2700",
                        "on-surface": "#e0e2e8",
                        "inverse-surface": "#e0e2e8"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "sm": "12px",
                        "md": "24px",
                        "margin-mobile": "20px",
                        "margin-desktop": "48px",
                        "xl": "64px",
                        "gutter": "16px",
                        "base": "8px",
                        "xs": "4px",
                        "lg": "40px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "headline-lg": ["Lexend"],
                        "title-md": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "body-md": ["Lexend"],
                        "body-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Dark Neumorphism / Claymorphism custom utilities */
        body { background-color: #000000; } /* Forced solid black per requirements */
        
        .neumorphic-inset {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.8), inset -4px -4px 8px rgba(255,255,255,0.05);
            background-color: #0b0f12; /* slightly off-black for the well */
        }
        
        .neumorphic-raised {
            box-shadow: 6px 6px 12px rgba(0,0,0,0.6), -4px -4px 10px rgba(255,255,255,0.05);
            border-top: 1px solid rgba(255,255,255,0.1);
        }
        
        .error-glow {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.8), inset -4px -4px 8px rgba(255,255,255,0.05), 0 0 15px rgba(239, 68, 68, 0.4);
            border: 1px solid #EF4444;
        }
        
        .clay-btn-primary {
            background-color: #004b74; /* Desaturated marine blue */
            box-shadow: inset 0 2px 0 rgba(255,255,255,0.2), 4px 4px 10px rgba(0,0,0,0.5), -2px -2px 6px rgba(255,255,255,0.05);
            border-top: 1px solid rgba(255,255,255,0.1);
            transition: all 0.2s ease;
        }
        
        .clay-btn-primary:active {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.6), inset -2px -2px 4px rgba(255,255,255,0.05);
            transform: translateY(2px);
        }
    </style>
</head>
<body class="text-on-background flex flex-col min-h-screen px-margin-mobile antialiased">
<!-- Intent: Transactional (Login) -> Nav shell completely suppressed -->
<!-- Header / Mascot -->
<header class="flex flex-col items-center justify-center pt-xl pb-md">
<div class="relative w-32 h-32 mb-sm">
<!-- Secondary glow behind mascot -->
<div class="absolute inset-0 bg-secondary-container rounded-full blur-[40px] opacity-20"></div>
<img alt="MARKIR mascot" class="relative z-10 w-full h-full object-contain drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-primary-fixed-dim tracking-tight">MARKIR</h1>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow flex flex-col w-full max-w-md mx-auto">
<form class="flex flex-col gap-md w-full">
<!-- Email Input (Normal State) -->
<div class="flex flex-col gap-base">
<label class="font-body-md text-body-md text-on-surface-variant ml-xs" for="email">Nomor Telepon atau Email</label>
<div class="relative w-full">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">person</span>
<input class="w-full h-[56px] pl-[48px] pr-4 rounded-xl neumorphic-inset text-on-background font-body-lg text-body-lg focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all border-none" id="email" type="text" value="user@example.com"/>
</div>
</div>
<!-- Password Input (Error State) -->
<div class="flex flex-col gap-base">
<label class="font-body-md text-body-md text-on-surface-variant ml-xs" for="password">Kata Sandi</label>
<div class="relative w-full">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-error">lock</span>
<!-- Error Glow Class Applied -->
<input class="w-full h-[56px] pl-[48px] pr-[48px] rounded-xl error-glow text-on-background font-body-lg text-body-lg focus:outline-none transition-all" id="password" type="password" value="••••••••"/>
<button class="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-background transition-colors" type="button">
<span class="material-symbols-outlined">visibility_off</span>
</button>
</div>
<!-- Error Message -->
<div class="flex items-center gap-2 mt-1 ml-xs text-[#ffdad6]">
<span class="material-symbols-outlined text-[#EF4444] text-[16px]" style="font-variation-settings: 'FILL' 1;">warning</span>
<p class="font-body-md text-body-md text-[#ffdad6]">Kata sandi yang Anda masukkan salah. Silakan coba lagi</p>
</div>
</div>
<!-- Forgot Password Link -->
<div class="flex justify-end mt-xs mb-sm">
<a class="font-body-md text-body-md text-primary-fixed-dim hover:text-primary transition-colors" href="#">Lupa Kata Sandi?</a>
</div>
<!-- Primary Action Button -->
<button class="w-full h-[60px] rounded-xl clay-btn-primary font-title-md text-title-md text-on-primary-container flex items-center justify-center gap-2 mt-xs" type="submit">
                Login
                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">arrow_forward</span>
</button>
</form>
</main>
<!-- Footer Action -->
<footer class="py-lg flex justify-center items-center">
<p class="font-body-md text-body-md text-on-surface-variant">
            Belum punya akun? 
            <a class="text-tertiary-fixed-dim font-title-md text-title-md ml-1 hover:text-tertiary transition-colors" href="#">Daftar Akun</a>
</p>
</footer>
</body></html>

<!-- Login - Error State (Light) v2 -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Login Error</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-surface": "#181c20",
                        "surface-tint": "#006399",
                        "primary-container": "#0077b6",
                        "on-tertiary": "#ffffff",
                        "inverse-surface": "#2d3135",
                        "on-tertiary-container": "#fff6f1",
                        "on-secondary": "#ffffff",
                        "on-surface-variant": "#404850",
                        "on-primary-fixed": "#001d32",
                        "outline": "#707881",
                        "surface": "#f7f9ff",
                        "on-primary-fixed-variant": "#004b74",
                        "secondary-container": "#ff850d",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary-fixed": "#2e1600",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "inverse-primary": "#94ccff",
                        "tertiary-fixed-dim": "#ffb877",
                        "outline-variant": "#bfc7d1",
                        "primary-fixed": "#cde5ff",
                        "error": "#ba1a1a",
                        "background": "#f7f9ff",
                        "on-primary-container": "#f3f7ff",
                        "secondary": "#954a00",
                        "surface-container-low": "#f1f4f9",
                        "on-background": "#181c20",
                        "on-error": "#ffffff",
                        "surface-bright": "#f7f9ff",
                        "primary-fixed-dim": "#94ccff",
                        "surface-variant": "#e0e2e8",
                        "surface-container-high": "#e6e8ee",
                        "error-container": "#ffdad6",
                        "surface-container": "#ebeef4",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "tertiary": "#864a00",
                        "inverse-on-surface": "#eef1f6",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary-container": "#602e00",
                        "primary": "#005d90",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-highest": "#e0e2e8",
                        "on-primary": "#ffffff",
                        "on-error-container": "#93000a",
                        "tertiary-container": "#a95f00",
                        "surface-dim": "#d7dae0",
                        "tertiary-fixed": "#ffdcc0"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px",
                        "2xl": "1rem",
                        "3xl": "1.5rem"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-md": "16px",
                        "gutter": "16px",
                        "stack-sm": "8px",
                        "stack-lg": "32px",
                        "container-padding": "24px"
                    },
                    "fontFamily": {
                        "title-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "display-lg-mobile": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    },
                    boxShadow: {
                        'neo-inset': 'inset 4px 4px 8px rgba(209, 217, 230, 0.5), inset -4px -4px 8px rgba(255, 255, 255, 0.8)',
                        'neo-outset': '6px 6px 12px rgba(209, 217, 230, 0.6), -6px -6px 12px rgba(255, 255, 255, 0.9)',
                        'clay-primary': 'inset 0px -4px 0px rgba(0, 0, 0, 0.2), 0px 4px 10px rgba(0, 93, 144, 0.3)',
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #ffffff; /* Override theme background for requested pure white */
            -webkit-font-smoothing: antialiased;
        }
        /* Custom Input styling for neo-skeuomorphic feel */
        .neo-input {
            background: #f8fafd;
            border: 1px solid transparent;
            box-shadow: inset 3px 3px 6px #e0e5ed, inset -3px -3px 6px #ffffff;
            transition: all 0.2s ease-in-out;
        }
        .neo-input:focus {
            outline: none;
            border-color: #005d90;
            box-shadow: inset 4px 4px 8px #d1d9e6, inset -4px -4px 8px #ffffff;
        }
        .neo-input.error-state {
            border-color: #ef4444; /* Force red outline as requested */
            box-shadow: inset 3px 3px 6px #fbcfe8, inset -3px -3px 6px #ffffff, 0 0 0 1px #ef4444;
        }
        /* Claymorphic Button */
        .clay-btn {
            background: #006b9e; /* Slightly desaturated marine blue */
            box-shadow: inset 0px -4px 0px rgba(0, 0, 0, 0.2), inset 0px 4px 4px rgba(255, 255, 255, 0.2), 0px 8px 15px rgba(0, 107, 158, 0.2);
            transition: transform 0.1s, box-shadow 0.1s;
        }
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: inset 0px -2px 0px rgba(0, 0, 0, 0.2), inset 0px 2px 2px rgba(255, 255, 255, 0.2), 0px 4px 8px rgba(0, 107, 158, 0.2);
        }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center font-body-md text-on-surface p-container-padding">
<div class="w-full max-w-sm flex flex-col items-center">
<!-- Header & Mascot -->
<div class="mb-stack-lg flex flex-col items-center">
<div class="w-24 h-24 mb-stack-md rounded-full shadow-neo-outset p-2 bg-surface-bright flex items-center justify-center relative overflow-hidden">
<img alt="MARKIR Mascot" class="w-full h-full object-cover mix-blend-multiply" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tighter">MARKIR</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-1 text-center">Masuk ke akun Anda untuk memulai parkir.</p>
</div>
<!-- Login Form -->
<form class="w-full flex flex-col gap-stack-md">
<!-- Email Input (Normal State) -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-md text-label-md text-on-surface-variant px-1" for="email">Email atau Nomor Telepon</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" style="font-variation-settings: 'FILL' 0;">person</span>
<input class="neo-input w-full rounded-xl py-3 pl-10 pr-4 font-body-md text-body-md text-on-surface" id="email" placeholder="Masukkan email" type="text" value="budi.santoso@example.com"/>
</div>
</div>
<!-- Password Input (Error State) -->
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md text-on-surface-variant px-1" for="password">Kata Sandi</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-error" style="font-variation-settings: 'FILL' 0;">lock</span>
<input class="neo-input error-state w-full rounded-xl py-3 pl-10 pr-10 font-body-md text-body-md text-on-surface" id="password" placeholder="Masukkan kata sandi" type="password" value="••••••••"/>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant cursor-pointer hover:text-on-surface" style="font-variation-settings: 'FILL' 0;">visibility_off</span>
</div>
<!-- Error Message -->
<div class="flex items-center gap-1 mt-1 px-1">
<span class="material-symbols-outlined text-error text-[14px]" style="font-variation-settings: 'FILL' 1;">warning</span>
<p class="font-label-md text-[11px] text-[#ef4444] font-medium leading-tight">Kata sandi yang Anda masukkan salah. Silakan coba lagi</p>
</div>
</div>
<div class="flex justify-end px-1 mt-1 mb-2">
<a class="font-label-md text-label-md text-primary hover:underline" href="#">Lupa Kata Sandi?</a>
</div>
<!-- Submit Button -->
<button class="clay-btn w-full rounded-xl py-4 font-title-lg text-title-lg text-on-primary flex items-center justify-center mt-2" type="button">
                Login
            </button>
</form>
<!-- Footer -->
<div class="mt-stack-lg flex items-center justify-center gap-2">
<span class="font-body-md text-body-md text-on-surface-variant">Belum punya akun?</span>
<a class="font-title-lg text-[14px] leading-[20px] text-primary hover:underline" href="#">Daftar Akun</a>
</div>
</div>
</body></html>

<!-- Login - Loading Overlay (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Memverifikasi Kredensial...</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-secondary": "#ffffff",
                      "on-secondary-fixed-variant": "#713700",
                      "primary-container": "#0077b6",
                      "tertiary-container": "#a95f00",
                      "on-surface-variant": "#404850",
                      "on-surface": "#181c20",
                      "surface": "#f7f9ff",
                      "primary-fixed-dim": "#94ccff",
                      "on-tertiary-container": "#fff6f1",
                      "primary-fixed": "#cde5ff",
                      "outline-variant": "#bfc7d1",
                      "outline": "#707881",
                      "on-secondary-container": "#602e00",
                      "error": "#ba1a1a",
                      "surface-bright": "#f7f9ff",
                      "secondary-fixed": "#ffdcc6",
                      "on-primary-fixed": "#001d32",
                      "on-tertiary-fixed": "#2e1600",
                      "surface-container": "#ebeef4",
                      "secondary": "#954a00",
                      "on-primary": "#ffffff",
                      "surface-variant": "#e0e2e8",
                      "inverse-surface": "#2d3135",
                      "on-tertiary": "#ffffff",
                      "on-primary-fixed-variant": "#004b74",
                      "surface-container-lowest": "#ffffff",
                      "on-error": "#ffffff",
                      "error-container": "#ffdad6",
                      "surface-container-high": "#e6e8ee",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-secondary-fixed": "#301400",
                      "surface-tint": "#006399",
                      "primary": "#005d90",
                      "secondary-container": "#ff850d",
                      "surface-dim": "#d7dae0",
                      "tertiary-fixed": "#ffdcc0",
                      "surface-container-highest": "#e0e2e8",
                      "inverse-on-surface": "#eef1f6",
                      "surface-container-low": "#f1f4f9",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "on-primary-container": "#f3f7ff",
                      "background": "#f7f9ff",
                      "on-background": "#181c20",
                      "inverse-primary": "#94ccff",
                      "tertiary": "#864a00",
                      "on-error-container": "#93000a",
                      "secondary-fixed-dim": "#ffb784"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "stack-sm": "8px",
                      "container-padding": "24px",
                      "gutter": "16px",
                      "stack-md": "16px",
                      "unit": "8px",
                      "stack-lg": "32px"
              },
              "fontFamily": {
                      "title-lg": [
                              "Lexend"
                      ],
                      "headline-md": [
                              "Lexend"
                      ],
                      "display-lg-mobile": [
                              "Lexend"
                      ],
                      "label-md": [
                              "Inter"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "body-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "title-lg": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "36px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "label-md": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "display-lg": [
                              "40px",
                              {
                                      "lineHeight": "48px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }

        .neumorphic-inset {
            box-shadow: inset 4px 4px 8px #D1D9E6, inset -4px -4px 8px #FFFFFF;
        }

        .clay-button {
            box-shadow: inset -2px -4px 8px rgba(0,0,0,0.1), inset 2px 4px 8px rgba(255,255,255,0.3), 0 4px 10px rgba(0, 119, 182, 0.3);
            border-bottom: 4px solid #005d90;
        }

        .clay-button:active {
            transform: translateY(2px);
            border-bottom-width: 2px;
            box-shadow: inset -1px -2px 4px rgba(0,0,0,0.1), inset 1px 2px 4px rgba(255,255,255,0.3), 0 2px 5px rgba(0, 119, 182, 0.3);
        }

        /* Spinner Animation */
        @keyframes spin-gradient {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .spinner-ring {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: conic-gradient(from 0deg, #F77F00, #0077B6, #F77F00);
            padding: 4px;
            animation: spin-gradient 1.5s linear infinite;
        }

        .spinner-inner {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.9);
            box-shadow: inset 2px 2px 5px rgba(0,0,0,0.1), inset -2px -2px 5px rgba(255,255,255,0.8);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface text-on-surface font-body-md min-h-screen relative overflow-hidden select-none">
<!-- Background App Content (Blurred) -->
<div class="absolute inset-0 z-0 filter blur-md brightness-75 transition-all duration-500 flex flex-col pointer-events-none">
<!-- Mock Header -->
<header class="w-full px-container-padding py-stack-lg flex flex-col items-center justify-center">
<div class="w-24 h-24 mb-stack-md rounded-2xl bg-surface-container-high neumorphic-card flex items-center justify-center relative overflow-hidden">
<img alt="3D Orange Traffic Cone Mascot" class="w-20 h-20 object-contain drop-shadow-xl" data-alt="A highly detailed 3D render of a glossy orange traffic cone character with small friendly eyes, rendered in a bright, modern lighting setup. The cone is smooth and tactile, resembling premium vinyl toy design. The background is a clean white studio environment. The overall aesthetic is friendly, high-tech, and approachable, fitting a modern parking application." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYkRDzfzlDkxx9zqE4eO-s_dDeGAVuBAjmewNNKfZOLluVd9i8wOvb1Yp6jm2pn74Z9Lim6ZbQ2sUm6NTW_A7ftZ5u8CXk2cZ8tkr__raQYQE6Dmsi8RJSx72a3G2Xe-dcSl4CmkPZJw-i68nbMTU8zyNBeov-WrxT3VMC8xmFRX2MdHOQ7T20qIQJsgjb2k9l6teeyXXCbPxoXDpiMcvvif_2RN5OszV_MWxroJB6IYTG_W2ZWts_m4zpv88wkQA3FpFzPPElMvRB"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">MARKIR</h1>
<p class="font-body-md text-on-surface-variant mt-stack-sm">Selamat datang kembali</p>
</header>
<!-- Mock Login Form -->
<main class="flex-1 px-container-padding flex flex-col gap-stack-md w-full max-w-md mx-auto mt-stack-lg">
<div class="flex flex-col gap-stack-sm">
<label class="font-label-md text-label-md text-on-surface-variant">Nomor Handphone</label>
<div class="h-14 w-full bg-surface-container-low rounded-xl neumorphic-inset flex items-center px-gutter">
<span class="material-symbols-outlined text-outline mr-gutter">call</span>
<div class="h-4 w-32 bg-outline-variant rounded animate-pulse"></div>
</div>
</div>
<div class="flex flex-col gap-stack-sm mt-stack-sm">
<label class="font-label-md text-label-md text-on-surface-variant">PIN Keamanan</label>
<div class="h-14 w-full bg-surface-container-low rounded-xl neumorphic-inset flex items-center px-gutter">
<span class="material-symbols-outlined text-outline mr-gutter">lock</span>
<div class="flex gap-2">
<div class="h-3 w-3 rounded-full bg-outline-variant"></div>
<div class="h-3 w-3 rounded-full bg-outline-variant"></div>
<div class="h-3 w-3 rounded-full bg-outline-variant"></div>
<div class="h-3 w-3 rounded-full bg-outline-variant"></div>
</div>
</div>
</div>
<div class="mt-stack-lg h-14 w-full bg-primary rounded-xl flex items-center justify-center">
<span class="font-title-lg text-title-lg text-on-primary">Masuk</span>
</div>
</main>
</div>
<!-- Frosted Glass Overlay & Loading State -->
<div class="absolute inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-md">
<!-- Modal Container -->
<div class="w-64 h-64 bg-surface/80 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.1),inset_0_2px_4px_rgba(255,255,255,0.5)] border border-white/50 flex flex-col items-center justify-center gap-stack-md transform scale-100 transition-transform duration-300">
<!-- 3D Spinner -->
<div class="relative">
<div class="spinner-ring shadow-[0_10px_20px_rgba(0,119,182,0.2)]">
<div class="spinner-inner"></div>
</div>
<!-- Inner Mascot (Optional small visual anchor) -->
<div class="absolute inset-0 flex items-center justify-center pointer-events-none">
<span class="material-symbols-outlined text-primary text-3xl opacity-50" style="font-variation-settings: 'FILL' 1;">
                        local_parking
                    </span>
</div>
</div>
<!-- Loading Text -->
<div class="flex flex-col items-center gap-unit">
<h2 class="font-title-lg text-title-lg text-on-surface text-center">Memverifikasi<br/>Kredensial...</h2>
<div class="flex gap-1 mt-1">
<div class="w-1.5 h-1.5 rounded-full bg-secondary-container animate-bounce" style="animation-delay: 0s;"></div>
<div class="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style="animation-delay: 0.15s;"></div>
<div class="w-1.5 h-1.5 rounded-full bg-secondary-container animate-bounce" style="animation-delay: 0.3s;"></div>
</div>
</div>
</div>
</div>
</body></html>

<!-- Login - Loading Overlay (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Verifying</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-secondary-container": "#572900",
                      "outline": "#8a919b",
                      "surface-bright": "#36393e",
                      "secondary-fixed": "#ffdcc6",
                      "error": "#ffb4ab",
                      "on-primary-fixed": "#001d32",
                      "on-tertiary-fixed": "#2e1600",
                      "surface-container": "#1c2024",
                      "secondary": "#ffb784",
                      "on-secondary": "#502500",
                      "primary-container": "#0077b6",
                      "on-secondary-fixed-variant": "#713700",
                      "tertiary-container": "#a95f00",
                      "surface": "#101418",
                      "primary-fixed-dim": "#94ccff",
                      "on-surface-variant": "#bfc7d1",
                      "on-surface": "#e0e2e8",
                      "on-tertiary-container": "#fff6f1",
                      "primary-fixed": "#cde5ff",
                      "outline-variant": "#404850",
                      "primary": "#94ccff",
                      "surface-tint": "#94ccff",
                      "secondary-container": "#f47d00",
                      "surface-dim": "#101418",
                      "inverse-on-surface": "#2d3135",
                      "tertiary-fixed": "#ffdcc0",
                      "surface-container-highest": "#31353a",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "on-primary-container": "#f3f7ff",
                      "background": "#101418",
                      "surface-container-low": "#181c20",
                      "on-background": "#e0e2e8",
                      "inverse-primary": "#006399",
                      "tertiary": "#ffb877",
                      "on-error-container": "#ffdad6",
                      "secondary-fixed-dim": "#ffb784",
                      "surface-variant": "#31353a",
                      "on-primary": "#003352",
                      "inverse-surface": "#e0e2e8",
                      "on-tertiary": "#4b2700",
                      "surface-container-lowest": "#0b0f12",
                      "on-error": "#690005",
                      "error-container": "#93000a",
                      "on-primary-fixed-variant": "#004b74",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-secondary-fixed": "#301400",
                      "surface-container-high": "#272a2f"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-desktop": "48px",
                      "base": "8px",
                      "sm": "12px",
                      "margin-mobile": "20px",
                      "lg": "40px",
                      "md": "24px",
                      "xl": "64px",
                      "gutter": "16px",
                      "xs": "4px"
              },
              "fontFamily": {
                      "headline-lg": ["Lexend"],
                      "label-caps": ["Lexend"],
                      "headline-lg-mobile": ["Lexend"],
                      "body-lg": ["Lexend"],
                      "title-md": ["Lexend"],
                      "body-md": ["Lexend"],
                      "display-lg": ["Lexend"]
              },
              "fontSize": {
                      "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                      "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700"}],
                      "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}],
                      "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                      "title-md": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
                      "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                      "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}]
              }
            }
          }
        }
    </script>
<style>
        .spinner {
            animation: spin 1.5s linear infinite;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .neon-glow {
            filter: drop-shadow(0 0 10px rgba(244, 125, 0, 0.8)) drop-shadow(0 0 20px rgba(0, 119, 182, 0.6));
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body-md min-h-screen antialiased flex flex-col relative overflow-hidden selection:bg-primary/30">
<!-- Background Layer (Simulated Login Screen) -->
<div class="absolute inset-0 z-0 flex flex-col px-margin-mobile pt-xl opacity-30 pointer-events-none">
<div class="flex items-center justify-center mb-12 flex-col gap-4">
<div class="w-24 h-24 rounded-full bg-surface-container flex items-center justify-center shadow-[inset_2px_2px_10px_rgba(255,255,255,0.05),-4px_-4px_12px_#000000]">
<img alt="Mascot" class="w-16 h-16 object-contain drop-shadow-[0_4px_8px_rgba(244,125,0,0.5)]" data-alt="A small, stylized 3D mascot of an orange traffic cone with digital eyes, illuminated by dramatic studio lighting against a dark neumorphic background. The cone has a glossy, premium tactile finish. The overall aesthetic is dark, modern, and high-tech." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFo0o81zS_78jrsp0uEXav99_0rqc-ySIFEOtbe37SvQPqU5WDiJ25rOeNYm6P9IsYJaxIQ-_XDcpYUsa1RY7PlUGzp7dIkDCNOfqnx4iyWFMluWuqAU9aYXNtC-330iSxnSMTMtaaD7pxYXyHk6wo3SwpXuGhBlHvnuQaujnArkE2trzTbskrTNy0XMxh48mpp5kg3Vsc-nvWFkrt1h1mKUxdeONwwR33ovjZpMzxeeZ9hwcWTcZcGnUeGnVcC52NlK9IpPEtuHkw"/>
</div>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile font-black tracking-tighter text-on-surface">MARKIR</h1>
</div>
<div class="space-y-md w-full max-w-sm mx-auto">
<div class="bg-surface-container rounded-lg p-sm shadow-[inset_1px_1px_4px_rgba(0,0,0,0.5),1px_1px_0px_rgba(255,255,255,0.05)] border border-white/5 h-14"></div>
<div class="bg-surface-container rounded-lg p-sm shadow-[inset_1px_1px_4px_rgba(0,0,0,0.5),1px_1px_0px_rgba(255,255,255,0.05)] border border-white/5 h-14"></div>
<div class="bg-primary-container rounded-lg h-14 mt-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_12px_rgba(0,119,182,0.4)]"></div>
</div>
</div>
<!-- Glassmorphism Overlay & Loading Content -->
<div class="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-xl bg-background/70 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]">
<div class="flex flex-col items-center justify-center gap-md">
<!-- 3D Neon Loading Spinner -->
<div class="relative w-24 h-24 spinner">
<!-- Outer Ring (Blue) -->
<svg class="absolute inset-0 w-full h-full neon-glow" viewbox="0 0 100 100">
<circle class="text-primary-container opacity-80" cx="50" cy="50" fill="none" r="45" stroke="currentColor" stroke-dasharray="200" stroke-dashoffset="50" stroke-linecap="round" stroke-width="6"></circle>
</svg>
<!-- Inner Ring (Orange) -->
<svg class="absolute inset-0 w-full h-full neon-glow" style="transform: rotate(180deg) scale(0.8);" viewbox="0 0 100 100">
<circle class="text-secondary-container" cx="50" cy="50" fill="none" r="45" stroke="currentColor" stroke-dasharray="150" stroke-dashoffset="100" stroke-linecap="round" stroke-width="8"></circle>
</svg>
<!-- Center Core Glow -->
<div class="absolute inset-0 m-auto w-8 h-8 rounded-full bg-secondary-container/20 blur-md"></div>
</div>
<!-- Loading Text -->
<h2 class="font-title-md text-title-md text-on-surface tracking-wide mt-sm animate-pulse drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                Memverifikasi Kredensial...
            </h2>
<p class="font-body-md text-body-md text-outline-variant">
                Mengamankan sesi Anda
            </p>
</div>
</div>
</body></html>
<!-- User Registration (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Buat Akun Pengendara</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-secondary-fixed-variant": "#713700",
                        "on-primary": "#ffffff",
                        "secondary-fixed-dim": "#ffb784",
                        "surface-container-highest": "#e0e2e8",
                        "primary": "#005d90",
                        "on-tertiary-container": "#fff6f1",
                        "surface-dim": "#d7dae0",
                        "on-secondary": "#ffffff",
                        "on-primary-container": "#f3f7ff",
                        "on-error-container": "#93000a",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed": "#301400",
                        "surface-container": "#ebeef4",
                        "outline-variant": "#bfc7d1",
                        "inverse-primary": "#94ccff",
                        "tertiary-container": "#a95f00",
                        "error": "#ba1a1a",
                        "inverse-surface": "#2d3135",
                        "surface": "#f7f9ff",
                        "on-primary-fixed": "#001d32",
                        "error-container": "#ffdad6",
                        "on-tertiary": "#ffffff",
                        "surface-container-high": "#e6e8ee",
                        "primary-container": "#0077b6",
                        "background": "#f7f9ff",
                        "on-surface-variant": "#404850",
                        "tertiary": "#864a00",
                        "primary-fixed-dim": "#94ccff",
                        "inverse-on-surface": "#eef1f6",
                        "surface-bright": "#f7f9ff",
                        "on-primary-fixed-variant": "#004b74",
                        "on-error": "#ffffff",
                        "secondary-fixed": "#ffdcc6",
                        "surface-tint": "#006399",
                        "outline": "#707881",
                        "surface-variant": "#e0e2e8",
                        "tertiary-fixed": "#ffdcc0",
                        "secondary-container": "#ff850d",
                        "primary-fixed": "#cde5ff",
                        "on-background": "#181c20",
                        "secondary": "#954a00",
                        "surface-container-lowest": "#ffffff",
                        "on-tertiary-fixed": "#2e1600",
                        "on-surface": "#181c20",
                        "surface-container-low": "#f1f4f9",
                        "on-secondary-container": "#602e00"
                    },
                    borderRadius: {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    spacing: {
                        "gutter": "16px",
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "container-padding": "24px",
                        "unit": "8px",
                        "stack-sm": "8px"
                    },
                    fontFamily: {
                        "headline-md": ["Lexend"],
                        "body-lg": ["Inter"],
                        "title-lg": ["Lexend"],
                        "display-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-md": ["Inter"],
                        "label-md": ["Inter"]
                    },
                    fontSize: {
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 1;
        }
        
        .clay-btn {
            box-shadow: inset 0 -4px 0 rgba(0,0,0,0.15), 0 8px 16px rgba(255, 133, 13, 0.3);
            transition: all 0.2s ease;
        }
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: inset 0 -2px 0 rgba(0,0,0,0.15), 0 4px 8px rgba(255, 133, 13, 0.2);
        }

        .recessed-input {
            box-shadow: inset 2px 2px 5px rgba(0,0,0,0.05), inset -2px -2px 5px rgba(255,255,255,0.8);
            background-color: #f7f9ff; /* surface */
        }
        
        .neumorphic-card {
             box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
    </style>
</head>
<body class="bg-surface-container-lowest text-on-surface font-body-lg min-h-screen flex flex-col justify-center items-center">
<main class="w-full max-w-md bg-surface-container-lowest flex flex-col px-container-padding py-stack-lg min-h-screen relative overflow-hidden">
<!-- Header & Branding -->
<header class="flex flex-col items-center justify-center pt-8 pb-10 z-10">
<div class="w-32 h-32 mb-6 relative">
<div class="absolute inset-0 bg-primary/5 rounded-full blur-xl transform translate-y-4"></div>
<img alt="Guard Cone Mascot" class="w-full h-full object-contain relative z-10 drop-shadow-xl" data-alt="A high-end 3D claymorphic minimalist mascot of an orange traffic cone. The cone features a sleek, embossed metallic marine blue ring around its center. Soft rounded edges, high tactile depth, glossy premium finish, and clean realistic ambient occlusion shadows. Professional studio lighting, isolated on a pure white background. 8k resolution, premium fintech aesthetic." src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tighter text-center">MARKIR</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-2 text-center">Daftar sebagai Pengendara</p>
</header>
<!-- Registration Form -->
<section class="flex-1 w-full z-10">
<form action="#" class="space-y-stack-md flex flex-col">
<!-- Input: Nama Lengkap -->
<div class="flex flex-col space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant ml-2" for="fullName">Nama Lengkap</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-outline z-10">person</span>
<input class="w-full pl-12 pr-4 py-4 rounded-xl recessed-input text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container border-none transition-all font-body-lg text-body-lg" id="fullName" placeholder="Masukkan nama lengkap" type="text"/>
</div>
</div>
<!-- Input: Email -->
<div class="flex flex-col space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant ml-2" for="email">Email</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-outline z-10">mail</span>
<input class="w-full pl-12 pr-4 py-4 rounded-xl recessed-input text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container border-none transition-all font-body-lg text-body-lg" id="email" placeholder="contoh@email.com" type="email"/>
</div>
</div>
<!-- Input: Nomor Telepon -->
<div class="flex flex-col space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant ml-2" for="phone">Nomor Telepon</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-outline z-10">call</span>
<input class="w-full pl-12 pr-4 py-4 rounded-xl recessed-input text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container border-none transition-all font-body-lg text-body-lg" id="phone" placeholder="0812xxxxxxx" type="tel"/>
</div>
</div>
<!-- Input: Kata Sandi Baru -->
<div class="flex flex-col space-y-2 pb-4">
<label class="font-label-md text-label-md text-on-surface-variant ml-2" for="password">Kata Sandi Baru</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-outline z-10">lock</span>
<input class="w-full pl-12 pr-12 py-4 rounded-xl recessed-input text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container border-none transition-all font-body-lg text-body-lg" id="password" placeholder="Minimal 8 karakter" type="password"/>
<button aria-label="Toggle password visibility" class="absolute right-4 text-outline hover:text-primary transition-colors z-10 p-1" type="button">
<span class="material-symbols-outlined">visibility_off</span>
</button>
</div>
</div>
<!-- Spacer -->
<div class="flex-1 min-h-[32px]"></div>
<!-- CTA Button -->
<button class="w-full bg-secondary-container text-on-secondary-container font-title-lg text-title-lg py-5 rounded-2xl clay-btn flex items-center justify-center space-x-2 mt-auto" type="submit">
<span>Buat Akun Pengendara</span>
<span class="material-symbols-outlined">arrow_forward</span>
</button>
</form>
<div class="mt-8 text-center">
<p class="font-body-md text-body-md text-on-surface-variant">Sudah punya akun? <a class="text-primary font-bold hover:underline" href="#">Masuk</a></p>
</div>
</section>
</main>
</body></html>

<!-- User Dashboard (Light) v2 -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Home</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ba1a1a",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "tertiary-fixed": "#ffdcc0",
                        "on-secondary-container": "#602e00",
                        "secondary": "#954a00",
                        "primary": "#005d90",
                        "on-error-container": "#93000a",
                        "inverse-surface": "#2d3135",
                        "on-surface-variant": "#404850",
                        "on-secondary": "#ffffff",
                        "tertiary": "#864a00",
                        "outline-variant": "#bfc7d1",
                        "primary-container": "#0077b6",
                        "inverse-primary": "#94ccff",
                        "on-primary-fixed": "#001d32",
                        "on-tertiary-fixed": "#2e1600",
                        "background": "#f7f9ff",
                        "surface-container-high": "#e6e8ee",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-variant": "#e0e2e8",
                        "surface-dim": "#d7dae0",
                        "on-primary-container": "#f3f7ff",
                        "secondary-container": "#ff850d",
                        "surface-tint": "#006399",
                        "primary-fixed": "#cde5ff",
                        "on-primary": "#ffffff",
                        "on-secondary-fixed": "#301400",
                        "secondary-fixed-dim": "#ffb784",
                        "outline": "#707881",
                        "inverse-on-surface": "#eef1f6",
                        "surface-container-lowest": "#ffffff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "surface-bright": "#f7f9ff",
                        "secondary-fixed": "#ffdcc6",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#ffffff",
                        "surface-container": "#ebeef4",
                        "on-tertiary-container": "#fff6f1",
                        "surface-container-highest": "#e0e2e8",
                        "surface": "#ffffff", 
                        "on-background": "#181c20",
                        "on-surface": "#181c20",
                        "surface-container-low": "#f1f4f9",
                        "error-container": "#ffdad6"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-md": "16px",
                        "stack-sm": "8px",
                        "container-padding": "24px",
                        "stack-lg": "32px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "display-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "body-md": ["Inter"],
                        "title-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "display-lg-mobile": ["Lexend"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "display-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "title-lg": ["20px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                        "display-lg-mobile": ["32px", {"lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
                    },
                    boxShadow: {
                        'neumorphic': '-8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6',
                        'clay-primary': 'inset 0px 4px 10px rgba(255,255,255,0.4), inset 0px -4px 10px rgba(0,0,0,0.1), 0px 8px 15px rgba(0,93,144,0.3)',
                        'clay-accent': 'inset 0px 4px 10px rgba(255,255,255,0.4), inset 0px -4px 10px rgba(0,0,0,0.1), 0px 8px 15px rgba(255,133,13,0.3)',
                        'clay-menu': 'inset 0px 2px 5px rgba(255,255,255,0.8), inset 0px -2px 5px rgba(0,0,0,0.05), 0px 4px 10px rgba(0,0,0,0.08)'
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #FFFFFF;
        }
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
            border: 1px solid rgba(255,255,255,0.5);
        }
        .clay-btn {
            box-shadow: 0 4px 0 #004b74, 0 8px 15px rgba(0,0,0,0.1);
            transition: all 0.1s ease;
        }
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 #004b74, 0 4px 8px rgba(0,0,0,0.1);
        }
        .clay-accent-btn {
            box-shadow: 0 4px 0 #954a00, 0 8px 15px rgba(255,133,13,0.2);
            transition: all 0.1s ease;
        }
        .clay-accent-btn:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 #954a00, 0 4px 8px rgba(255,133,13,0.2);
        }
        
        .glossy-marine {
            background: linear-gradient(135deg, #0077b6 0%, #005d90 100%);
            position: relative;
            overflow: hidden;
        }
        .glossy-marine::before {
            content: '';
            position: absolute;
            top: 0;
            left: -50%;
            width: 100%;
            height: 100%;
            background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-25deg);
            animation: shine 6s infinite;
        }
        @keyframes shine {
            0% { left: -100%; }
            20% { left: 200%; }
            100% { left: 200%; }
        }

        .fab-mascot {
            position: absolute;
            top: -30px;
            left: 50%;
            transform: translateX(-50%);
            width: 72px;
            height: 72px;
            background: #FFFFFF;
            border-radius: 50%;
            box-shadow: 0 -8px 20px rgba(0,0,0,0.05), inset 0 -4px 8px rgba(0,0,0,0.05);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 60;
            padding: 12px;
        }
        
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="text-on-surface antialiased min-h-screen flex flex-col items-center">
<div class="w-full max-w-md bg-surface min-h-screen relative flex flex-col pb-24">
<!-- TopAppBar -->
<header class="w-full top-0 left-0 sticky z-40 bg-background dark:bg-background shadow-none flex items-center justify-between px-container-padding h-16 w-full max-w-md mx-auto pt-4">
<div class="flex items-center gap-4">
<button class="hover:opacity-80 transition-opacity active:scale-95 transition-transform text-on-surface-variant dark:text-outline-variant flex items-center justify-center">
<span class="material-symbols-outlined text-2xl">menu</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile font-bold text-primary dark:text-primary-fixed-dim tracking-tight">MARKIR</h1>
</div>
<div class="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden shadow-clay-menu border border-white">
<img alt="User Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu1TW-UpYEY1q7COki4N4AZVahZB81e16k3cOz7LySnLtmPtK6yOcqQpu-8SjsJcoX1CcULqrteul1uZgrieFtT5gNTsxJH6sCCSvPu68VpHaAGLR2vxbbF34ftVYvxADhxextTVn-HjYk5ZKSUjMLf8Pz7_QY5zD1aAWmmt3KE-a4xXKLOWAqReHT3kkHQNmVaGnGeavetff0V7pn5sofj8LYa8XA2Qcl1xqPJ-GkwIeoHzFqE_eKtGfNw7JkF2Q1V1evExkeDm0G"/>
</div>
</header>
<main class="flex-1 px-container-padding pt-stack-md flex flex-col gap-stack-lg">
<!-- Greeting -->
<section class="flex justify-between items-center">
<div>
<p class="font-body-md text-on-surface-variant">Selamat Datang,</p>
<h2 class="font-title-lg text-title-lg text-on-surface">Budi Santoso</h2>
</div>
</section>
<!-- E-Wallet Card -->
<section class="w-full rounded-2xl glossy-marine p-6 shadow-clay-primary text-on-primary relative">
<div class="flex justify-between items-start mb-6">
<div>
<p class="font-body-md text-primary-fixed opacity-90 mb-1">Saldo MARKIR</p>
<h3 class="font-display-lg-mobile text-display-lg-mobile font-bold tracking-tight">Rp 0</h3>
</div>
<span class="material-symbols-outlined text-3xl opacity-50">account_balance_wallet</span>
</div>
<button class="w-full py-3 rounded-xl bg-secondary-container text-on-tertiary font-title-lg text-title-lg clay-accent-btn flex items-center justify-center gap-2">
<span class="material-symbols-outlined">add_circle</span>
                    Top Up
                </button>
</section>
<!-- Menu Grid -->
<section>
<div class="grid grid-cols-4 gap-y-6 gap-x-4">
<!-- Item 1 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Bayar Parkir</span>
</div>
<!-- Item 2 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Scan QR</span>
</div>
<!-- Item 3 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">receipt_long</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Tagihan</span>
</div>
<!-- Item 4 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">history</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Riwayat</span>
</div>
<!-- Item 5 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">map</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Lokasi</span>
</div>
<!-- Item 6 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">directions_car</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Kendaraan</span>
</div>
<!-- Item 7 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">help</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Bantuan</span>
</div>
<!-- Item 8 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">more_horiz</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Lainnya</span>
</div>
</div>
</section>
<!-- Recent Activity Skeleton -->
<section class="mt-4">
<h3 class="font-title-lg text-title-lg text-on-surface mb-4">Aktivitas Terakhir</h3>
<div class="neumorphic-card rounded-xl p-4 flex items-center justify-center min-h-[100px]">
<p class="font-body-md text-on-surface-variant text-center">Belum ada aktivitas parkir hari ini.</p>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface-container dark:bg-surface-dim shadow-[0_-8px_20px_rgba(0,0,0,0.05)] rounded-t-xl max-w-md mx-auto left-1/2 -translate-x-1/2">
<!-- FAB Mascot -->
<div class="fab-mascot cursor-pointer active:scale-95 transition-transform">
<img alt="Guard Cone Mascot" class="w-full h-full object-contain drop-shadow-md rounded-full" data-alt="A highly detailed 3D render of an orange traffic cone mascot with a glossy marine blue ring. It is styled with soft claymorphic volumes and realistic, slightly squishy tactile depth. The cone sits on a pure white background, casting a soft, diffuse shadow. The lighting is bright and studio-quality, emphasizing the premium, neo-skeuomorphic aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLLRfFi5cwnIXn8LASP2KsJI0aLZavRmS9K0vrD7YqJ5wtgdH7nsx-DndXEF_xcwfnJ319KcWy8XUu6WpjsUsGCgUPIcXx8JXtHEAbAjqmZe63vHo1Wz4pBmQ4cmdsuVBf6EEY6SKC0VdT8HHikTsgBfDVguJ9cE25xL5oG-8m0YQc_PYoP3vqMZw8Qr924OBRLR9oDIxtPpsfqPmc_HkBFeUA84gLXEggugZDHg2_WqeqT2EIAGJjNX145dYyhG_hRqGGIf1mX2Ty"/>
</div>
<!-- Nav Items -->
<button class="flex flex-col items-center justify-center bg-primary-container dark:bg-primary-fixed text-on-primary-container dark:text-on-primary-fixed rounded-full px-4 py-1 hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="font-label-md text-label-md mt-1">Beranda</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:bg-surface-variant/50 dark:hover:bg-surface-variant/20 hover:opacity-80 transition-opacity active:scale-95 transition-transform mr-8">
<span class="material-symbols-outlined">local_parking</span>
<span class="font-label-md text-label-md mt-1">Parkir</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:bg-surface-variant/50 dark:hover:bg-surface-variant/20 hover:opacity-80 transition-opacity active:scale-95 transition-transform ml-8">
<span class="material-symbols-outlined">history</span>
<span class="font-label-md text-label-md mt-1">Riwayat</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:bg-surface-variant/50 dark:hover:bg-surface-variant/20 hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined">person</span>
<span class="font-label-md text-label-md mt-1">Profil</span>
</button>
</nav>
</div>
</body></html>

<!-- User Dashboard (Dark) v2 -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Mobile Dashboard</title>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ffb4ab",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "tertiary-fixed": "#ffdcc0",
                        "on-secondary-container": "#572900",
                        "on-surface-variant": "#bfc7d1",
                        "secondary": "#ffb784",
                        "primary": "#94ccff",
                        "on-error-container": "#ffdad6",
                        "inverse-surface": "#e0e2e8",
                        "tertiary": "#ffb877",
                        "outline-variant": "#404850",
                        "on-secondary": "#502500",
                        "on-primary-fixed": "#001d32",
                        "primary-container": "#0077b6",
                        "inverse-primary": "#006399",
                        "background": "#101418",
                        "on-tertiary-fixed": "#2e1600",
                        "surface-container-high": "#272a2f",
                        "on-tertiary": "#4b2700",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-variant": "#31353a",
                        "surface-dim": "#101418",
                        "on-primary-container": "#f3f7ff",
                        "surface-tint": "#94ccff",
                        "secondary-container": "#f47d00",
                        "primary-fixed": "#cde5ff",
                        "on-primary": "#003352",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "outline": "#8a919b",
                        "inverse-on-surface": "#2d3135",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "surface-bright": "#36393e",
                        "secondary-fixed": "#ffdcc6",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#690005",
                        "surface-container": "#1c2024",
                        "on-tertiary-container": "#fff6f1",
                        "surface": "#101418",
                        "on-background": "#e0e2e8",
                        "surface-container-highest": "#31353a",
                        "on-surface": "#e0e2e8",
                        "surface-container-low": "#181c20",
                        "error-container": "#93000a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xl": "64px",
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "base": "8px",
                        "sm": "12px",
                        "md": "24px",
                        "lg": "40px",
                        "gutter": "16px",
                        "margin-desktop": "48px"
                    },
                    "fontFamily": {
                        "display-lg": ["Lexend"],
                        "body-md": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg": ["Lexend"],
                        "title-md": ["Lexend"],
                        "body-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #000000;
        }
        .neumorphic-extruded {
            box-shadow: -2px -2px 6px rgba(255, 255, 255, 0.05), 4px 4px 10px rgba(0, 0, 0, 0.8);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .neumorphic-inset {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.8), inset -2px -2px 6px rgba(255, 255, 255, 0.05);
        }
        .accent-glow {
            box-shadow: 0 0 15px rgba(244, 125, 0, 0.5);
        }
        .glass-panel {
            background: rgba(28, 32, 36, 0.7);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        /* Custom scrollbar to hide it but keep functionality if needed */
        ::-webkit-scrollbar {
            width: 0px;
            background: transparent;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-[#000000] text-on-surface antialiased min-h-screen flex flex-col font-body-md selection:bg-secondary-container selection:text-on-secondary-container">
<!-- TopAppBar -->
<header class="w-full top-0 sticky shadow-[inset_1px_1px_0px_rgba(255,255,255,0.1)] bg-surface-container flex justify-between items-center px-margin-mobile py-sm z-50 shadow-[4px_4px_10px_#000000,_-2px_-2px_8px_rgba(255,255,255,0.05)] md:hidden">
<div class="flex items-center gap-sm">
<img alt="Profile" class="w-10 h-10 rounded-full border border-white/10 object-cover" data-alt="A close-up studio portrait of an active individual looking determined. Shot with dramatic, high-contrast lighting that emphasizes the contours of their face. The lighting features deep shadows and bright, almost neon highlights, fitting an ultra-modern, dark pneumatic aesthetic. The background is pure black void, making the subject pop intensely." src="https://lh3.googleusercontent.com/aida-public/AB6AXuATcoTA5lFv3bi3vRbJG8A4KIrpyNPShNYTQ-v2jq3TaRE_qYsj7TPsrWFVVAI2kDJ7iXiOmT-XQ3PlT5cCJukyUbmClAMra7g2XkoPvyeZr_xbg1DLvWhFxthzxM8UnZWIsMA8m342OA5yS10aeNo8vgQVz1rsrgPP9Nk0AJtaEb9t48tk4fX1IQwDBkq4AI-QKujHjO0Qx7QYLszcc5axaa6ZWO8Yr9xhYiAl_cHOtbaCTYErR81QDKT8yauIuVOHXyvrZSCXaaCE"/>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-black tracking-tighter">MARKIR</h1>
</div>
<button class="text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform w-10 h-10 flex items-center justify-center rounded-full neumorphic-extruded bg-surface-container">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</header>
<!-- Desktop Header (Hidden on Mobile) -->
<header class="hidden md:flex w-full top-0 sticky bg-surface-container justify-between items-center px-margin-desktop py-md z-50 shadow-[4px_4px_10px_#000000,_-2px_-2px_8px_rgba(255,255,255,0.05)] border-b border-white/5">
<h1 class="font-headline-lg text-headline-lg text-on-surface font-black tracking-tighter">MARKIR</h1>
<nav class="flex gap-lg">
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Find</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Wallet</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Scan</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">History</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Settings</a>
</nav>
<div class="flex items-center gap-md">
<button class="text-on-surface-variant hover:text-primary transition-colors w-10 h-10 flex items-center justify-center rounded-full neumorphic-extruded bg-surface-container">
<span class="material-symbols-outlined">notifications</span>
</button>
<img alt="Profile" class="w-12 h-12 rounded-full border border-white/10 object-cover" data-alt="A close-up studio portrait of an active individual looking determined. Shot with dramatic, high-contrast lighting that emphasizes the contours of their face. The lighting features deep shadows and bright, almost neon highlights, fitting an ultra-modern, dark pneumatic aesthetic. The background is pure black void, making the subject pop intensely." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZeXiNLaLnYV63af2z_c_U1J8E-dXj3pOJvQn89hE3nuS3YjEzYUSWshJIu7vQibYy1l5Hr9wUy-Un4qdersHhRDE1GIgpLSZIrECQxOa_VE2hRL1yeKn8iaIM6R3GRyi66FxK3nDnRv2OnycsWeMsxSm4PeYyCFtGn2d3t-JwPRpIbwKtvzfsIqJYG7by38FOjnzb1BQtlArPIkjku5gKVdxhq8uNeX6Rb6ta70kfVv61Sl_RN9e2yKc2CJCCKcejxTuh84J4fGpS"/>
</div>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow px-margin-mobile md:px-margin-desktop py-md pb-32 max-w-[1440px] mx-auto w-full flex flex-col gap-md">
<!-- Greeting Section -->
<section class="flex flex-col gap-xs pt-4">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface md:font-display-lg md:text-display-lg">Hello, <span class="text-primary">User</span></h2>
<p class="font-body-md text-body-md text-on-surface-variant">Ready to hit the road?</p>
</section>
<!-- E-Wallet Card -->
<section class="relative w-full rounded-2xl bg-[#121212] overflow-hidden p-[1px] neumorphic-extruded">
<!-- Glossy Edge Container -->
<div class="absolute inset-0 bg-gradient-to-br from-[#0077B6]/40 to-transparent pointer-events-none rounded-2xl"></div>
<div class="relative bg-surface-container w-full h-full rounded-[15px] p-md flex flex-col gap-sm z-10 border-t border-white/5">
<div class="flex justify-between items-center">
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="material-symbols-outlined text-primary">account_balance_wallet</span>
<span class="font-label-caps text-label-caps uppercase tracking-widest">Markir Balance</span>
</div>
<span class="material-symbols-outlined text-outline-variant text-[20px]">more_horiz</span>
</div>
<div class="flex justify-between items-end mt-2">
<div class="flex flex-col">
<span class="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface tracking-tight md:font-display-lg md:text-display-lg">Rp 0</span>
</div>
<button class="bg-secondary-container hover:bg-secondary transition-colors text-on-secondary-container px-sm py-2 rounded-lg flex items-center gap-xs font-title-md text-body-md font-semibold accent-glow active:scale-95 border-t border-white/20 shadow-lg">
<span class="material-symbols-outlined text-[18px]">add</span>
                        Top Up
                    </button>
</div>
</div>
</section>
<!-- Action Grid (Bento Style) -->
<section class="grid grid-cols-4 gap-base md:gap-md mt-sm">
<!-- Grid Item 1 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Park</span>
</button>
<!-- Grid Item 2 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">two_wheeler</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Valet</span>
</button>
<!-- Grid Item 3 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">confirmation_number</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Tickets</span>
</button>
<!-- Grid Item 4 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">ev_station</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">EV Charge</span>
</button>
<!-- Grid Item 5 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">shield</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Insurance</span>
</button>
<!-- Grid Item 6 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">local_car_wash</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Wash</span>
</button>
<!-- Grid Item 7 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">receipt_long</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Receipts</span>
</button>
<!-- Grid Item 8 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">more_horiz</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">More</span>
</button>
</section>
<!-- Quick Status Card (Glassmorphism) -->
<section class="mt-md rounded-xl p-md flex items-center justify-between neumorphic-inset bg-surface-dim">
<div class="flex items-center gap-sm">
<div class="w-3 h-3 rounded-full bg-primary animate-pulse accent-glow"></div>
<div class="flex flex-col">
<span class="font-body-md text-on-surface-variant text-[12px]">Vehicle Status</span>
<span class="font-title-md text-on-surface">Parked Securely</span>
</div>
</div>
<button class="text-primary text-sm font-semibold hover:text-primary-fixed transition-colors">View Map</button>
</section>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="fixed bottom-0 w-full rounded-t-xl border-t border-white/5 bg-surface-container shadow-[0_-4px_12px_#000000] z-50 flex justify-around items-end pb-4 pt-2 px-2 h-20 md:hidden">
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">search</span>
<span class="font-label-caps text-[10px]">Find</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">account_balance_wallet</span>
<span class="font-label-caps text-[10px]">Wallet</span>
</button>
<!-- Center FAB Spacer -->
<div class="w-16 h-full pointer-events-none relative">
<!-- FAB is positioned absolutely relative to the nav -->
<button class="pointer-events-auto absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center neumorphic-extruded accent-glow active:scale-95 transition-all z-50 border-t border-white/30">
<span class="material-symbols-outlined text-on-secondary-container text-3xl shadow-lg" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</button>
</div>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">history</span>
<span class="font-label-caps text-[10px]">History</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">settings</span>
<span class="font-label-caps text-[10px]">Settings</span>
</button>
</nav>
</body></html>

<!-- User Registration (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Sign Up</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-tertiary": "#4b2700",
                    "surface-container-high": "#272a2f",
                    "tertiary": "#ffb877",
                    "primary-fixed-dim": "#94ccff",
                    "on-surface-variant": "#bfc7d1",
                    "primary-container": "#0077b6",
                    "background": "#101418",
                    "surface-bright": "#36393e",
                    "inverse-on-surface": "#2d3135",
                    "secondary-fixed": "#ffdcc6",
                    "on-primary-fixed-variant": "#004b74",
                    "on-error": "#690005",
                    "outline": "#8a919b",
                    "surface-tint": "#94ccff",
                    "secondary": "#ffb784",
                    "tertiary-fixed": "#ffdcc0",
                    "secondary-container": "#f47d00",
                    "primary-fixed": "#cde5ff",
                    "on-background": "#e0e2e8",
                    "surface-variant": "#31353a",
                    "on-secondary-container": "#572900",
                    "surface-container-low": "#181c20",
                    "surface-container-lowest": "#0b0f12",
                    "on-tertiary-fixed": "#2e1600",
                    "on-surface": "#e0e2e8",
                    "on-tertiary-fixed-variant": "#6c3a00",
                    "secondary-fixed-dim": "#ffb784",
                    "on-secondary-fixed-variant": "#713700",
                    "on-primary": "#003352",
                    "on-primary-container": "#f3f7ff",
                    "on-error-container": "#ffdad6",
                    "surface-dim": "#101418",
                    "on-secondary": "#502500",
                    "surface-container-highest": "#31353a",
                    "primary": "#94ccff",
                    "on-tertiary-container": "#fff6f1",
                    "on-secondary-fixed": "#301400",
                    "tertiary-fixed-dim": "#ffb877",
                    "tertiary-container": "#a95f00",
                    "error": "#ffb4ab",
                    "surface-container": "#1c2024",
                    "outline-variant": "#404850",
                    "inverse-primary": "#006399",
                    "on-primary-fixed": "#001d32",
                    "surface": "#101418",
                    "inverse-surface": "#e0e2e8",
                    "error-container": "#93000a"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "md": "24px",
                    "sm": "12px",
                    "xl": "64px",
                    "margin-mobile": "20px",
                    "lg": "40px",
                    "gutter": "16px",
                    "xs": "4px",
                    "margin-desktop": "48px",
                    "base": "8px"
            },
            "fontFamily": {
                    "display-lg": [
                            "Lexend"
                    ],
                    "body-lg": [
                            "Lexend"
                    ],
                    "title-md": [
                            "Lexend"
                    ],
                    "body-md": [
                            "Lexend"
                    ],
                    "headline-lg-mobile": [
                            "Lexend"
                    ],
                    "headline-lg": [
                            "Lexend"
                    ],
                    "label-caps": [
                            "Lexend"
                    ]
            },
            "fontSize": {
                    "display-lg": [
                            "48px",
                            {
                                    "lineHeight": "56px",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ],
                    "body-lg": [
                            "16px",
                            {
                                    "lineHeight": "24px",
                                    "fontWeight": "400"
                            }
                    ],
                    "title-md": [
                            "20px",
                            {
                                    "lineHeight": "28px",
                                    "fontWeight": "500"
                            }
                    ],
                    "body-md": [
                            "14px",
                            {
                                    "lineHeight": "20px",
                                    "fontWeight": "400"
                            }
                    ],
                    "headline-lg-mobile": [
                            "28px",
                            {
                                    "lineHeight": "36px",
                                    "fontWeight": "600"
                            }
                    ],
                    "headline-lg": [
                            "32px",
                            {
                                    "lineHeight": "40px",
                                    "letterSpacing": "-0.01em",
                                    "fontWeight": "600"
                            }
                    ],
                    "label-caps": [
                            "12px",
                            {
                                    "lineHeight": "16px",
                                    "letterSpacing": "0.05em",
                                    "fontWeight": "700"
                            }
                    ]
            }
    },
        },
      }
    </script>
<style>
        body {
            background-color: #000000;
        }
        .neo-inset {
            box-shadow: inset 4px 4px 10px rgba(0,0,0,0.8), inset -4px -4px 10px rgba(255,255,255,0.05);
            background-color: #0b0f12; /* surface-container-lowest equivalent slightly darker for inset */
        }
        .neo-raised {
            box-shadow: 6px 6px 12px rgba(0,0,0,0.6), -6px -6px 12px rgba(255,255,255,0.05);
        }
        .neo-button-glow {
            box-shadow: 0 0 20px rgba(247, 127, 0, 0.4), inset 0 2px 0 rgba(255,255,255,0.2);
            background-color: #f47d00; /* secondary-container */
        }
        .neo-button-glow:active {
            box-shadow: inset 4px 4px 10px rgba(0,0,0,0.4), inset -4px -4px 10px rgba(255,255,255,0.1);
            transform: translateY(2px);
        }
        
        .specular-top {
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        /* Hide scrollbar for clean look */
        ::-webkit-scrollbar {
            display: none;
        }
        html {
            scrollbar-width: none;
        }
    </style>
</head>
<body class="text-on-background min-h-screen flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop antialiased">
<!-- TopAppBar equivalent (Suppressed Navigation Shell, but keeping Brand anchor) -->
<header class="w-full max-w-md flex justify-between items-center py-sm mb-lg">
<div class="flex items-center gap-sm">
<button aria-label="Go back" class="w-10 h-10 rounded-full neo-raised flex items-center justify-center text-on-surface-variant active:scale-95 transition-transform">
<span class="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
</button>
</div>
<div class="flex items-center gap-xs">
<span class="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary">MARKIR</span>
</div>
<div class="w-10"></div> <!-- Spacer for center alignment -->
</header>
<!-- Main Content Canvas -->
<main class="w-full max-w-md flex-1 flex flex-col items-center">
<!-- Mascot/Header Graphic -->
<div class="w-32 h-32 mb-md relative flex items-center justify-center">
<div class="absolute inset-0 bg-primary-container opacity-20 rounded-full blur-xl"></div>
<img alt="3D claymorphic orange traffic cone mascot with a blue ring, premium fintech style, isolated on dark background" class="w-full h-full object-contain relative z-10 drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<div class="text-center w-full mb-lg">
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs">Buat Akun</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Bergabunglah dengan Markir hari ini.</p>
</div>
<!-- Registration Form -->
<form class="w-full flex flex-col gap-md" onsubmit="event.preventDefault();">
<!-- Input: Nama Lengkap -->
<div class="flex flex-col gap-xs">
<label class="font-label-caps text-label-caps text-on-surface-variant ml-sm" for="namaLengkap">Nama Lengkap</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-on-surface-variant z-10" data-icon="person">person</span>
<input class="w-full h-14 pl-12 pr-4 rounded-xl neo-inset specular-top border-none text-on-surface font-body-lg text-body-lg focus:ring-1 focus:ring-primary-container outline-none transition-all placeholder:text-surface-variant" id="namaLengkap" placeholder="Masukkan nama lengkap Anda" type="text"/>
</div>
</div>
<!-- Input: Email -->
<div class="flex flex-col gap-xs">
<label class="font-label-caps text-label-caps text-on-surface-variant ml-sm" for="email">Email</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-on-surface-variant z-10" data-icon="mail">mail</span>
<input class="w-full h-14 pl-12 pr-4 rounded-xl neo-inset specular-top border-none text-on-surface font-body-lg text-body-lg focus:ring-1 focus:ring-primary-container outline-none transition-all placeholder:text-surface-variant" id="email" placeholder="contoh@email.com" type="email"/>
</div>
</div>
<!-- Input: Nomor Telepon -->
<div class="flex flex-col gap-xs">
<label class="font-label-caps text-label-caps text-on-surface-variant ml-sm" for="phone">Nomor Telepon</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-on-surface-variant z-10" data-icon="call">call</span>
<input class="w-full h-14 pl-12 pr-4 rounded-xl neo-inset specular-top border-none text-on-surface font-body-lg text-body-lg focus:ring-1 focus:ring-primary-container outline-none transition-all placeholder:text-surface-variant" id="phone" placeholder="081234567890" type="tel"/>
</div>
</div>
<!-- Input: Kata Sandi Baru -->
<div class="flex flex-col gap-xs mb-sm">
<label class="font-label-caps text-label-caps text-on-surface-variant ml-sm" for="password">Kata Sandi Baru</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-on-surface-variant z-10" data-icon="lock">lock</span>
<input class="w-full h-14 pl-12 pr-12 rounded-xl neo-inset specular-top border-none text-on-surface font-body-lg text-body-lg focus:ring-1 focus:ring-primary-container outline-none transition-all placeholder:text-surface-variant" id="password" placeholder="Minimal 8 karakter" type="password"/>
<button aria-label="Toggle password visibility" class="absolute right-sm text-on-surface-variant hover:text-on-surface transition-colors" type="button">
<span class="material-symbols-outlined" data-icon="visibility_off">visibility_off</span>
</button>
</div>
</div>
<!-- CTA Button -->
<button class="w-full h-14 rounded-xl neo-button-glow flex items-center justify-center font-title-md text-title-md text-on-secondary-container mt-sm transition-all duration-200" type="submit">
                Daftar Sekarang
            </button>
</form>
<!-- Footer Link -->
<div class="mt-lg mb-xl text-center">
<span class="font-body-md text-body-md text-on-surface-variant">Sudah punya akun? </span>
<a class="font-title-md text-title-md text-primary hover:text-primary-fixed transition-colors" href="#">Masuk</a>
</div>
</main>
</body></html>

<!-- Notification Drawer (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Notifications Drawer</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-container": "#572900",
                        "tertiary-container": "#a95f00",
                        "on-tertiary-container": "#fff6f1",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary": "#4b2700",
                        "on-surface": "#e0e2e8",
                        "surface-container-low": "#181c20",
                        "on-error-container": "#ffdad6",
                        "surface-bright": "#36393e",
                        "secondary-fixed-dim": "#ffb784",
                        "tertiary-fixed-dim": "#ffb877",
                        "surface-container-highest": "#31353a",
                        "outline": "#8a919b",
                        "on-tertiary-fixed": "#2e1600",
                        "inverse-primary": "#006399",
                        "secondary-fixed": "#ffdcc6",
                        "background": "#101418",
                        "primary-fixed-dim": "#94ccff",
                        "outline-variant": "#404850",
                        "error-container": "#93000a",
                        "surface-dim": "#101418",
                        "on-secondary-fixed": "#301400",
                        "surface-container": "#1c2024",
                        "secondary": "#ffb784",
                        "secondary-container": "#f47d00",
                        "inverse-on-surface": "#2d3135",
                        "on-primary-fixed": "#001d32",
                        "surface-tint": "#94ccff",
                        "surface": "#101418",
                        "primary-fixed": "#cde5ff",
                        "on-secondary": "#502500",
                        "surface-variant": "#31353a",
                        "on-secondary-fixed-variant": "#713700",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-error": "#690005",
                        "tertiary-fixed": "#ffdcc0",
                        "on-primary-fixed-variant": "#004b74",
                        "tertiary": "#ffb877",
                        "primary-container": "#0077b6",
                        "on-surface-variant": "#bfc7d1",
                        "on-primary": "#003352",
                        "inverse-surface": "#e0e2e8",
                        "error": "#ffb4ab",
                        "primary": "#94ccff",
                        "on-background": "#e0e2e8",
                        "surface-container-high": "#272a2f",
                        "on-primary-container": "#f3f7ff"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "lg": "40px",
                        "base": "8px",
                        "xs": "4px",
                        "sm": "12px",
                        "margin-desktop": "48px",
                        "md": "24px",
                        "xl": "64px",
                        "margin-mobile": "20px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "title-md": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-md": ["Lexend"]
                    },
                    "fontSize": {
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #101418;
            color: #e0e2e8;
            -webkit-tap-highlight-color: transparent;
        }

        /* Neumorphic Extruded Shadow */
        .shadow-extruded {
            box-shadow: -4px -4px 10px rgba(255, 255, 255, 0.05), 4px 4px 10px rgba(0, 0, 0, 0.4);
        }

        /* Neumorphic Inset Shadow */
        .shadow-inset {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.5), inset -4px -4px 8px rgba(255, 255, 255, 0.03);
        }

        /* Claymorphism Gloss / Top Highlight */
        .border-top-gloss {
            border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        /* Accent Glow */
        .glow-secondary {
            box-shadow: 0 0 15px rgba(244, 125, 0, 0.4);
        }
        
        .glow-error {
            box-shadow: 0 0 20px rgba(255, 180, 171, 0.2);
            border: 1px solid rgba(255, 180, 171, 0.3);
        }

        .text-glow-error {
            text-shadow: 0 0 10px rgba(255, 180, 171, 0.6);
        }

        /* Custom Scrollbar for drawer */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        
        /* Drawer Animation */
        @keyframes slideDown {
            from { transform: translateY(-100%); }
            to { transform: translateY(0); }
        }
        .animate-slide-down {
            animation: slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="antialiased min-h-screen relative overflow-hidden flex flex-col items-center selection:bg-primary selection:text-on-primary">
<!-- Underlying Mock Dashboard (Blurred Background) -->
<div class="absolute inset-0 w-full h-full max-w-md mx-auto z-0 opacity-40 blur-sm pointer-events-none p-margin-mobile flex flex-col gap-md pt-24">
<!-- Mock Hero Card -->
<div class="h-40 w-full bg-surface-container rounded-xl shadow-extruded border-top-gloss p-sm flex flex-col justify-between">
<div class="flex justify-between items-start">
<div class="h-6 w-24 bg-surface-variant rounded-full"></div>
<div class="h-8 w-8 bg-surface-variant rounded-full"></div>
</div>
<div class="h-10 w-48 bg-surface-variant rounded-full"></div>
</div>
<!-- Mock Grid -->
<div class="grid grid-cols-2 gap-base w-full">
<div class="h-32 bg-surface-container rounded-xl shadow-extruded border-top-gloss"></div>
<div class="h-32 bg-surface-container rounded-xl shadow-extruded border-top-gloss"></div>
<div class="h-32 bg-surface-container rounded-xl shadow-extruded border-top-gloss"></div>
<div class="h-32 bg-surface-container rounded-xl shadow-extruded border-top-gloss"></div>
</div>
</div>
<!-- Glassmorphism Overlay Overlay -->
<div class="absolute inset-0 z-10 bg-black/60 backdrop-blur-md transition-opacity duration-300" id="overlay"></div>
<!-- Main Container (Mobile Frame) -->
<main class="relative w-full max-w-md mx-auto h-[884px] flex flex-col z-20 pointer-events-none">
<!-- TopAppBar (from JSON) - Placed over the drawer to act as anchor -->
<!-- Note: We are mocking the TopAppBar here as it would appear slightly dim under the drawer, 
             or the drawer comes *below* it. Let's assume the drawer comes below the app bar for structural integrity. -->
<header class="flex justify-between items-center px-margin-mobile h-16 w-full z-50 border-b border-white/10 bg-surface/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] pointer-events-auto absolute top-0 left-0">
<!-- Leading Avatar -->
<button class="w-10 h-10 rounded-full bg-surface-container shadow-inset flex items-center justify-center overflow-hidden border border-white/10 active:scale-95 transition-transform">
<img alt="Avatar" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClWJfBkcUyMajQ_cLTE6OmHrjEgdizKN3Py-9CU2I_5FxIWTVsJJA5UKgPy0CZJH1BAJ7y5JQqQN50DD3ADU6rd6fpr12Mto_ZUpvH5DEllnDck9tLdpMr7J7ljs_1ptJyoO2bL1cgUo2LeNdaZ7cOCtwrbJSSUrjVy9CjnQA5R3j91QVZ-vWdO70Vgg1d4oa8fPcSfcNKpPD2IG43xJBXaVHLmEd1IjsArD--1UVKUBMrC5y_xYfdOynknrKEbRqBjqfzOT1W_dhl"/>
</button>
<!-- Headline -->
<h1 class="font-display-lg text-title-md font-black tracking-tighter text-primary">MARKIR</h1>
<!-- Trailing Icon (Active state since drawer is open) -->
<button class="w-10 h-10 rounded-full bg-surface-container shadow-extruded flex items-center justify-center text-secondary font-bold hover:opacity-80 transition-opacity active:scale-95" id="closeDrawerBtn">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">close</span>
</button>
</header>
<!-- Notification Drawer Panel -->
<div class="w-full bg-[#121212] rounded-b-3xl shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-b border-white/5 pt-20 pb-md px-margin-mobile flex flex-col gap-sm animate-slide-down pointer-events-auto overflow-y-auto no-scrollbar max-h-[751px]">
<div class="flex justify-between items-center mb-xs">
<h2 class="font-title-md text-title-md text-on-surface">Recent Alerts</h2>
<button class="font-label-caps text-label-caps text-secondary uppercase tracking-widest opacity-80 hover:opacity-100 transition-opacity">Clear All</button>
</div>
<!-- Urgent Notification Card (Neo-skeuomorphic Error State) -->
<div class="w-full bg-surface-container-high rounded-xl shadow-extruded border-t border-error/20 p-sm flex items-start gap-sm glow-error relative overflow-hidden cursor-pointer group active:scale-[0.98] transition-transform">
<!-- Inner soft red gradient flash -->
<div class="absolute inset-0 bg-gradient-to-br from-error/10 to-transparent opacity-50 pointer-events-none"></div>
<!-- Micro Icon Container -->
<div class="w-12 h-12 rounded-full bg-background shadow-inset flex shrink-0 items-center justify-center relative">
<!-- Placeholder for the 3D mascot -->
<img alt="Alert Mascot" class="w-8 h-8 object-contain drop-shadow-[0_0_5px_rgba(255,180,171,0.5)] z-10" data-alt="A highly detailed 3D render of an orange traffic cone mascot with a metallic marine blue ring around its base. The cone is slightly tilted forward as if expressing alarm or urgency. The lighting is dramatic, high-contrast studio lighting highlighting the glossy plastic texture of the cone and the reflective metal of the blue ring against a pure black background. Dark neumorphic style with a subtle red glowing underlight." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_02KnzdQJGJUjsPlil0v5kGgHb8lNpTv3dQHCr1i1TUfIx0dOEd9yO_UPNeiF2l4gQYGcLv4bOpBBtdXdZ7Z4PhFa377wn2YsDpRQjGDUb3ry61FuAVUFtWLGwh0ULwno_BAgZ20Ah_9DkgpO8dv3VOukhjYIpfZaHPFXacARFDsWE_fB5HduRe9NI8j3wQmI0GmF8x9oXnD-dzWp3WQ_CE01mGPWM5tWUKXW0N6c-vV_93bIan-361cK7KfU7OR1nXIeDFXkwWXa"/>
<!-- Pulsing red dot indicator -->
<div class="absolute top-0 right-0 w-3 h-3 bg-error rounded-full shadow-[0_0_8px_#ffb4ab] animate-pulse z-20"></div>
</div>
<!-- Content -->
<div class="flex-1 flex flex-col gap-xs z-10">
<div class="flex justify-between items-baseline">
<h3 class="font-title-md text-title-md text-error text-glow-error font-bold">Saldo Anda Kurang</h3>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-70">Just Now</span>
</div>
<p class="font-body-md text-body-md text-on-surface/90 leading-tight">
                        Insufficient balance for automatic parking deduction at <strong>Grand Indonesia Mall</strong>. Please top up immediately to avoid penalties.
                    </p>
<!-- Action Buttons for Urgent Card -->
<div class="flex gap-sm mt-xs">
<button class="flex-1 bg-secondary-container text-on-secondary-container font-label-caps text-label-caps py-2 rounded-lg shadow-extruded border-top-gloss hover:opacity-90 active:shadow-inset transition-all glow-secondary">
                            Top Up Now
                        </button>
</div>
</div>
</div>
<!-- Standard Notification Card 1 -->
<div class="w-full bg-surface-container rounded-xl shadow-extruded border-top-gloss p-sm flex items-start gap-sm cursor-pointer hover:bg-surface-container-high transition-colors active:scale-[0.98]">
<div class="w-10 h-10 rounded-full bg-background shadow-inset flex shrink-0 items-center justify-center text-primary/70">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">receipt_long</span>
</div>
<div class="flex-1 flex flex-col">
<div class="flex justify-between items-baseline">
<h3 class="font-title-md text-body-lg font-medium text-on-surface">Payment Successful</h3>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-70">2h ago</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-1 leading-tight">
                        Rp 15.000 deducted for parking at Plaza Senayan.
                    </p>
</div>
</div>
<!-- Standard Notification Card 2 -->
<div class="w-full bg-surface-container rounded-xl shadow-extruded border-top-gloss p-sm flex items-start gap-sm cursor-pointer hover:bg-surface-container-high transition-colors active:scale-[0.98] opacity-80">
<div class="w-10 h-10 rounded-full bg-background shadow-inset flex shrink-0 items-center justify-center text-primary/70">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">directions_car</span>
</div>
<div class="flex-1 flex flex-col">
<div class="flex justify-between items-baseline">
<h3 class="font-title-md text-body-lg font-medium text-on-surface">Vehicle Registered</h3>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-70">Yesterday</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-1 leading-tight">
                        Honda HR-V (B 1234 XYZ) has been successfully added to your account.
                    </p>
</div>
</div>
<!-- Standard Notification Card 3 -->
<div class="w-full bg-surface-container rounded-xl shadow-extruded border-top-gloss p-sm flex items-start gap-sm cursor-pointer hover:bg-surface-container-high transition-colors active:scale-[0.98] opacity-60">
<div class="w-10 h-10 rounded-full bg-background shadow-inset flex shrink-0 items-center justify-center text-secondary/70">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">token</span>
</div>
<div class="flex-1 flex flex-col">
<div class="flex justify-between items-baseline">
<h3 class="font-title-md text-body-lg font-medium text-on-surface">Mascot Unlocked</h3>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-70">3d ago</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-1 leading-tight">
                        You've unlocked the "Night Rider" skin for your Markir Mascot.
                    </p>
</div>
</div>
<!-- Bottom Swipe Handle Indicator -->
<div class="w-full flex justify-center mt-sm pb-2">
<div class="w-12 h-1.5 bg-surface-variant rounded-full opacity-50"></div>
</div>
</div>
</main>
<!-- BottomNavBar (from JSON) - Suppressed as per instructions for temporary overlay states, 
         but keeping it visually present in the blurred background context to maintain structural fidelity.
         Actually, the prompt states to suppress navigation if it's a linear/task focus. A drawer is an overlay, 
         so we don't render an active bottom nav above the overlay, we just let the background stay obscured. -->
<script>
        // Simple interaction to simulate closing the drawer
        document.getElementById('closeDrawerBtn').addEventListener('click', () => {
            const drawer = document.querySelector('.animate-slide-down');
            const overlay = document.getElementById('overlay');
            
            // Reverse animation (rough simulation)
            drawer.style.transform = 'translateY(-100%)';
            drawer.style.transition = 'transform 0.3s ease-in';
            overlay.style.opacity = '0';
            
            setTimeout(() => {
                drawer.style.display = 'none';
                overlay.style.display = 'none';
            }, 300);
        });
        
        document.getElementById('overlay').addEventListener('click', () => {
            document.getElementById('closeDrawerBtn').click();
        });
    </script>
</body></html>

<!-- Notification Drawer (Light) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Notifications</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#301400",
                        "surface-dim": "#d7dae0",
                        "surface-container": "#ebeef4",
                        "background": "#f7f9ff",
                        "error-container": "#ffdad6",
                        "primary-fixed-dim": "#94ccff",
                        "outline-variant": "#bfc7d1",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary-fixed": "#2e1600",
                        "inverse-primary": "#94ccff",
                        "tertiary-fixed-dim": "#ffb877",
                        "surface-container-highest": "#e0e2e8",
                        "outline": "#707881",
                        "surface-bright": "#f7f9ff",
                        "secondary-fixed-dim": "#ffb784",
                        "on-error-container": "#93000a",
                        "on-tertiary": "#ffffff",
                        "surface-container-low": "#f1f4f9",
                        "on-surface": "#181c20",
                        "on-tertiary-container": "#fff6f1",
                        "tertiary-container": "#a95f00",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary-container": "#602e00",
                        "on-background": "#181c20",
                        "on-primary-container": "#f3f7ff",
                        "surface-container-high": "#e6e8ee",
                        "primary": "#005d90",
                        "error": "#ba1a1a",
                        "tertiary": "#864a00",
                        "primary-container": "#0077b6",
                        "on-surface-variant": "#404850",
                        "on-primary": "#ffffff",
                        "inverse-surface": "#2d3135",
                        "tertiary-fixed": "#ffdcc0",
                        "on-primary-fixed-variant": "#004b74",
                        "primary-fixed": "#cde5ff",
                        "on-secondary": "#ffffff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-error": "#ffffff",
                        "surface-variant": "#e0e2e8",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-tint": "#006399",
                        "surface": "#f7f9ff",
                        "on-primary-fixed": "#001d32",
                        "inverse-on-surface": "#eef1f6",
                        "secondary": "#954a00",
                        "secondary-container": "#ff850d"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-lg": "32px",
                        "gutter": "16px",
                        "stack-md": "16px",
                        "stack-sm": "8px",
                        "unit": "8px",
                        "container-padding": "24px",
                        "margin-mobile": "24px",
                        "safe": "env(safe-area-inset-bottom)"
                    },
                    "fontFamily": {
                        "display-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-md": ["Inter"],
                        "label-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "title-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "title-md": ["Lexend"],
                        "label-caps": ["Inter"]
                    },
                    "fontSize": {
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "title-md": ["16px", { "lineHeight": "24px", "fontWeight": "600" }],
                        "label-caps": ["10px", { "lineHeight": "12px", "letterSpacing": "0.05em", "fontWeight": "600", "textTransform": "uppercase" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #f7f9ff; /* surface */
        }
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        .neumorphic-inset {
            box-shadow: inset -4px -4px 10px rgba(255, 255, 255, 0.7), inset 4px 4px 10px rgba(209, 217, 230, 0.5);
        }
        .glassmorphism-overlay {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
        }
        .drawer-slide-down {
            animation: slideDown 0.3s ease-out forwards;
        }
        @keyframes slideDown {
            from { transform: translateY(-100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="font-body-md text-body-md text-on-surface antialiased overflow-hidden select-none">
<!-- Background Dashboard (Blurred) -->
<div aria-hidden="true" class="fixed inset-0 z-0 flex flex-col pointer-events-none">
<!-- Mock Dashboard Header -->
<div class="h-48 bg-primary rounded-b-3xl px-6 pt-12 text-on-primary">
<div class="flex justify-between items-center">
<div class="font-display-lg-mobile text-display-lg-mobile">MARKIR</div>
<div class="w-10 h-10 bg-white/20 rounded-full"></div>
</div>
<div class="mt-6">
<div class="opacity-80">Total Saldo</div>
<div class="font-headline-md text-headline-md mt-1">Rp 12.500</div>
</div>
</div>
<!-- Mock Dashboard Content -->
<div class="flex-1 p-6 space-y-6">
<div class="h-32 bg-surface-container rounded-2xl neumorphic-card"></div>
<div class="h-48 bg-surface-container rounded-2xl neumorphic-card"></div>
<div class="h-24 bg-surface-container rounded-2xl neumorphic-card"></div>
</div>
</div>
<!-- Glassmorphism Overlay -->
<div class="fixed inset-0 z-40 glassmorphism-overlay"></div>
<!-- Notification Drawer Panel -->
<div class="fixed top-0 inset-x-0 z-50 drawer-slide-down flex flex-col bg-[#F5F7FA] rounded-b-3xl shadow-[0_12px_30px_rgba(0,0,0,0.15)] max-h-[751px] md:max-w-md md:mx-auto">
<!-- Drawer Header -->
<div class="flex justify-between items-center px-6 py-5 border-b border-outline-variant/30">
<h2 class="font-title-lg text-title-lg text-primary">Notifications</h2>
<button class="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container neumorphic-inset text-outline hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<!-- Notification List -->
<div class="overflow-y-auto px-6 py-6 space-y-4">
<!-- Alert Card: Saldo Kurang (Premium 3D Neo-skeuomorphic) -->
<div class="relative bg-surface rounded-xl p-5 border border-white neumorphic-card flex items-start gap-4 cursor-pointer hover:scale-[0.99] transition-transform">
<!-- Status Indicator Accent -->
<div class="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-error rounded-r-full"></div>
<!-- Micro-Mascot Icon -->
<div class="shrink-0 w-12 h-12 rounded-full neumorphic-inset flex items-center justify-center overflow-hidden bg-surface-container-low p-1">
<img alt="Alert Cone Mascot" class="w-full h-full object-contain" data-alt="A 3D glossy orange traffic cone mascot with a metallic navy blue ring. The cone is tilted slightly to express an alert or warning state. The lighting is soft and studio-quality, emphasizing the tactile precision and claymorphism aesthetic. Rendered on a clean white background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWo-uJTj6ZYTrZrqCUzfmTseuGTyzb2amvyJ6tlKb7qVLipNSkEKbTCTaC_2FoZSzQqeyXlo7r1eVROJUAvp6rU9KFNfStl8O9w3lhnI3NPCRtxZHtFowu3MUlWHymIDGWe8u3pS_lcDOW7di1NwRAO8jiEdQAk6s72J8Auts_fj34qjri5M20APJDUrz6ZfziFTrU_6lZuoHQQOIZGPo2LWBBO0he0efO7VB71NS4b4byqBkJ4t_dS2ToGZQOqw5Vqfcps6c6kmxJ"/>
</div>
<!-- Content -->
<div class="flex-1 min-w-0">
<div class="flex justify-between items-start mb-1">
<h3 class="font-title-md text-title-md text-primary truncate pr-2">Saldo Anda Kurang</h3>
<span class="font-label-md text-label-md text-outline-variant whitespace-nowrap">Just now</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                        Saldo MARKIR Anda tidak mencukupi untuk pembayaran parkir di Mall Kelapa Gading. Silakan top-up.
                    </p>
<div class="mt-3 flex gap-2">
<button class="px-4 py-1.5 bg-error text-white font-label-md text-label-md rounded-lg shadow-[0_4px_0_#93000a] active:translate-y-[2px] active:shadow-[0_2px_0_#93000a] transition-all">
                            Top-up Sekarang
                        </button>
</div>
</div>
</div>
<!-- Standard Notification Card 1 -->
<div class="bg-surface rounded-xl p-5 border border-white neumorphic-card flex items-start gap-4 opacity-80">
<div class="shrink-0 w-12 h-12 rounded-full neumorphic-inset flex items-center justify-center bg-surface-container-low text-primary">
<span class="material-symbols-outlined">check_circle</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex justify-between items-start mb-1">
<h3 class="font-title-md text-title-md text-on-surface truncate pr-2">Pembayaran Berhasil</h3>
<span class="font-label-md text-label-md text-outline-variant whitespace-nowrap">2h ago</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                        Pembayaran parkir sebesar Rp 5.000 (LUNAS) di Central Park.
                    </p>
</div>
</div>
<!-- Standard Notification Card 2 -->
<div class="bg-surface rounded-xl p-5 border border-white neumorphic-card flex items-start gap-4 opacity-80">
<div class="shrink-0 w-12 h-12 rounded-full neumorphic-inset flex items-center justify-center bg-surface-container-low text-secondary">
<span class="material-symbols-outlined">directions_car</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex justify-between items-start mb-1">
<h3 class="font-title-md text-title-md text-on-surface truncate pr-2">Sesi Parkir Dimulai</h3>
<span class="font-label-md text-label-md text-outline-variant whitespace-nowrap">Yesterday</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                        Kendaraan B 1234 XYZ telah memasuki area parkir Grand Indonesia.
                    </p>
</div>
</div>
<!-- Standard Notification Card 3 -->
<div class="bg-surface rounded-xl p-5 border border-white neumorphic-card flex items-start gap-4 opacity-80">
<div class="shrink-0 w-12 h-12 rounded-full neumorphic-inset flex items-center justify-center bg-surface-container-low text-tertiary">
<span class="material-symbols-outlined">campaign</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex justify-between items-start mb-1">
<h3 class="font-title-md text-title-md text-on-surface truncate pr-2">Promo Akhir Pekan!</h3>
<span class="font-label-md text-label-md text-outline-variant whitespace-nowrap">Oct 12</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                        Dapatkan cashback hingga 20% untuk top-up saldo minimum Rp 50.000.
                    </p>
</div>
</div>
</div>
<!-- Drawer Handle / Indicator -->
<div class="w-full py-3 flex justify-center border-t border-outline-variant/20 bg-[#F5F7FA] rounded-b-3xl">
<div class="w-12 h-1.5 bg-outline-variant/50 rounded-full"></div>
</div>
</div>
</body></html>

<!-- A high-end 3D claymorphic miniature icon of a friendly orange traffic cone mascot with a metallic blue ring standing next to a small, glossy 3D gray car. Soft rounded edges, high tactile depth, studio lighting on a neutral light gray background. -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Home</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed": "#ffdcc0",
                        "surface-container-lowest": "#ffffff",
                        "error": "#ba1a1a",
                        "secondary-container": "#ff850d",
                        "on-background": "#181c20",
                        "surface-tint": "#006399",
                        "secondary-fixed": "#ffdcc6",
                        "inverse-primary": "#94ccff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-surface": "#181c20",
                        "tertiary": "#864a00",
                        "on-primary-container": "#f3f7ff",
                        "on-tertiary-container": "#fff6f1",
                        "on-secondary": "#ffffff",
                        "on-tertiary": "#ffffff",
                        "surface-container-low": "#f1f4f9",
                        "inverse-on-surface": "#eef1f6",
                        "on-primary": "#ffffff",
                        "surface-container": "#ebeef4",
                        "on-error-container": "#93000a",
                        "surface-variant": "#e0e2e8",
                        "background": "#f7f9ff",
                        "on-error": "#ffffff",
                        "primary": "#005d90",
                        "on-surface-variant": "#404850",
                        "tertiary-fixed-dim": "#ffb877",
                        "tertiary-container": "#a95f00",
                        "surface-bright": "#f7f9ff",
                        "on-secondary-fixed-variant": "#713700",
                        "primary-fixed": "#cde5ff",
                        "on-secondary-container": "#602e00",
                        "primary-fixed-dim": "#94ccff",
                        "outline-variant": "#bfc7d1",
                        "on-secondary-fixed": "#301400",
                        "surface-container-high": "#e6e8ee",
                        "inverse-surface": "#2d3135",
                        "surface": "#f7f9ff",
                        "surface-container-highest": "#e0e2e8",
                        "on-primary-fixed-variant": "#004b74",
                        "error-container": "#ffdad6",
                        "secondary": "#954a00",
                        "on-tertiary-fixed": "#2e1600",
                        "surface-dim": "#d7dae0",
                        "outline": "#707881",
                        "secondary-fixed-dim": "#ffb784",
                        "primary-container": "#0077b6",
                        "on-primary-fixed": "#001d32"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "unit": "8px",
                        "stack-sm": "8px",
                        "container-padding": "24px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "body-lg": ["Inter"],
                        "headline-md": ["Lexend"],
                        "title-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "display-lg-mobile": ["Lexend"],
                        "body-md": ["Inter"],
                        "display-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #FFFFFF; /* Override surface for specific request */
        }
        /* Claymorphism & Neumorphism Utilities */
        .clay-btn {
            box-shadow: inset 0px -4px 0px rgba(0,0,0,0.2), inset 0px 4px 0px rgba(255,255,255,0.3), 0px 8px 16px rgba(255, 133, 13, 0.4);
            transition: all 0.2s ease;
        }
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: inset 0px -2px 0px rgba(0,0,0,0.2), inset 0px 2px 0px rgba(255,255,255,0.3), 0px 4px 8px rgba(255, 133, 13, 0.4);
        }
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
            background: #F5F7FA;
        }
        .neumorphic-inset {
            box-shadow: inset -4px -4px 8px #FFFFFF, inset 4px 4px 8px #D1D9E6;
            background: #F5F7FA;
        }
        
        /* Gradient for Balance Card */
        .bg-balance-gradient {
            background: linear-gradient(135deg, #0077b6 0%, #005d90 100%);
        }
        
        /* Hide scrollbar for grid */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="text-on-surface font-body-md antialiased pb-24 selection:bg-primary-fixed selection:text-on-primary-fixed">
<!-- TopAppBar -->
<header class="bg-surface-container-lowest top-0 sticky z-40 flex justify-between items-center px-container-padding py-stack-md w-full transition-transform active:scale-95">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-[24px]">local_parking</span>
<span class="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary">MARKIR</span>
</div>
<button class="text-primary font-title-lg text-title-lg hover:opacity-80">
            Skip
        </button>
</header>
<main class="px-container-padding flex flex-col gap-stack-lg mt-unit">
<!-- Greeting Section -->
<section class="flex flex-col gap-unit">
<p class="font-body-lg text-body-lg text-on-surface-variant">Selamat Datang,</p>
<h1 class="font-headline-md text-headline-md text-on-surface">Budi Santoso</h1>
</section>
<!-- Balance Card (Claymorphism/Gradient) -->
<section class="bg-balance-gradient rounded-[24px] p-container-padding flex flex-col gap-stack-md shadow-[0_16px_32px_rgba(0,93,144,0.3)] relative overflow-hidden">
<!-- Decorative elements inside card -->
<div class="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
<div class="absolute -left-8 -bottom-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
<div class="flex flex-col gap-unit z-10">
<span class="font-body-md text-body-md text-on-primary/80">Saldo MARKIR</span>
<span class="font-headline-md text-headline-md text-on-primary">Rp 0</span>
</div>
<button class="clay-btn bg-secondary-container text-on-secondary-container font-title-lg text-title-lg py-3 px-6 rounded-xl self-start flex items-center gap-2 z-10">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add_circle</span>
                Top Up
            </button>
</section>
<!-- Active Tracking Widget (Neumorphic) -->
<section class="neumorphic-card rounded-[24px] p-4 flex items-center gap-4 relative overflow-hidden">
<div class="w-16 h-16 shrink-0 relative flex items-center justify-center">
<img alt="Guard Cone Mascot" class="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)]" src="https://lh3.googleusercontent.com/aida/ADBb0ujzxgGZJMcsEsKR5lsKNoyXS7lRgOmLS2Iz8ji5_fqx85Ed7N_2VUqgMTNJI78WZa-yDYBM3Z-mhDjVee9evPjPH7-m7Cn3LsfsxFCx8OR_s2TQdSYd7T6KDdTmXODb7HOdirjMs53ki4IukBl4Ky1HFiHvscwB9y55AXL_JD_OPeL1SzVdi-tBPxUTad9NOqAd3f0N52abjg6o5AZmGFYjqaZHcgGSYuVVhDeL_RRcOffzZVo2TluErps2"/>
</div>
<div class="flex flex-col gap-1 flex-1">
<div class="flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-secondary-container animate-pulse shadow-[0_0_8px_#ff850d]"></span>
<span class="font-label-md text-label-md text-on-surface-variant uppercase">Parkir Aktif</span>
</div>
<div class="flex justify-between items-end">
<span class="font-title-lg text-title-lg text-primary">01:24:05</span>
<span class="font-label-md text-label-md text-primary font-bold">EST: RP 3.000</span>
</div>
</div>
</section>
<!-- Operational Modules Grid -->
<section class="grid grid-cols-4 gap-x-4 gap-y-6">
<!-- Module 1 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Scan QR</span>
</button>
<!-- Module 2 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">receipt_long</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Tagihan</span>
</button>
<!-- Module 3 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">history</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Riwayat</span>
</button>
<!-- Module 4 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">location_on</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Lokasi</span>
</button>
<!-- Module 5 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">directions_car</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Kendaraan</span>
</button>
<!-- Module 6 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">help</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Bantuan</span>
</button>
<!-- Module 7 -->
<button class="flex flex-col items-center gap-2 group">
<div class="w-14 h-14 rounded-2xl neumorphic-card flex items-center justify-center text-primary group-active:neumorphic-inset transition-all duration-200">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">more_horiz</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Lainnya</span>
</button>
</section>
</main>
<!-- BottomNavBar -->
<nav class="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-surface shadow-[0_-8px_20px_#D1D9E6] rounded-t-xl z-50">
<button class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-4 py-2 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] active:translate-y-[2px] active:shadow-none transition-all duration-200">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="font-label-md text-label-md mt-1">Home</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-high transition-colors active:translate-y-[2px] transition-all duration-200">
<span class="material-symbols-outlined">history</span>
<span class="font-label-md text-label-md mt-1">History</span>
</button>
<!-- Center Mascot Action (Placeholder for Guard Cone per prompt) -->
<div class="relative -top-6 flex items-center justify-center">
<button class="w-16 h-16 rounded-full bg-surface shadow-[0_8px_16px_rgba(0,0,0,0.1)] flex items-center justify-center border-4 border-surface-container-lowest z-10 active:scale-95 transition-transform">
<img alt="Mascot FAB" class="w-12 h-12 object-contain drop-shadow-md" src="https://lh3.googleusercontent.com/aida/ADBb0ujzxgGZJMcsEsKR5lsKNoyXS7lRgOmLS2Iz8ji5_fqx85Ed7N_2VUqgMTNJI78WZa-yDYBM3Z-mhDjVee9evPjPH7-m7Cn3LsfsxFCx8OR_s2TQdSYd7T6KDdTmXODb7HOdirjMs53ki4IukBl4Ky1HFiHvscwB9y55AXL_JD_OPeL1SzVdi-tBPxUTad9NOqAd3f0N52abjg6o5AZmGFYjqaZHcgGSYuVVhDeL_RRcOffzZVo2TluErps2"/>
</button>
</div>
<button class="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-high transition-colors active:translate-y-[2px] transition-all duration-200">
<span class="material-symbols-outlined">account_balance_wallet</span>
<span class="font-label-md text-label-md mt-1">Wallet</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-high transition-colors active:translate-y-[2px] transition-all duration-200">
<span class="material-symbols-outlined">person</span>
<span class="font-label-md text-label-md mt-1">Profile</span>
</button>
</nav>
</body></html>

<!-- User Dashboard - Active Tracking (Light) v2 -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Mobile Dashboard</title>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ffb4ab",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "tertiary-fixed": "#ffdcc0",
                        "on-secondary-container": "#572900",
                        "on-surface-variant": "#bfc7d1",
                        "secondary": "#ffb784",
                        "primary": "#94ccff",
                        "on-error-container": "#ffdad6",
                        "inverse-surface": "#e0e2e8",
                        "tertiary": "#ffb877",
                        "outline-variant": "#404850",
                        "on-secondary": "#502500",
                        "on-primary-fixed": "#001d32",
                        "primary-container": "#0077b6",
                        "inverse-primary": "#006399",
                        "background": "#101418",
                        "on-tertiary-fixed": "#2e1600",
                        "surface-container-high": "#272a2f",
                        "on-tertiary": "#4b2700",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-variant": "#31353a",
                        "surface-dim": "#101418",
                        "on-primary-container": "#f3f7ff",
                        "surface-tint": "#94ccff",
                        "secondary-container": "#f47d00",
                        "primary-fixed": "#cde5ff",
                        "on-primary": "#003352",
                        "secondary-fixed-dim": "#ffb784",
                        "on-secondary-fixed": "#301400",
                        "outline": "#8a919b",
                        "inverse-on-surface": "#2d3135",
                        "surface-container-lowest": "#0b0f12",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "surface-bright": "#36393e",
                        "secondary-fixed": "#ffdcc6",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#690005",
                        "surface-container": "#1c2024",
                        "on-tertiary-container": "#fff6f1",
                        "surface": "#101418",
                        "on-background": "#e0e2e8",
                        "surface-container-highest": "#31353a",
                        "on-surface": "#e0e2e8",
                        "surface-container-low": "#181c20",
                        "error-container": "#93000a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xl": "64px",
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "base": "8px",
                        "sm": "12px",
                        "md": "24px",
                        "lg": "40px",
                        "gutter": "16px",
                        "margin-desktop": "48px"
                    },
                    "fontFamily": {
                        "display-lg": ["Lexend"],
                        "body-md": ["Lexend"],
                        "headline-lg-mobile": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "headline-lg": ["Lexend"],
                        "title-md": ["Lexend"],
                        "body-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #000000;
        }
        .neumorphic-extruded {
            box-shadow: -2px -2px 6px rgba(255, 255, 255, 0.05), 4px 4px 10px rgba(0, 0, 0, 0.8);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .neumorphic-inset {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.8), inset -2px -2px 6px rgba(255, 255, 255, 0.05);
        }
        .accent-glow {
            box-shadow: 0 0 15px rgba(244, 125, 0, 0.5);
        }
        .glass-panel {
            background: rgba(28, 32, 36, 0.7);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        /* Custom scrollbar to hide it but keep functionality if needed */
        ::-webkit-scrollbar {
            width: 0px;
            background: transparent;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-[#000000] text-on-surface antialiased min-h-screen flex flex-col font-body-md selection:bg-secondary-container selection:text-on-secondary-container">
<!-- TopAppBar -->
<header class="w-full top-0 sticky shadow-[inset_1px_1px_0px_rgba(255,255,255,0.1)] bg-surface-container flex justify-between items-center px-margin-mobile py-sm z-50 shadow-[4px_4px_10px_#000000,_-2px_-2px_8px_rgba(255,255,255,0.05)] md:hidden">
<div class="flex items-center gap-sm">
<img alt="Profile" class="w-10 h-10 rounded-full border border-white/10 object-cover" data-alt="A close-up studio portrait of an active individual looking determined. Shot with dramatic, high-contrast lighting that emphasizes the contours of their face. The lighting features deep shadows and bright, almost neon highlights, fitting an ultra-modern, dark pneumatic aesthetic. The background is pure black void, making the subject pop intensely." src="https://lh3.googleusercontent.com/aida-public/AB6AXuATcoTA5lFv3bi3vRbJG8A4KIrpyNPShNYTQ-v2jq3TaRE_qYsj7TPsrWFVVAI2kDJ7iXiOmT-XQ3PlT5cCJukyUbmClAMra7g2XkoPvyeZr_xbg1DLvWhFxthzxM8UnZWIsMA8m342OA5yS10aeNo8vgQVz1rsrgPP9Nk0AJtaEb9t48tk4fX1IQwDBkq4AI-QKujHjO0Qx7QYLszcc5axaa6ZWO8Yr9xhYiAl_cHOtbaCTYErR81QDKT8yauIuVOHXyvrZSCXaaCE"/>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-black tracking-tighter">MARKIR</h1>
</div>
<button class="text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform w-10 h-10 flex items-center justify-center rounded-full neumorphic-extruded bg-surface-container">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</header>
<!-- Desktop Header (Hidden on Mobile) -->
<header class="hidden md:flex w-full top-0 sticky bg-surface-container justify-between items-center px-margin-desktop py-md z-50 shadow-[4px_4px_10px_#000000,_-2px_-2px_8px_rgba(255,255,255,0.05)] border-b border-white/5">
<h1 class="font-headline-lg text-headline-lg text-on-surface font-black tracking-tighter">MARKIR</h1>
<nav class="flex gap-lg">
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Find</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Wallet</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Scan</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">History</a>
<a class="text-on-surface-variant font-title-md hover:text-primary transition-colors" href="#">Settings</a>
</nav>
<div class="flex items-center gap-md">
<button class="text-on-surface-variant hover:text-primary transition-colors w-10 h-10 flex items-center justify-center rounded-full neumorphic-extruded bg-surface-container">
<span class="material-symbols-outlined">notifications</span>
</button>
<img alt="Profile" class="w-12 h-12 rounded-full border border-white/10 object-cover" data-alt="A close-up studio portrait of an active individual looking determined. Shot with dramatic, high-contrast lighting that emphasizes the contours of their face. The lighting features deep shadows and bright, almost neon highlights, fitting an ultra-modern, dark pneumatic aesthetic. The background is pure black void, making the subject pop intensely." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZeXiNLaLnYV63af2z_c_U1J8E-dXj3pOJvQn89hE3nuS3YjEzYUSWshJIu7vQibYy1l5Hr9wUy-Un4qdersHhRDE1GIgpLSZIrECQxOa_VE2hRL1yeKn8iaIM6R3GRyi66FxK3nDnRv2OnycsWeMsxSm4PeYyCFtGn2d3t-JwPRpIbwKtvzfsIqJYG7by38FOjnzb1BQtlArPIkjku5gKVdxhq8uNeX6Rb6ta70kfVv61Sl_RN9e2yKc2CJCCKcejxTuh84J4fGpS"/>
</div>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow px-margin-mobile md:px-margin-desktop py-md pb-32 max-w-[1440px] mx-auto w-full flex flex-col gap-md">
<!-- Greeting Section -->
<section class="flex flex-col gap-xs pt-4">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface md:font-display-lg md:text-display-lg">Hello, <span class="text-primary">User</span></h2>
<p class="font-body-md text-body-md text-on-surface-variant">Ready to hit the road?</p>
</section>
<!-- E-Wallet Card -->
<section class="relative w-full rounded-2xl bg-[#121212] overflow-hidden p-[1px] neumorphic-extruded">
<!-- Glossy Edge Container -->
<div class="absolute inset-0 bg-gradient-to-br from-[#0077B6]/40 to-transparent pointer-events-none rounded-2xl"></div>
<div class="relative bg-surface-container w-full h-full rounded-[15px] p-md flex flex-col gap-sm z-10 border-t border-white/5">
<div class="flex justify-between items-center">
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="material-symbols-outlined text-primary">account_balance_wallet</span>
<span class="font-label-caps text-label-caps uppercase tracking-widest">Markir Balance</span>
</div>
<span class="material-symbols-outlined text-outline-variant text-[20px]">more_horiz</span>
</div>
<div class="flex justify-between items-end mt-2">
<div class="flex flex-col">
<span class="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface tracking-tight md:font-display-lg md:text-display-lg">Rp 0</span>
</div>
<button class="bg-secondary-container hover:bg-secondary transition-colors text-on-secondary-container px-sm py-2 rounded-lg flex items-center gap-xs font-title-md text-body-md font-semibold accent-glow active:scale-95 border-t border-white/20 shadow-lg">
<span class="material-symbols-outlined text-[18px]">add</span>
                        Top Up
                    </button>
</div>
</div>
</section><section class="relative w-full rounded-xl bg-[#1A1A1D] neumorphic-extruded overflow-hidden p-md flex items-center gap-md border-t border-white/10">
<!-- Specular Edge Highlight Effect -->
<div class="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/5 pointer-events-none"></div>
<!-- Left Side: 3D Miniature Icon -->
<div class="relative w-20 h-20 flex-shrink-0">
<img alt="Live Tracking Icon" class="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(244,125,0,0.4)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7AfdbqoLUC9a8xAX89tkMp_Oigg273i3wfYitVywWrpRGn1RJHeNLtIaS9OU3J6XKTdM9kHO8r4kGvWq3xO_2YJbTSBe_m7tipf3HV6BQa1i9C55xtoJbXtlA2jsaXg5tiZoa29VBzd3fuonaDcZwpoajsWbgGmqbND61gBa7EhjWaWkH_6X4VYZuPDIgWkt6Ch12aeflJez-si57xZ6CULn4g1WObPqPNnQ0rAY5d75aVEjUkpyaaXdhjCDMYaZfhWU9-s8enRxf"/>
</div>
<!-- Right Side: Tracking Info -->
<div class="flex flex-col justify-center">
<div class="flex flex-col gap-0.5">
<p class="font-headline-lg-mobile text-[18px] text-white font-bold tracking-tight">
                Durasi: <span class="text-white">01:24:05</span>
</p>
<p class="font-title-md text-[16px] text-secondary font-bold">
                Estimasi Tarif: <span class="text-secondary">Rp 3.000</span>
</p>
</div>
<div class="flex items-center gap-1.5 mt-1">
<span class="flex h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
<span class="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Live Tracking</span>
</div>
</div>
</section>
<!-- Action Grid (Bento Style) -->
<section class="grid grid-cols-4 gap-base md:gap-md mt-sm">
<!-- Grid Item 1 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Park</span>
</button>
<!-- Grid Item 2 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">two_wheeler</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Valet</span>
</button>
<!-- Grid Item 3 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">confirmation_number</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Tickets</span>
</button>
<!-- Grid Item 4 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">ev_station</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">EV Charge</span>
</button>
<!-- Grid Item 5 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">shield</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Insurance</span>
</button>
<!-- Grid Item 6 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">local_car_wash</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Wash</span>
</button>
<!-- Grid Item 7 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">receipt_long</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">Receipts</span>
</button>
<!-- Grid Item 8 -->
<button class="bg-surface-container rounded-xl aspect-square flex flex-col items-center justify-center gap-xs neumorphic-extruded hover:bg-surface-container-high transition-all active:neumorphic-inset group">
<div class="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center group-hover:text-primary text-on-surface-variant transition-colors shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">more_horiz</span>
</div>
<span class="font-label-caps text-[10px] uppercase text-on-surface-variant group-hover:text-on-surface transition-colors">More</span>
</button>
</section>
<!-- Quick Status Card (Glassmorphism) -->
<section class="mt-md rounded-xl p-md flex items-center justify-between neumorphic-inset bg-surface-dim">
<div class="flex items-center gap-sm">
<div class="w-3 h-3 rounded-full bg-primary animate-pulse accent-glow"></div>
<div class="flex flex-col">
<span class="font-body-md text-on-surface-variant text-[12px]">Vehicle Status</span>
<span class="font-title-md text-on-surface">Parked Securely</span>
</div>
</div>
<button class="text-primary text-sm font-semibold hover:text-primary-fixed transition-colors">View Map</button>
</section>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="fixed bottom-0 w-full rounded-t-xl border-t border-white/5 bg-surface-container shadow-[0_-4px_12px_#000000] z-50 flex justify-around items-end pb-4 pt-2 px-2 h-20 md:hidden">
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">search</span>
<span class="font-label-caps text-[10px]">Find</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">account_balance_wallet</span>
<span class="font-label-caps text-[10px]">Wallet</span>
</button>
<!-- Center FAB Spacer -->
<div class="w-16 h-full pointer-events-none relative">
<!-- FAB is positioned absolutely relative to the nav -->
<button class="pointer-events-auto absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center neumorphic-extruded accent-glow active:scale-95 transition-all z-50 border-t border-white/30">
<span class="material-symbols-outlined text-on-secondary-container text-3xl shadow-lg" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</button>
</div>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">history</span>
<span class="font-label-caps text-[10px]">History</span>
</button>
<button class="flex flex-col items-center justify-center text-outline dark:text-outline hover:text-primary-fixed-dim transition-colors w-16 group">
<span class="material-symbols-outlined mb-1 group-active:scale-95 transition-transform" style="font-variation-settings: 'FILL' 0;">settings</span>
<span class="font-label-caps text-[10px]">Settings</span>
</button>
</nav>
</body></html>
<!-- Expanded Menu (Light) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Dashboard</title>
<!-- Google Fonts & Material Symbols -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "surface-container-low": "#f1f4f9",
                        "surface": "#f7f9ff",
                        "on-primary": "#ffffff",
                        "inverse-on-surface": "#eef1f6",
                        "secondary": "#954a00",
                        "primary-container": "#0077b6",
                        "on-primary-container": "#f3f7ff",
                        "primary": "#005d90",
                        "on-secondary-fixed-variant": "#713700",
                        "error": "#ba1a1a",
                        "outline-variant": "#bfc7d1",
                        "primary-fixed-dim": "#94ccff",
                        "on-error-container": "#93000a",
                        "inverse-primary": "#94ccff",
                        "outline": "#707881",
                        "on-secondary-container": "#602e00",
                        "secondary-container": "#ff850d",
                        "tertiary-fixed-dim": "#ffb877",
                        "secondary-fixed": "#ffdcc6",
                        "surface-variant": "#e0e2e8",
                        "surface-container-lowest": "#ffffff",
                        "surface-container-high": "#e6e8ee",
                        "surface-container-highest": "#e0e2e8",
                        "surface-dim": "#d7dae0",
                        "surface-tint": "#006399",
                        "error-container": "#ffdad6",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-secondary": "#ffffff",
                        "on-error": "#ffffff",
                        "on-background": "#181c20",
                        "on-primary-fixed-variant": "#004b74",
                        "on-primary-fixed": "#001d32",
                        "surface-bright": "#f7f9ff",
                        "on-tertiary-fixed": "#2e1600",
                        "tertiary-fixed": "#ffdcc0",
                        "tertiary": "#864a00",
                        "on-surface-variant": "#404850",
                        "on-surface": "#181c20",
                        "surface-container": "#ebeef4",
                        "on-tertiary-container": "#fff6f1",
                        "on-tertiary": "#ffffff",
                        "primary-fixed": "#cde5ff",
                        "on-secondary-fixed": "#301400",
                        "tertiary-container": "#a95f00",
                        "secondary-fixed-dim": "#ffb784",
                        "inverse-surface": "#2d3135",
                        "background": "#f7f9ff"
                    },
                    borderRadius: {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px",
                        "3xl": "1.5rem"
                    },
                    spacing: {
                        "unit": "8px",
                        "stack-md": "16px",
                        "gutter": "16px",
                        "stack-sm": "8px",
                        "stack-lg": "32px",
                        "container-padding": "24px"
                    },
                    fontFamily: {
                        "headline-md": ["Lexend"],
                        "display-lg-mobile": ["Lexend"],
                        "title-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "label-md": ["Inter"]
                    },
                    fontSize: {
                        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
                        "display-lg-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.02em", fontWeight: "700" }],
                        "title-lg": ["20px", { lineHeight: "28px", fontWeight: "600" }],
                        "display-lg": ["40px", { lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: "700" }],
                        "body-md": ["14px", { lineHeight: "20px", fontWeight: "400" }],
                        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "600" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Neumorphic & Claymorphic Utilities */
        .neu-card {
            box-shadow: 8px 8px 20px #D1D9E6, -8px -8px 20px #FFFFFF;
        }
        .clay-icon-blue {
            box-shadow: inset 3px 3px 6px rgba(255, 255, 255, 0.4), inset -3px -3px 6px rgba(0, 0, 0, 0.2), 4px 4px 10px rgba(0, 119, 182, 0.3);
            background: linear-gradient(135deg, #0096c7, #0077b6);
        }
        .clay-icon-orange {
            box-shadow: inset 3px 3px 6px rgba(255, 255, 255, 0.4), inset -3px -3px 6px rgba(0, 0, 0, 0.2), 4px 4px 10px rgba(247, 127, 0, 0.3);
            background: linear-gradient(135deg, #f79d65, #f77f00);
        }
        .neu-pressed {
            box-shadow: inset 4px 4px 8px #D1D9E6, inset -4px -4px 8px #FFFFFF;
        }
        
        /* Mascot Container Glow */
        .mascot-glow {
            filter: drop-shadow(0 0 15px rgba(247, 127, 0, 0.4));
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface text-on-surface min-h-screen flex flex-col font-body-md overflow-x-hidden selection:bg-primary selection:text-on-primary">
<!-- TopAppBar Shared Component -->
<header class="flex justify-between items-center px-container-padding h-16 w-full fixed top-0 z-50 shadow-[0px_4px_10px_rgba(0,0,0,0.5)] bg-background">
<button class="hover:opacity-80 transition-opacity active:scale-95 duration-150 ease-in-out p-2 rounded-full active:bg-surface-variant">
<span class="material-symbols-outlined text-primary">menu</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tighter italic">MARKIR</h1>
<button class="hover:opacity-80 transition-opacity active:scale-95 duration-150 ease-in-out">
<img alt="User Avatar" class="w-8 h-8 rounded-full border-2 border-primary shadow-sm" data-alt="A small, circular avatar portrait of a modern user. The lighting is soft and professional, set against a subtle, light background. The image style is realistic and high quality, matching a premium application interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwhCjarE9-blyKRhPiQ9ilx4CjQb-rkFzDZzK94nZUi31WuF5rPX9jDny3BmSZqtcqDRbx75Z6H7b8YJ-XXrv6_MYB_tr8NF-LKHHbOM9qN8bnsveAcQ9iKi6eYIdk3iLJVI98aBeZswnKGoNhdcYLTlXl6Ny8NCJDNVjmVBI3dL4OWu2Du8QPrkneqiPQmQENcvUpSttxETLEOLURJclKUCdIkpFszhvIKBylQe8pv5NajslqJ_bEEDEDB9MTq8LUTHBnoZSC_XT-"/>
</button>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow pt-[88px] pb-[100px] px-container-padding w-full max-w-screen-md mx-auto relative z-10">
<!-- Welcome Section -->
<div class="mb-8">
<h2 class="font-headline-md text-headline-md text-primary-fixed mb-1">Welcome back,</h2>
<p class="font-title-lg text-title-lg text-on-surface">What do you need today?</p>
</div>
<!-- 8-Module Grid -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-[24px]">
<!-- Module 1: Parkir -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-blue flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Parkir</span>
</div>
<!-- Module 2: Valet -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-orange flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">key</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Valet</span>
</div>
<!-- Module 3: Tiket -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-blue flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">confirmation_number</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Tiket</span>
</div>
<!-- Module 4: Listrik -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-orange flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">electric_car</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Listrik</span>
</div>
<!-- Module 5: Asuransi -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-blue flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">health_and_safety</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Asuransi</span>
</div>
<!-- Module 6: Cuci Mobil -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-orange flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">local_car_wash</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Cuci Mobil</span>
</div>
<!-- Module 7: Riwayat -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-blue flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">history</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Riwayat</span>
</div>
<!-- Module 8: Bantuan -->
<div class="neu-card bg-surface rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 aspect-square cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-2 active:neu-pressed group">
<div class="w-16 h-16 rounded-full clay-icon-orange flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">help</span>
</div>
<span class="font-label-md text-label-md text-on-surface font-bold tracking-wide">Bantuan</span>
</div>
</div>
</main>
<!-- BottomNavBar Shared Component -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-4 pb-4 pt-4 bg-surface-container/95 backdrop-blur-md rounded-t-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.1),0_-4px_12px_rgba(0,0,0,0.5)] h-[80px]">
<!-- Home (Active Semantic Intent for Dashboard) -->
<button class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full p-3 shadow-[0_0_15px_rgba(244,125,0,0.4)] hover:opacity-80 transition-opacity active:scale-95 duration-150 ease-in-out w-16 mb-2">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="font-label-md text-label-md text-[10px] mt-1">Home</span>
</button>
<!-- Search -->
<button class="flex flex-col items-center justify-center text-outline p-2 hover:text-primary-fixed-dim transition-colors mb-2">
<span class="material-symbols-outlined">search</span>
<span class="font-label-md text-label-md text-[10px] mt-1">Search</span>
</button>
<!-- MARKIR (Mascot / Floating Action Button equivalent) -->
<div class="relative -top-8 flex flex-col items-center justify-center z-10 mascot-glow">
<button class="w-[84px] h-[84px] bg-surface rounded-full flex items-center justify-center shadow-[8px_8px_16px_#D1D9E6,-8px_-8px_16px_#FFFFFF] border-4 border-surface-container active:scale-95 transition-transform">
<img alt="Guard Cone Mascot" class="w-14 h-14 object-cover rounded-full drop-shadow-md" data-alt="A highly stylized, 3D claymorphic rendering of a friendly traffic cone mascot. The cone is glossy vibrant orange with a distinct, shiny marine blue reflective ring around its center. It is set against a clean, studio-lit pure white background, casting a soft shadow that emphasizes its tactile, squishy physical form. The overall aesthetic is premium, modern, and playful." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWszIs_FiwQFBQ5PmU5b5NV7F3dRzbdqXXWYnIjPkTAChAlwbuYPhDqqVW_D1j9LrpobrX2mcgVJ0O15a89StAAb0PDMZg8BPwf7a1UclpF9J-6_0exRGWtbzFuRJimltmHraFMYsYAdiiBTWKybTILhFZFMfQ5AMbB0nIJYgBMiWj3p3BdbEWxv41lCFdf-9y1FNYvytIQWF5Le-dOutyTfSTSLDPRLqWNEN-_QXIstbF-lw1noUozsj6pPQ758c19RUuzKlvY479"/>
</button>
<span class="font-label-md text-label-md text-primary mt-1 absolute -bottom-5 font-bold tracking-widest">MARKIR</span>
</div>
<!-- History -->
<button class="flex flex-col items-center justify-center text-outline p-2 hover:text-primary-fixed-dim transition-colors mb-2">
<span class="material-symbols-outlined">receipt_long</span>
<span class="font-label-md text-label-md text-[10px] mt-1">History</span>
</button>
<!-- Profile -->
<button class="flex flex-col items-center justify-center text-outline p-2 hover:text-primary-fixed-dim transition-colors mb-2">
<span class="material-symbols-outlined">person</span>
<span class="font-label-md text-label-md text-[10px] mt-1">Profile</span>
</button>
</nav>
</body></html>

<!-- Expanded Menu (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Full Screen Menu</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "tertiary-container": "#a95f00",
                      "secondary-fixed-dim": "#ffb784",
                      "inverse-surface": "#e0e2e8",
                      "background": "#101418",
                      "primary-fixed": "#cde5ff",
                      "on-tertiary-container": "#fff6f1",
                      "on-tertiary": "#4b2700",
                      "surface-container": "#1c2024",
                      "on-surface": "#e0e2e8",
                      "on-secondary-fixed": "#301400",
                      "on-tertiary-fixed": "#2e1600",
                      "surface-bright": "#36393e",
                      "on-primary-fixed": "#001d32",
                      "on-surface-variant": "#bfc7d1",
                      "tertiary": "#ffb877",
                      "tertiary-fixed": "#ffdcc0",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "surface-tint": "#94ccff",
                      "error-container": "#93000a",
                      "surface-dim": "#101418",
                      "on-primary-fixed-variant": "#004b74",
                      "on-background": "#e0e2e8",
                      "on-secondary": "#502500",
                      "on-error": "#690005",
                      "surface-container-highest": "#31353a",
                      "surface-container-high": "#272a2f",
                      "secondary-container": "#f47d00",
                      "surface-variant": "#31353a",
                      "surface-container-lowest": "#0b0f12",
                      "tertiary-fixed-dim": "#ffb877",
                      "secondary-fixed": "#ffdcc6",
                      "error": "#ffb4ab",
                      "primary": "#94ccff",
                      "on-secondary-fixed-variant": "#713700",
                      "on-secondary-container": "#572900",
                      "outline": "#8a919b",
                      "primary-fixed-dim": "#94ccff",
                      "on-error-container": "#ffdad6",
                      "inverse-primary": "#006399",
                      "outline-variant": "#404850",
                      "secondary": "#ffb784",
                      "primary-container": "#0077b6",
                      "surface-container-low": "#181c20",
                      "surface": "#101418",
                      "on-primary": "#003352",
                      "inverse-on-surface": "#2d3135",
                      "on-primary-container": "#f3f7ff"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "base": "8px",
                      "gutter": "16px",
                      "md": "24px",
                      "lg": "40px",
                      "xs": "4px",
                      "xl": "64px",
                      "sm": "12px",
                      "margin-desktop": "48px",
                      "margin-mobile": "20px"
              },
              "fontFamily": {
                      "display-lg": ["Lexend"],
                      "title-md": ["Lexend"],
                      "body-md": ["Lexend"],
                      "body-lg": ["Lexend"],
                      "label-caps": ["Lexend"],
                      "headline-lg": ["Lexend"],
                      "headline-lg-mobile": ["Lexend"]
              },
              "fontSize": {
                      "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "title-md": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
                      "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                      "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                      "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700"}],
                      "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                      "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}]
              }
            },
          },
        }
    </script>
<style>
        body {
            background-color: #000000;
        }
        .neumorphic-recessed {
            background: #101418; /* Surface color */
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.8), inset -2px -2px 6px rgba(255,255,255,0.05);
            border: 1px solid rgba(255, 255, 255, 0.02);
        }
        
        .neumorphic-recessed-glow-blue:hover {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.8), inset -2px -2px 6px rgba(255,255,255,0.05), 0 0 15px rgba(148, 204, 255, 0.2);
            border-color: rgba(148, 204, 255, 0.4);
            transition: all 0.3s ease;
        }

        .neumorphic-recessed-glow-orange:hover {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.8), inset -2px -2px 6px rgba(255,255,255,0.05), 0 0 15px rgba(244, 125, 0, 0.2);
            border-color: rgba(244, 125, 0, 0.4);
            transition: all 0.3s ease;
        }

        .neumorphic-raised {
            background: #101418;
            box-shadow: 4px 4px 10px #000000, -4px -4px 10px rgba(255,255,255,0.05);
            border-top: 1px solid rgba(255,255,255,0.1);
        }

        .fab-glow {
            box-shadow: 0 0 20px rgba(244, 125, 0, 0.5);
        }
        
        /* Ensure TopAppBar doesn't overlap content */
        .pt-safe-top {
            padding-top: calc(4rem + 24px); 
        }
        
        /* Ensure BottomNavBar doesn't overlap content */
        .pb-safe-bottom {
            padding-bottom: calc(4rem + 40px);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="text-on-surface min-h-screen flex flex-col font-body-md antialiased selection:bg-primary selection:text-on-primary">
<!-- TopAppBar -->
<header class="flex justify-between items-center px-margin-mobile h-16 w-full fixed top-0 z-50 shadow-[0px_4px_10px_rgba(0,0,0,0.5)] dark:shadow-none bg-background md:px-margin-desktop transition-all duration-300">
<button class="text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-opacity Active: scale-95 duration-150 ease-in-out p-2 -ml-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-container">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 0;">menu</span>
</button>
<h1 class="font-display-lg text-display-lg text-primary dark:text-primary tracking-tighter italic absolute left-1/2 -translate-x-1/2">MARKIR</h1>
<button class="hover:opacity-80 transition-opacity Active: scale-95 duration-150 ease-in-out focus:outline-none rounded-full overflow-hidden w-10 h-10 border-2 border-surface-variant flex items-center justify-center bg-surface-container-high">
<span class="material-symbols-outlined text-on-surface-variant">person</span>
</button>
</header>
<!-- Main Content Grid -->
<main class="flex-1 w-full max-w-[1440px] mx-auto px-md pt-safe-top pb-safe-bottom">
<div class="grid grid-cols-2 md:grid-cols-4 gap-md md:gap-lg h-full place-content-center">
<!-- Parkir -->
<button class="neumorphic-recessed neumorphic-recessed-glow-blue rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-primary mb-sm drop-shadow-[0_0_8px_rgba(148,204,255,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">local_parking</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300">Parkir</span>
</button>
<!-- Valet -->
<button class="neumorphic-recessed neumorphic-recessed-glow-orange rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-secondary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-secondary-container mb-sm drop-shadow-[0_0_8px_rgba(244,125,0,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">directions_car</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-secondary-container transition-colors duration-300">Valet</span>
</button>
<!-- Tiket -->
<button class="neumorphic-recessed neumorphic-recessed-glow-blue rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-primary mb-sm drop-shadow-[0_0_8px_rgba(148,204,255,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">confirmation_number</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300">Tiket</span>
</button>
<!-- Listrik -->
<button class="neumorphic-recessed neumorphic-recessed-glow-orange rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-secondary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-secondary-container mb-sm drop-shadow-[0_0_8px_rgba(244,125,0,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">ev_station</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-secondary-container transition-colors duration-300">Listrik</span>
</button>
<!-- Asuransi -->
<button class="neumorphic-recessed neumorphic-recessed-glow-blue rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-primary mb-sm drop-shadow-[0_0_8px_rgba(148,204,255,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">health_and_safety</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300">Asuransi</span>
</button>
<!-- Cuci Mobil -->
<button class="neumorphic-recessed neumorphic-recessed-glow-orange rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-secondary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-secondary-container mb-sm drop-shadow-[0_0_8px_rgba(244,125,0,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">local_car_wash</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-secondary-container transition-colors duration-300">Cuci Mobil</span>
</button>
<!-- Riwayat -->
<button class="neumorphic-recessed neumorphic-recessed-glow-blue rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-primary mb-sm drop-shadow-[0_0_8px_rgba(148,204,255,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">history</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300">Riwayat</span>
</button>
<!-- Bantuan -->
<button class="neumorphic-recessed neumorphic-recessed-glow-orange rounded-2xl aspect-square flex flex-col items-center justify-center p-sm group relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-secondary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<span class="material-symbols-outlined text-[48px] text-secondary-container mb-sm drop-shadow-[0_0_8px_rgba(244,125,0,0.3)] group-hover:scale-110 transition-transform duration-300" style="font-variation-settings: 'FILL' 1;">help</span>
<span class="font-title-md text-title-md text-on-surface group-hover:text-secondary-container transition-colors duration-300">Bantuan</span>
</button>
</div>
</main>
<!-- BottomNavBar -->
<nav class="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container/95 backdrop-blur-md rounded-t-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.1),0_-4px_12px_rgba(0,0,0,0.5)]">
<a class="flex flex-col items-center justify-center text-outline dark:text-outline-variant p-2 hover:text-primary-fixed-dim transition-colors" href="#">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">home</span>
<span class="font-label-caps text-label-caps">Home</span>
</a>
<a class="flex flex-col items-center justify-center text-outline dark:text-outline-variant p-2 hover:text-primary-fixed-dim transition-colors" href="#">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">search</span>
<span class="font-label-caps text-label-caps">Search</span>
</a>
<!-- Center FAB / MARKIR Mascot Tab -->
<div class="relative -mt-8">
<a class="flex flex-col items-center justify-center bg-secondary-container dark:bg-secondary text-on-secondary-container dark:text-on-secondary rounded-full p-4 w-16 h-16 shadow-[0_0_15px_rgba(244,125,0,0.4)] fab-glow border-2 border-surface-container Active: inset-shadow-sm scale-90 duration-200" href="#">
<span class="material-symbols-outlined text-[32px]" style="font-variation-settings: 'FILL' 1;">pets</span>
<!-- Text removed for visual focus on mascot, can be added back if strict adherence to label array is required despite layout constraints -->
</a>
<span class="absolute -bottom-5 left-1/2 -translate-x-1/2 font-label-caps text-label-caps text-secondary font-bold">MARKIR</span>
</div>
<a class="flex flex-col items-center justify-center text-outline dark:text-outline-variant p-2 hover:text-primary-fixed-dim transition-colors" href="#">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">receipt_long</span>
<span class="font-label-caps text-label-caps">History</span>
</a>
<a class="flex flex-col items-center justify-center text-outline dark:text-outline-variant p-2 hover:text-primary-fixed-dim transition-colors" href="#">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">person</span>
<span class="font-label-caps text-label-caps">Profile</span>
</a>
</nav>
</body></html>

<!-- User Dashboard - Active Tracking (Light) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Home</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ba1a1a",
                        "tertiary-container": "#a95f00",
                        "on-primary-fixed-variant": "#004b74",
                        "tertiary-fixed": "#ffdcc0",
                        "on-secondary-container": "#602e00",
                        "secondary": "#954a00",
                        "primary": "#005d90",
                        "on-error-container": "#93000a",
                        "inverse-surface": "#2d3135",
                        "on-surface-variant": "#404850",
                        "on-secondary": "#ffffff",
                        "tertiary": "#864a00",
                        "outline-variant": "#bfc7d1",
                        "primary-container": "#0077b6",
                        "inverse-primary": "#94ccff",
                        "on-primary-fixed": "#001d32",
                        "on-tertiary-fixed": "#2e1600",
                        "background": "#f7f9ff",
                        "surface-container-high": "#e6e8ee",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-variant": "#e0e2e8",
                        "surface-dim": "#d7dae0",
                        "on-primary-container": "#f3f7ff",
                        "secondary-container": "#ff850d",
                        "surface-tint": "#006399",
                        "primary-fixed": "#cde5ff",
                        "on-primary": "#ffffff",
                        "on-secondary-fixed": "#301400",
                        "secondary-fixed-dim": "#ffb784",
                        "outline": "#707881",
                        "inverse-on-surface": "#eef1f6",
                        "surface-container-lowest": "#ffffff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "surface-bright": "#f7f9ff",
                        "secondary-fixed": "#ffdcc6",
                        "primary-fixed-dim": "#94ccff",
                        "on-error": "#ffffff",
                        "surface-container": "#ebeef4",
                        "on-tertiary-container": "#fff6f1",
                        "surface-container-highest": "#e0e2e8",
                        "surface": "#ffffff", 
                        "on-background": "#181c20",
                        "on-surface": "#181c20",
                        "surface-container-low": "#f1f4f9",
                        "error-container": "#ffdad6"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-md": "16px",
                        "stack-sm": "8px",
                        "container-padding": "24px",
                        "stack-lg": "32px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "display-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "body-md": ["Inter"],
                        "title-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "display-lg-mobile": ["Lexend"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "display-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                        "title-lg": ["20px", {"lineHeight": "28px", "fontWeight": "600"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                        "display-lg-mobile": ["32px", {"lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
                    },
                    boxShadow: {
                        'neumorphic': '-8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6',
                        'clay-primary': 'inset 0px 4px 10px rgba(255,255,255,0.4), inset 0px -4px 10px rgba(0,0,0,0.1), 0px 8px 15px rgba(0,93,144,0.3)',
                        'clay-accent': 'inset 0px 4px 10px rgba(255,255,255,0.4), inset 0px -4px 10px rgba(0,0,0,0.1), 0px 8px 15px rgba(255,133,13,0.3)',
                        'clay-menu': 'inset 0px 2px 5px rgba(255,255,255,0.8), inset 0px -2px 5px rgba(0,0,0,0.05), 0px 4px 10px rgba(0,0,0,0.08)'
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #FFFFFF;
        }
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
            border: 1px solid rgba(255,255,255,0.5);
        }
        .clay-btn {
            box-shadow: 0 4px 0 #004b74, 0 8px 15px rgba(0,0,0,0.1);
            transition: all 0.1s ease;
        }
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 #004b74, 0 4px 8px rgba(0,0,0,0.1);
        }
        .clay-accent-btn {
            box-shadow: 0 4px 0 #954a00, 0 8px 15px rgba(255,133,13,0.2);
            transition: all 0.1s ease;
        }
        .clay-accent-btn:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 #954a00, 0 4px 8px rgba(255,133,13,0.2);
        }
        
        .glossy-marine {
            background: linear-gradient(135deg, #0077b6 0%, #005d90 100%);
            position: relative;
            overflow: hidden;
        }
        .glossy-marine::before {
            content: '';
            position: absolute;
            top: 0;
            left: -50%;
            width: 100%;
            height: 100%;
            background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-25deg);
            animation: shine 6s infinite;
        }
        @keyframes shine {
            0% { left: -100%; }
            20% { left: 200%; }
            100% { left: 200%; }
        }

        .fab-mascot {
            position: absolute;
            top: -30px;
            left: 50%;
            transform: translateX(-50%);
            width: 72px;
            height: 72px;
            background: #FFFFFF;
            border-radius: 50%;
            box-shadow: 0 -8px 20px rgba(0,0,0,0.05), inset 0 -4px 8px rgba(0,0,0,0.05);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 60;
            padding: 12px;
        }
        
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="text-on-surface antialiased min-h-screen flex flex-col items-center">
<div class="w-full max-w-md bg-surface min-h-screen relative flex flex-col pb-24">
<!-- TopAppBar -->
<header class="w-full top-0 left-0 sticky z-40 bg-background dark:bg-background shadow-none flex items-center justify-between px-container-padding h-16 w-full max-w-md mx-auto pt-4">
<div class="flex items-center gap-4">
<button class="hover:opacity-80 transition-opacity active:scale-95 transition-transform text-on-surface-variant dark:text-outline-variant flex items-center justify-center">
<span class="material-symbols-outlined text-2xl">menu</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile font-bold text-primary dark:text-primary-fixed-dim tracking-tight">MARKIR</h1>
</div>
<div class="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden shadow-clay-menu border border-white">
<img alt="User Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu1TW-UpYEY1q7COki4N4AZVahZB81e16k3cOz7LySnLtmPtK6yOcqQpu-8SjsJcoX1CcULqrteul1uZgrieFtT5gNTsxJH6sCCSvPu68VpHaAGLR2vxbbF34ftVYvxADhxextTVn-HjYk5ZKSUjMLf8Pz7_QY5zD1aAWmmt3KE-a4xXKLOWAqReHT3kkHQNmVaGnGeavetff0V7pn5sofj8LYa8XA2Qcl1xqPJ-GkwIeoHzFqE_eKtGfNw7JkF2Q1V1evExkeDm0G"/>
</div>
</header>
<main class="flex-1 px-container-padding pt-stack-md flex flex-col gap-stack-lg">
<!-- Greeting -->
<section class="flex justify-between items-center">
<div>
<p class="font-body-md text-on-surface-variant">Selamat Datang,</p>
<h2 class="font-title-lg text-title-lg text-on-surface">Budi Santoso</h2>
</div>
</section>
<!-- E-Wallet Card -->
<section class="w-full rounded-2xl glossy-marine p-6 shadow-clay-primary text-on-primary relative">
<div class="flex justify-between items-start mb-6">
<div>
<p class="font-body-md text-primary-fixed opacity-90 mb-1">Saldo MARKIR</p>
<h3 class="font-display-lg-mobile text-display-lg-mobile font-bold tracking-tight">Rp 0</h3>
</div>
<span class="material-symbols-outlined text-3xl opacity-50">account_balance_wallet</span>
</div>
<button class="w-full py-3 rounded-xl bg-secondary-container text-on-tertiary font-title-lg text-title-lg clay-accent-btn flex items-center justify-center gap-2">
<span class="material-symbols-outlined">add_circle</span>
                    Top Up
                </button>
</section><div class="w-full rounded-2xl p-4 flex items-center gap-4 shadow-lg mb-stack-lg border border-white/50" style="background-color: #F5F7FA;">
<div class="w-20 h-20 flex-shrink-0">
<img alt="Tracking Icon" class="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs0m48hPCNZ9E4fybVQ31jXapqtYz24zBEvM_PUWyltU19TaT6PhblzaDqVH1xhzK8O6MKzlfHHtjrtdN-WsW3h2VW0497sg5TXyaJzAlJe4pY52vNCECQ0y-TjPoGP1AW70V0wyJLe44wUs8R0Zw6bjwkC123o9zNedez4JCyBB_L5udzcsfb4utN1PoLSPY14zEm0iJbFcg4oV_LkBtxL8B9IaGI4Qsv68BMX8HOZTlNas7wqb1mD9YoW_duw9AgvOZCrVZn3tB2"/>
</div>
<div class="flex flex-col gap-1">
<p class="font-bold text-primary" style="color: #005d90; font-family: 'Lexend', sans-serif; font-size: 16px;">Durasi: 01:24:05</p>
<p class="font-bold text-primary text-sm uppercase tracking-wide" style="color: #005d90; font-family: 'Lexend', sans-serif;">Estimasi Tarif: Rp 3.000</p>
</div>
</div>
<!-- Menu Grid -->
<section>
<div class="grid grid-cols-4 gap-y-6 gap-x-4">
<!-- Item 1 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Bayar Parkir</span>
</div>
<!-- Item 2 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">qr_code_scanner</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Scan QR</span>
</div>
<!-- Item 3 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">receipt_long</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Tagihan</span>
</div>
<!-- Item 4 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">history</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Riwayat</span>
</div>
<!-- Item 5 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">map</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Lokasi</span>
</div>
<!-- Item 6 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">directions_car</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Kendaraan</span>
</div>
<!-- Item 7 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">help</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Bantuan</span>
</div>
<!-- Item 8 -->
<div class="flex flex-col items-center gap-2 group cursor-pointer">
<div class="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-clay-menu group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1;">more_horiz</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant text-center">Lainnya</span>
</div>
</div>
</section>
<!-- Recent Activity Skeleton -->
<section class="mt-4">
<h3 class="font-title-lg text-title-lg text-on-surface mb-4">Aktivitas Terakhir</h3>
<div class="neumorphic-card rounded-xl p-4 flex items-center justify-center min-h-[100px]">
<p class="font-body-md text-on-surface-variant text-center">Belum ada aktivitas parkir hari ini.</p>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface-container dark:bg-surface-dim shadow-[0_-8px_20px_rgba(0,0,0,0.05)] rounded-t-xl max-w-md mx-auto left-1/2 -translate-x-1/2">
<!-- FAB Mascot -->
<div class="fab-mascot cursor-pointer active:scale-95 transition-transform">
<img alt="Guard Cone Mascot" class="w-full h-full object-contain drop-shadow-md rounded-full" data-alt="A highly detailed 3D render of an orange traffic cone mascot with a glossy marine blue ring. It is styled with soft claymorphic volumes and realistic, slightly squishy tactile depth. The cone sits on a pure white background, casting a soft, diffuse shadow. The lighting is bright and studio-quality, emphasizing the premium, neo-skeuomorphic aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLLRfFi5cwnIXn8LASP2KsJI0aLZavRmS9K0vrD7YqJ5wtgdH7nsx-DndXEF_xcwfnJ319KcWy8XUu6WpjsUsGCgUPIcXx8JXtHEAbAjqmZe63vHo1Wz4pBmQ4cmdsuVBf6EEY6SKC0VdT8HHikTsgBfDVguJ9cE25xL5oG-8m0YQc_PYoP3vqMZw8Qr924OBRLR9oDIxtPpsfqPmc_HkBFeUA84gLXEggugZDHg2_WqeqT2EIAGJjNX145dYyhG_hRqGGIf1mX2Ty"/>
</div>
<!-- Nav Items -->
<button class="flex flex-col items-center justify-center bg-primary-container dark:bg-primary-fixed text-on-primary-container dark:text-on-primary-fixed rounded-full px-4 py-1 hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="font-label-md text-label-md mt-1">Beranda</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:bg-surface-variant/50 dark:hover:bg-surface-variant/20 hover:opacity-80 transition-opacity active:scale-95 transition-transform mr-8">
<span class="material-symbols-outlined">local_parking</span>
<span class="font-label-md text-label-md mt-1">Parkir</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:bg-surface-variant/50 dark:hover:bg-surface-variant/20 hover:opacity-80 transition-opacity active:scale-95 transition-transform ml-8">
<span class="material-symbols-outlined">history</span>
<span class="font-label-md text-label-md mt-1">Riwayat</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:bg-surface-variant/50 dark:hover:bg-surface-variant/20 hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined">person</span>
<span class="font-label-md text-label-md mt-1">Profil</span>
</button>
</nav>
</div>
</body></html>

<!-- Emergency Panic Button (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0, viewport-fit=cover" name="viewport"/>
<title>MARKIR - Emergency Alert</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts: Lexend -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Configuration -->
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "primary-fixed": "#cde5ff",
                    "on-secondary": "#502500",
                    "surface-container-highest": "#31353a",
                    "secondary": "#ffb784",
                    "surface-variant": "#31353a",
                    "on-primary-container": "#f3f7ff",
                    "surface-tint": "#94ccff",
                    "secondary-fixed-dim": "#ffb784",
                    "outline": "#8a919b",
                    "on-surface-variant": "#bfc7d1",
                    "on-secondary-container": "#572900",
                    "surface-container-lowest": "#0b0f12",
                    "on-error": "#690005",
                    "on-background": "#e0e2e8",
                    "surface-dim": "#101418",
                    "secondary-fixed": "#ffdcc6",
                    "surface-container-low": "#181c20",
                    "error": "#ffb4ab",
                    "on-tertiary-container": "#fff6f1",
                    "surface-container": "#1c2024",
                    "inverse-on-surface": "#2d3135",
                    "surface-bright": "#36393e",
                    "secondary-container": "#f47d00",
                    "tertiary-fixed": "#ffdcc0",
                    "on-tertiary-fixed-variant": "#6c3a00",
                    "on-error-container": "#ffdad6",
                    "on-primary-fixed": "#001d32",
                    "tertiary": "#ffb877",
                    "error-container": "#93000a",
                    "on-primary": "#003352",
                    "inverse-surface": "#e0e2e8",
                    "outline-variant": "#404850",
                    "on-tertiary-fixed": "#2e1600",
                    "tertiary-fixed-dim": "#ffb877",
                    "primary-container": "#0077b6",
                    "on-primary-fixed-variant": "#004b74",
                    "on-tertiary": "#4b2700",
                    "surface": "#101418",
                    "on-surface": "#e0e2e8",
                    "on-secondary-fixed": "#301400",
                    "on-secondary-fixed-variant": "#713700",
                    "primary-fixed-dim": "#94ccff",
                    "tertiary-container": "#a95f00",
                    "background": "#101418",
                    "surface-container-high": "#272a2f",
                    "primary": "#94ccff",
                    "inverse-primary": "#006399",
                    "neon-orange": "#ff4d00",
                    "neon-red": "#ff003c"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "md": "24px",
                    "sm": "12px",
                    "margin-mobile": "20px",
                    "lg": "40px",
                    "margin-desktop": "48px",
                    "xs": "4px",
                    "xl": "64px",
                    "gutter": "16px",
                    "base": "8px"
            },
            "fontFamily": {
                    "headline-lg-mobile": ["Lexend"],
                    "title-md": ["Lexend"],
                    "body-lg": ["Lexend"],
                    "label-caps": ["Lexend"],
                    "headline-lg": ["Lexend"],
                    "display-lg": ["Lexend"],
                    "body-md": ["Lexend"]
            },
            "fontSize": {
                    "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                    "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                    "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                    "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                    "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                    "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                    "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
            },
            "animation": {
                'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
            }
          },
        },
      }
    </script>
<style>
        /* Custom Styles for Glow and Depth not fully handled by Tailwind utility config */
        body {
            background-color: #000000; /* Strict base requirement */
        }
        
        .neumorphic-inset {
            box-shadow: inset 4px 4px 10px rgba(0,0,0,0.8), inset -2px -2px 10px rgba(255,255,255,0.05);
        }
        
        .neumorphic-extruded {
            box-shadow: 4px 4px 10px rgba(0,0,0,0.6), -2px -2px 10px rgba(255,255,255,0.05);
            border-top: 1px solid rgba(255,255,255,0.1);
        }

        .panic-button-glow {
            box-shadow: 
                0 0 40px rgba(255, 77, 0, 0.8),
                0 0 100px rgba(255, 0, 60, 0.6),
                inset 0 10px 20px rgba(255,255,255,0.4),
                inset 0 -10px 20px rgba(0,0,0,0.5);
        }

        .mascot-ring-glow {
            box-shadow: 0 0 20px rgba(255, 0, 60, 0.8), inset 0 0 15px rgba(255, 0, 60, 0.5);
        }
        
        .ambient-red-reflection {
            background: radial-gradient(circle at 50% 50%, rgba(255, 0, 60, 0.15) 0%, rgba(0,0,0,0) 60%);
        }
    </style>
</head>
<body class="text-on-surface antialiased h-screen w-screen overflow-hidden relative font-sans">
<!-- Ambient Lighting Effect -->
<div class="absolute inset-0 ambient-red-reflection z-0 pointer-events-none"></div>
<!-- Main Container - Linear/Transactional Intent, Nav Supressed -->
<main class="relative z-10 h-full flex flex-col justify-between px-margin-mobile py-xl md:px-margin-desktop md:py-xl mx-auto max-w-screen-md">
<!-- Header / Status Area -->
<header class="flex flex-col items-center justify-center space-y-md text-center">
<!-- Mascot with Warning Ring -->
<div class="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
<!-- Pulsing Outer Ring -->
<div class="absolute inset-0 rounded-full border-4 border-neon-red mascot-ring-glow animate-pulse-fast"></div>
<!-- Mascot Image -->
<img alt="3D Orange Traffic Cone Mascot with blue metallic ring" class="w-24 h-24 md:w-32 md:h-32 object-contain z-10 drop-shadow-2xl filter brightness-110 saturate-150" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<!-- Urgent Typography -->
<div class="space-y-sm">
<h1 class="font-display-lg text-display-lg text-white font-black tracking-tighter uppercase drop-shadow-[0_0_10px_rgba(255,0,60,0.8)]">
                    EMERGENCY
                </h1>
<p class="font-title-md text-title-md text-secondary font-bold tracking-widest uppercase">
                    Distress Signal Ready
                </p>
</div>
</header>
<!-- The Panic Button Area -->
<section class="flex-grow flex items-center justify-center relative">
<!-- Ripple Effect Container -->
<div class="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-neon-orange opacity-20 animate-ping-slow"></div>
<div class="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-neon-red opacity-10 animate-ping-slow" style="animation-delay: 0.5s;"></div>
<!-- The Tactile Button -->
<button class="relative z-20 w-56 h-56 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-neon-orange to-neon-red flex items-center justify-center flex-col space-y-xs transition-transform duration-100 active:scale-95 panic-button-glow border-t-2 border-white/30 border-b-4 border-black/60" id="panicButton">
<span class="material-symbols-outlined text-white text-6xl drop-shadow-md" style="font-variation-settings: 'FILL' 1;">
                    warning
                </span>
<span class="font-headline-lg-mobile text-headline-lg-mobile text-white font-black tracking-tight drop-shadow-md">
                    ACTIVATE
                </span>
</button>
<!-- Structural Base for Button (Inset Depth) -->
<div class="absolute w-60 h-60 md:w-72 md:h-72 rounded-full bg-surface-container-lowest neumorphic-inset z-10 flex items-center justify-center">
<div class="w-58 h-58 md:w-68 md:h-68 rounded-full border border-white/5"></div>
</div>
</section>
<!-- Footer / Cancel Action -->
<footer class="flex items-center justify-center pb-safe pt-md">
<!-- Secondary Action Button (Orange with outer glow) -->
<button class="w-full max-w-sm h-14 rounded-full bg-surface-container-highest text-secondary font-label-caps text-label-caps neumorphic-extruded tracking-widest shadow-[0_0_15px_rgba(255,183,132,0.1)] hover:shadow-[0_0_20px_rgba(255,183,132,0.2)] transition-all duration-200 active:neumorphic-inset active:scale-95 flex items-center justify-center space-x-2">
<span class="material-symbols-outlined text-xl">close</span>
<span>CANCEL ALERT</span>
</button>
</footer>
</main>
<script>
        // Simple interaction script to enhance tactile feel
        const panicBtn = document.getElementById('panicButton');
        
        panicBtn.addEventListener('mousedown', () => {
            panicBtn.classList.remove('panic-button-glow');
            panicBtn.classList.add('neumorphic-inset');
            panicBtn.style.boxShadow = 'inset 0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(255, 77, 0, 0.4)';
        });

        panicBtn.addEventListener('mouseup', () => {
            panicBtn.classList.add('panic-button-glow');
            panicBtn.classList.remove('neumorphic-inset');
            panicBtn.style.boxShadow = ''; // Reset inline style
            
            // Temporary intense flash
            const bg = document.querySelector('.ambient-red-reflection');
            bg.style.background = 'radial-gradient(circle at 50% 50%, rgba(255, 0, 60, 0.4) 0%, rgba(0,0,0,0) 80%)';
            setTimeout(() => {
                bg.style.background = 'radial-gradient(circle at 50% 50%, rgba(255, 0, 60, 0.15) 0%, rgba(0,0,0,0) 60%)';
            }, 300);
        });

        panicBtn.addEventListener('mouseleave', () => {
            panicBtn.classList.add('panic-button-glow');
            panicBtn.classList.remove('neumorphic-inset');
            panicBtn.style.boxShadow = '';
        });
        
        // Touch events for mobile
        panicBtn.addEventListener('touchstart', (e) => {
             e.preventDefault(); // Prevent default behavior to handle active states manually
             panicBtn.classList.remove('panic-button-glow');
             panicBtn.classList.add('neumorphic-inset');
             panicBtn.style.boxShadow = 'inset 0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(255, 77, 0, 0.4)';
        });
        
        panicBtn.addEventListener('touchend', (e) => {
             e.preventDefault();
             panicBtn.classList.add('panic-button-glow');
             panicBtn.classList.remove('neumorphic-inset');
             panicBtn.style.boxShadow = '';
        });
    </script>
</body></html>

<!-- Promotions & Discounts (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Promo &amp; Diskon Retribusi - MARKIR</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "surface-container-high": "#e6e8ee",
                    "on-tertiary-fixed-variant": "#6c3a00",
                    "surface-container-highest": "#e0e2e8",
                    "surface-bright": "#f7f9ff",
                    "on-primary": "#ffffff",
                    "on-surface-variant": "#404850",
                    "on-primary-fixed": "#001d32",
                    "primary-container": "#0077b6",
                    "surface-tint": "#006399",
                    "outline-variant": "#bfc7d1",
                    "on-tertiary-container": "#fff6f1",
                    "on-secondary-fixed": "#301400",
                    "secondary-fixed": "#ffdcc6",
                    "on-secondary-container": "#602e00",
                    "secondary-container": "#ff850d",
                    "tertiary-fixed": "#ffdcc0",
                    "error-container": "#ffdad6",
                    "tertiary-container": "#a95f00",
                    "on-secondary": "#ffffff",
                    "surface-container": "#ebeef4",
                    "secondary": "#954a00",
                    "on-secondary-fixed-variant": "#713700",
                    "inverse-primary": "#94ccff",
                    "surface-container-low": "#f1f4f9",
                    "surface": "#f7f9ff",
                    "primary": "#005d90",
                    "on-tertiary": "#ffffff",
                    "on-primary-container": "#f3f7ff",
                    "surface-container-lowest": "#ffffff",
                    "secondary-fixed-dim": "#ffb784",
                    "inverse-surface": "#2d3135",
                    "tertiary": "#864a00",
                    "on-surface": "#181c20",
                    "outline": "#707881",
                    "tertiary-fixed-dim": "#ffb877",
                    "background": "#f7f9ff",
                    "surface-dim": "#d7dae0",
                    "on-background": "#181c20",
                    "surface-variant": "#e0e2e8",
                    "primary-fixed": "#cde5ff",
                    "on-tertiary-fixed": "#2e1600",
                    "on-error-container": "#93000a",
                    "inverse-on-surface": "#eef1f6",
                    "error": "#ba1a1a",
                    "primary-fixed-dim": "#94ccff",
                    "on-error": "#ffffff",
                    "on-primary-fixed-variant": "#004b74"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "unit": "8px",
                    "container-padding": "24px",
                    "stack-md": "16px",
                    "stack-sm": "8px",
                    "stack-lg": "32px",
                    "gutter": "16px"
            },
            "fontFamily": {
                    "body-lg": [
                            "Inter"
                    ],
                    "headline-md": [
                            "Lexend"
                    ],
                    "display-lg-mobile": [
                            "Lexend"
                    ],
                    "title-lg": [
                            "Lexend"
                    ],
                    "label-md": [
                            "Inter"
                    ],
                    "display-lg": [
                            "Lexend"
                    ],
                    "body-md": [
                            "Inter"
                    ]
            },
            "fontSize": {
                    "body-lg": [
                            "16px",
                            {
                                    "lineHeight": "24px",
                                    "fontWeight": "400"
                            }
                    ],
                    "headline-md": [
                            "24px",
                            {
                                    "lineHeight": "32px",
                                    "fontWeight": "600"
                            }
                    ],
                    "display-lg-mobile": [
                            "32px",
                            {
                                    "lineHeight": "36px",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ],
                    "title-lg": [
                            "20px",
                            {
                                    "lineHeight": "28px",
                                    "fontWeight": "600"
                            }
                    ],
                    "label-md": [
                            "12px",
                            {
                                    "lineHeight": "16px",
                                    "letterSpacing": "0.05em",
                                    "fontWeight": "600"
                            }
                    ],
                    "display-lg": [
                            "40px",
                            {
                                    "lineHeight": "48px",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ],
                    "body-md": [
                            "14px",
                            {
                                    "lineHeight": "20px",
                                    "fontWeight": "400"
                            }
                    ]
            }
    },
        },
      }
    </script>
<style>
        .neumorphic-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        .claymorphic-btn {
            box-shadow: inset 0px -4px 0px rgba(0,0,0,0.15), 0px 4px 10px rgba(255, 133, 13, 0.4);
            transition: all 0.2s ease-in-out;
        }
        .claymorphic-btn:active {
            transform: translateY(2px);
            box-shadow: inset 0px -2px 0px rgba(0,0,0,0.15), 0px 2px 5px rgba(255, 133, 13, 0.4);
        }
        
        .ticket-cutout {
            position: relative;
        }
        
        .ticket-cutout::before, .ticket-cutout::after {
            content: '';
            position: absolute;
            top: 50%;
            width: 20px;
            height: 20px;
            background-color: #f7f9ff;
            border-radius: 50%;
            transform: translateY(-50%);
            z-index: 10;
        }
        
        .ticket-cutout::before {
            left: -10px;
            box-shadow: inset -4px 0px 5px -3px rgba(0,0,0,0.1);
        }
        
        .ticket-cutout::after {
            right: -10px;
            box-shadow: inset 4px 0px 5px -3px rgba(0,0,0,0.1);
        }

        .promo-watermark {
            background-image: url('https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK');
            background-size: 150%;
            background-position: right -20px bottom -30px;
            background-repeat: no-repeat;
            opacity: 0.15;
            mix-blend-mode: multiply;
        }
        
        /* Hide scrollbar for clean UI */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-background text-on-background min-h-screen pb-24 font-body-lg antialiased selection:bg-primary-container selection:text-on-primary-container">
<!-- TopAppBar -->
<header class="w-full top-0 sticky bg-background z-40 px-container-padding py-stack-md flex justify-between items-center transition-transform">
<div class="flex items-center gap-4">
<button class="hover:opacity-80 transition-transform active:scale-95 text-primary">
<span class="material-symbols-outlined text-3xl">local_parking</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg tracking-tighter text-primary">MARKIR</h1>
</div>
<button class="hover:opacity-80 transition-transform active:scale-95 text-on-surface-variant font-title-lg text-title-lg font-bold">
            Skip
        </button>
</header>
<!-- Main Canvas -->
<main class="px-container-padding max-w-4xl mx-auto pt-stack-sm pb-stack-lg flex flex-col gap-stack-lg">
<!-- Page Header -->
<section class="flex flex-col gap-stack-sm mt-stack-md">
<h2 class="font-headline-md text-headline-md md:font-display-lg-mobile md:text-display-lg-mobile text-on-primary-fixed font-bold">Promo &amp; Diskon Retribusi</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Klaim voucher di bawah ini untuk mendapatkan potongan harga parkir khusus area berbayar.</p>
</section>
<!-- Promo List -->
<section class="flex flex-col gap-stack-lg">
<!-- Ticket Card 1 -->
<article class="neumorphic-card bg-surface-container-lowest rounded-xl flex flex-col sm:flex-row overflow-hidden relative ticket-cutout border border-white/60">
<div class="absolute inset-0 promo-watermark pointer-events-none"></div>
<div class="p-container-padding flex-1 flex flex-col justify-center relative z-10 border-b sm:border-b-0 sm:border-r border-outline-variant/30 border-dashed">
<div class="flex items-center gap-2 mb-2">
<span class="bg-surface-tint text-on-primary px-2 py-1 rounded font-label-md text-label-md uppercase tracking-wider">Parkir Resmi</span>
<span class="text-on-surface-variant font-label-md text-label-md flex items-center gap-1"><span class="material-symbols-outlined" style="font-size: 14px;">schedule</span> Berakhir 3 Hari Lagi</span>
</div>
<h3 class="font-title-lg text-title-lg text-on-primary-fixed mb-1">Diskon 50% Parkir Harian</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Maksimal potongan Rp 5.000 untuk parkir di zona biru kawasan Sudirman.</p>
</div>
<div class="p-container-padding sm:w-1/3 flex flex-col items-center justify-center bg-surface-bright/50 relative z-10">
<p class="font-label-md text-label-md text-on-surface-variant mb-3 uppercase tracking-wider">S&amp;K Berlaku</p>
<button class="claymorphic-btn w-full bg-secondary-container text-on-primary font-title-lg text-title-lg py-3 px-6 rounded-lg font-bold">
                        Klaim Promo
                    </button>
</div>
</article>
<!-- Ticket Card 2 -->
<article class="neumorphic-card bg-surface-container-lowest rounded-xl flex flex-col sm:flex-row overflow-hidden relative ticket-cutout border border-white/60">
<div class="absolute inset-0 promo-watermark pointer-events-none"></div>
<div class="p-container-padding flex-1 flex flex-col justify-center relative z-10 border-b sm:border-b-0 sm:border-r border-outline-variant/30 border-dashed">
<div class="flex items-center gap-2 mb-2">
<span class="bg-tertiary text-on-tertiary px-2 py-1 rounded font-label-md text-label-md uppercase tracking-wider">Pengguna Baru</span>
</div>
<h3 class="font-title-lg text-title-lg text-on-primary-fixed mb-1">Gratis Parkir 1 Jam Pertama</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Khusus untuk pembayaran menggunakan saldo Dompet MARKIR. Tanpa minimum transaksi.</p>
</div>
<div class="p-container-padding sm:w-1/3 flex flex-col items-center justify-center bg-surface-bright/50 relative z-10">
<p class="font-label-md text-label-md text-on-surface-variant mb-3 uppercase tracking-wider">Tanpa Syarat</p>
<button class="claymorphic-btn w-full bg-secondary-container text-on-primary font-title-lg text-title-lg py-3 px-6 rounded-lg font-bold">
                        Klaim Promo
                    </button>
</div>
</article>
<!-- Ticket Card 3 -->
<article class="neumorphic-card bg-surface-container-lowest rounded-xl flex flex-col sm:flex-row overflow-hidden relative ticket-cutout border border-white/60">
<div class="absolute inset-0 promo-watermark pointer-events-none opacity-10"></div>
<div class="p-container-padding flex-1 flex flex-col justify-center relative z-10 border-b sm:border-b-0 sm:border-r border-outline-variant/30 border-dashed">
<div class="flex items-center gap-2 mb-2">
<span class="bg-surface-variant text-on-surface-variant px-2 py-1 rounded font-label-md text-label-md uppercase tracking-wider">Langganan</span>
<span class="text-on-surface-variant font-label-md text-label-md flex items-center gap-1 text-error"><span class="material-symbols-outlined" style="font-size: 14px;">error</span> Kuota Habis</span>
</div>
<h3 class="font-title-lg text-title-lg text-outline mb-1">Cashback 20% Retribusi Bulanan</h3>
<p class="font-body-md text-body-md text-outline">Dapatkan cashback untuk perpanjangan langganan parkir VIP bulanan.</p>
</div>
<div class="p-container-padding sm:w-1/3 flex flex-col items-center justify-center bg-surface-container-low relative z-10">
<p class="font-label-md text-label-md text-outline mb-3 uppercase tracking-wider">Ditukarkan Penuh</p>
<button class="w-full bg-surface-dim text-on-surface-variant font-title-lg text-title-lg py-3 px-6 rounded-lg font-bold opacity-60 cursor-not-allowed" disabled="">
                        Habis
                    </button>
</div>
</article>
</section>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-surface z-50 rounded-t-xl shadow-[0_-8px_20px_#D1D9E6]">
<button class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-4 py-2 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] active:translate-y-[2px] active:shadow-none transition-all duration-200">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="font-label-md text-label-md mt-1">Home</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-high transition-colors rounded-xl active:translate-y-[2px] transition-all duration-200">
<span class="material-symbols-outlined">history</span>
<span class="font-label-md text-label-md mt-1">History</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-high transition-colors rounded-xl active:translate-y-[2px] transition-all duration-200">
<span class="material-symbols-outlined">account_balance_wallet</span>
<span class="font-label-md text-label-md mt-1">Wallet</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-high transition-colors rounded-xl active:translate-y-[2px] transition-all duration-200">
<span class="material-symbols-outlined">person</span>
<span class="font-label-md text-label-md mt-1">Profile</span>
</button>
</nav>
</body></html>

<!-- Promotions & Discounts (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Promo &amp; Diskon Retribusi - MARKIR</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "primary": "#94ccff",
                      "on-tertiary": "#4b2700",
                      "surface-container-low": "#181c20",
                      "surface": "#101418",
                      "surface-container": "#1c2024",
                      "secondary": "#ffb784",
                      "on-secondary-fixed-variant": "#713700",
                      "inverse-primary": "#006399",
                      "surface-container-lowest": "#0b0f12",
                      "secondary-fixed-dim": "#ffb784",
                      "on-primary-container": "#f3f7ff",
                      "on-surface": "#e0e2e8",
                      "tertiary": "#ffb877",
                      "inverse-surface": "#e0e2e8",
                      "outline": "#8a919b",
                      "surface-variant": "#31353a",
                      "surface-dim": "#101418",
                      "on-background": "#e0e2e8",
                      "background": "#101418",
                      "tertiary-fixed-dim": "#ffb877",
                      "error": "#ffb4ab",
                      "on-error-container": "#ffdad6",
                      "inverse-on-surface": "#2d3135",
                      "primary-fixed": "#cde5ff",
                      "on-tertiary-fixed": "#2e1600",
                      "on-error": "#690005",
                      "primary-fixed-dim": "#94ccff",
                      "on-primary-fixed-variant": "#004b74",
                      "surface-container-high": "#272a2f",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "surface-bright": "#36393e",
                      "surface-container-highest": "#31353a",
                      "on-surface-variant": "#bfc7d1",
                      "on-primary": "#003352",
                      "surface-tint": "#94ccff",
                      "primary-container": "#0077b6",
                      "on-primary-fixed": "#001d32",
                      "secondary-fixed": "#ffdcc6",
                      "on-secondary-container": "#572900",
                      "outline-variant": "#404850",
                      "on-tertiary-container": "#fff6f1",
                      "on-secondary-fixed": "#301400",
                      "tertiary-fixed": "#ffdcc0",
                      "error-container": "#93000a",
                      "secondary-container": "#f47d00",
                      "on-secondary": "#502500",
                      "tertiary-container": "#a95f00"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-mobile": "20px",
                      "gutter": "16px",
                      "xl": "64px",
                      "md": "24px",
                      "lg": "40px",
                      "margin-desktop": "48px",
                      "base": "8px",
                      "xs": "4px",
                      "sm": "12px"
              },
              "fontFamily": {
                      "title-md": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Lexend"
                      ],
                      "headline-lg-mobile": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "body-md": [
                              "Lexend"
                      ],
                      "label-caps": [
                              "Lexend"
                      ],
                      "headline-lg": [
                              "Lexend"
                      ]
              },
              "fontSize": {
                      "title-md": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "500"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-lg-mobile": [
                              "28px",
                              {
                                      "lineHeight": "36px",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-lg": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        body {
            background-color: #000000; /* Strict adherence to the solid black requirement */
        }
        
        /* Neumorphic shadow utilities */
        .neumorphic-pressed {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.8), 
                        inset -2px -2px 6px rgba(255,255,255,0.05);
        }
        
        .glow-orange {
            box-shadow: 0 0 15px rgba(247, 127, 0, 0.4);
        }
        
        /* Dashed glowing border for vouchers */
        .voucher-border {
            border: 2px dashed rgba(247, 127, 0, 0.6);
            box-shadow: inset 0 0 10px rgba(247, 127, 0, 0.2), 0 0 10px rgba(247, 127, 0, 0.2);
        }

        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="text-on-background font-body-lg antialiased min-h-screen flex justify-center pb-24">
<!-- Mobile Container -->
<div class="w-full max-w-[480px] bg-black min-h-screen relative overflow-hidden flex flex-col">
<!-- TopAppBar (Hybrid JSON + Intent) -->
<!-- Intent: Promotional listing. Has a back action. Navigation shell suppressed per rules. -->
<header class="w-full top-0 sticky bg-black flex justify-between items-center px-margin-mobile py-md z-40">
<button class="flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-highest text-on-surface hover:opacity-80 transition-transform active:scale-95 shadow-[4px_4px_10px_rgba(0,0,0,0.5),-2px_-2px_6px_rgba(255,255,255,0.05)] border-t border-white/5">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_back</span>
</button>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-background tracking-tight">Promo &amp; Diskon</h1>
<div class="w-10"></div> <!-- Spacer for balance -->
</header>
<!-- Main Content Canvas -->
<main class="flex-1 px-margin-mobile py-sm flex flex-col gap-md overflow-y-auto hide-scrollbar">
<p class="font-body-md text-body-md text-on-surface-variant mb-xs">Klaim voucher di bawah ini untuk mendapatkan potongan harga retribusi parkir.</p>
<!-- Voucher Card 1 -->
<div class="relative bg-[#121212] rounded-xl overflow-hidden voucher-border p-sm flex flex-col gap-sm shadow-[8px_8px_16px_rgba(0,0,0,0.6),-4px_-4px_12px_rgba(255,255,255,0.03)] group transition-transform active:scale-[0.98]">
<!-- Background Pattern -->
<div class="absolute -right-8 -bottom-8 opacity-[0.03] pointer-events-none w-48 h-48 bg-no-repeat bg-contain bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK');"></div>
<div class="flex justify-between items-start relative z-10">
<div>
<span class="inline-block px-3 py-1 bg-secondary-container/20 text-secondary-fixed font-label-caps text-label-caps rounded-full mb-2 border border-secondary-container/50">Diskon 50%</span>
<h2 class="font-title-md text-title-md text-white font-bold">Parkir Seharian</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-1">Maks. potongan Rp 10.000</p>
</div>
<div class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),inset_-1px_-1px_2px_rgba(255,255,255,0.05)] border-b border-white/5">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">local_parking</span>
</div>
</div>
<div class="border-t border-dashed border-outline-variant/50 pt-sm mt-xs flex justify-between items-center relative z-10">
<div class="flex items-center gap-xs text-on-surface-variant font-body-md text-body-md">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 0;">schedule</span>
                        Berlaku s/d 31 Okt
                    </div>
<button class="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-4 py-2 rounded-lg glow-orange hover:brightness-110 active:brightness-90 transition-all border-t border-white/20 shadow-[0_4px_10px_rgba(247,127,0,0.3)]">
                        Klaim Promo
                    </button>
</div>
<!-- Perforation Cutouts -->
<div class="absolute left-[-10px] top-[65%] w-[20px] h-[20px] bg-black rounded-full shadow-[inset_-3px_0_5px_rgba(255,255,255,0.05)]"></div>
<div class="absolute right-[-10px] top-[65%] w-[20px] h-[20px] bg-black rounded-full shadow-[inset_3px_0_5px_rgba(255,255,255,0.05)]"></div>
</div>
<!-- Voucher Card 2 -->
<div class="relative bg-[#121212] rounded-xl overflow-hidden voucher-border p-sm flex flex-col gap-sm shadow-[8px_8px_16px_rgba(0,0,0,0.6),-4px_-4px_12px_rgba(255,255,255,0.03)] group transition-transform active:scale-[0.98]">
<!-- Background Pattern -->
<div class="absolute -right-8 -bottom-8 opacity-[0.03] pointer-events-none w-48 h-48 bg-no-repeat bg-contain bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK');"></div>
<div class="flex justify-between items-start relative z-10">
<div>
<span class="inline-block px-3 py-1 bg-secondary-container/20 text-secondary-fixed font-label-caps text-label-caps rounded-full mb-2 border border-secondary-container/50">Potongan Rp 5.000</span>
<h2 class="font-title-md text-title-md text-white font-bold">Pengguna Baru</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-1">Tanpa minimum transaksi</p>
</div>
<div class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),inset_-1px_-1px_2px_rgba(255,255,255,0.05)] border-b border-white/5">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">stars</span>
</div>
</div>
<div class="border-t border-dashed border-outline-variant/50 pt-sm mt-xs flex justify-between items-center relative z-10">
<div class="flex items-center gap-xs text-on-surface-variant font-body-md text-body-md">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 0;">schedule</span>
                        Berlaku 7 Hari
                    </div>
<button class="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-4 py-2 rounded-lg glow-orange hover:brightness-110 active:brightness-90 transition-all border-t border-white/20 shadow-[0_4px_10px_rgba(247,127,0,0.3)]">
                        Klaim Promo
                    </button>
</div>
<!-- Perforation Cutouts -->
<div class="absolute left-[-10px] top-[65%] w-[20px] h-[20px] bg-black rounded-full shadow-[inset_-3px_0_5px_rgba(255,255,255,0.05)]"></div>
<div class="absolute right-[-10px] top-[65%] w-[20px] h-[20px] bg-black rounded-full shadow-[inset_3px_0_5px_rgba(255,255,255,0.05)]"></div>
</div>
<!-- Voucher Card 3 -->
<div class="relative bg-[#121212] rounded-xl overflow-hidden voucher-border p-sm flex flex-col gap-sm shadow-[8px_8px_16px_rgba(0,0,0,0.6),-4px_-4px_12px_rgba(255,255,255,0.03)] group transition-transform active:scale-[0.98]">
<!-- Background Pattern -->
<div class="absolute -right-8 -bottom-8 opacity-[0.03] pointer-events-none w-48 h-48 bg-no-repeat bg-contain bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK');"></div>
<div class="flex justify-between items-start relative z-10">
<div>
<span class="inline-block px-3 py-1 bg-secondary-container/20 text-secondary-fixed font-label-caps text-label-caps rounded-full mb-2 border border-secondary-container/50">Cashback 20%</span>
<h2 class="font-title-md text-title-md text-white font-bold">Bayar via Wallet</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-1">Maks. cashback Rp 15.000</p>
</div>
<div class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),inset_-1px_-1px_2px_rgba(255,255,255,0.05)] border-b border-white/5">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">account_balance_wallet</span>
</div>
</div>
<div class="border-t border-dashed border-outline-variant/50 pt-sm mt-xs flex justify-between items-center relative z-10">
<div class="flex items-center gap-xs text-on-surface-variant font-body-md text-body-md">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 0;">schedule</span>
                        Berlaku s/d 15 Nov
                    </div>
<button class="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-4 py-2 rounded-lg glow-orange hover:brightness-110 active:brightness-90 transition-all border-t border-white/20 shadow-[0_4px_10px_rgba(247,127,0,0.3)]">
                        Klaim Promo
                    </button>
</div>
<!-- Perforation Cutouts -->
<div class="absolute left-[-10px] top-[65%] w-[20px] h-[20px] bg-black rounded-full shadow-[inset_-3px_0_5px_rgba(255,255,255,0.05)]"></div>
<div class="absolute right-[-10px] top-[65%] w-[20px] h-[20px] bg-black rounded-full shadow-[inset_3px_0_5px_rgba(255,255,255,0.05)]"></div>
</div>
</main>
</div>
</body></html>

<!-- Emergency Panic Button (Light) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Emergency Alert</title>
<!-- Google Fonts & Material Symbols -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Theme Configuration -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary": "#864a00",
                        "error-container": "#ffdad6",
                        "on-error-container": "#93000a",
                        "on-primary-fixed": "#001d32",
                        "tertiary-fixed": "#ffdcc0",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "surface-bright": "#f7f9ff",
                        "secondary-container": "#ff850d",
                        "surface-container": "#ebeef4",
                        "inverse-on-surface": "#eef1f6",
                        "on-tertiary-container": "#fff6f1",
                        "surface-dim": "#d7dae0",
                        "secondary-fixed": "#ffdcc6",
                        "surface-container-low": "#f1f4f9",
                        "error": "#ba1a1a",
                        "on-background": "#181c20",
                        "outline": "#707881",
                        "on-surface-variant": "#404850",
                        "on-secondary-container": "#602e00",
                        "surface-container-lowest": "#ffffff",
                        "on-error": "#ffffff",
                        "surface-tint": "#006399",
                        "secondary-fixed-dim": "#ffb784",
                        "on-primary-container": "#f3f7ff",
                        "surface-container-highest": "#e0e2e8",
                        "secondary": "#954a00",
                        "surface-variant": "#e0e2e8",
                        "primary-fixed": "#cde5ff",
                        "on-secondary": "#ffffff",
                        "primary": "#005d90",
                        "inverse-primary": "#94ccff",
                        "surface-container-high": "#e6e8ee",
                        "tertiary-container": "#a95f00",
                        "background": "#f7f9ff",
                        "on-secondary-fixed-variant": "#713700",
                        "primary-fixed-dim": "#94ccff",
                        "on-surface": "#181c20",
                        "on-secondary-fixed": "#301400",
                        "surface": "#f7f9ff",
                        "on-tertiary": "#ffffff",
                        "primary-container": "#0077b6",
                        "on-primary-fixed-variant": "#004b74",
                        "on-tertiary-fixed": "#2e1600",
                        "tertiary-fixed-dim": "#ffb877",
                        "outline-variant": "#bfc7d1",
                        "on-primary": "#ffffff",
                        "inverse-surface": "#2d3135"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-sm": "8px",
                        "stack-lg": "32px",
                        "unit": "8px",
                        "container-padding": "24px",
                        "gutter": "16px",
                        "stack-md": "16px"
                    },
                    "fontFamily": {
                        "body-md": ["Inter"],
                        "title-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "display-lg-mobile": ["Lexend"],
                        "body-lg": ["Inter"],
                        "headline-md": ["Lexend"]
                    },
                    "fontSize": {
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Custom Keyframes & 3D Styles for Tactile Precision */
        @keyframes emergency-pulse {
            0% { transform: scale(1); opacity: 0.6; }
            100% { transform: scale(2.5); opacity: 0; }
        }
        
        @keyframes mascot-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        .ring-animation {
            animation: emergency-pulse 2.5s infinite cubic-bezier(0.215, 0.61, 0.355, 1);
            border: 4px solid #F77F00;
        }

        .ring-delay-1 { animation-delay: 0s; }
        .ring-delay-2 { animation-delay: 0.8s; }
        .ring-delay-3 { animation-delay: 1.6s; }

        /* Tactile Claymorphism Panic Button */
        .btn-panic-3d {
            background: linear-gradient(145deg, #ff8c33, #d96100);
            box-shadow: 
                0 20px 40px rgba(247, 127, 0, 0.5), /* Outer ambient glow */
                inset 0 -12px 24px rgba(0, 0, 0, 0.25), /* Deep bottom inner shadow */
                inset 0 12px 24px rgba(255, 255, 255, 0.6); /* Soft top highlight */
            border-bottom: 12px solid #b34d00;
            transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .btn-panic-3d:active {
            transform: translateY(8px);
            border-bottom-width: 4px;
            box-shadow: 
                0 10px 20px rgba(247, 127, 0, 0.4),
                inset 0 -6px 12px rgba(0, 0, 0, 0.25),
                inset 0 6px 12px rgba(255, 255, 255, 0.6);
        }

        /* Neumorphic Recess for the button housing */
        .housing-recess {
            box-shadow: 
                inset 8px 8px 16px rgba(0, 0, 0, 0.05),
                inset -8px -8px 16px rgba(255, 255, 255, 0.8);
            background: #ffffff;
        }
    </style>
</head>
<body class="bg-surface-container-lowest text-on-surface font-body-md min-h-screen flex flex-col antialiased">
<!-- TopAppBar JSON Blueprint Execution -->
<header class="w-full top-0 left-0 sticky bg-background shadow-none z-40">
<div class="flex items-center justify-between px-gutter h-16 w-full max-w-md mx-auto">
<button class="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 transition-transform flex items-center justify-center w-12 h-12 rounded-full">
<span class="material-symbols-outlined" data-icon="close" style="font-variation-settings: 'FILL' 0;">close</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile font-bold text-primary tracking-tight">MARKIR</h1>
<button class="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 transition-transform flex items-center justify-center w-12 h-12 rounded-full">
<!-- Empty trailing area to balance the center alignment as per 'avatar' trailing type placeholder, keeping it clean for alert state -->
</button>
</div>
</header>
<!-- Main Alert Canvas -->
<!-- Navigation Shell suppressed per strict rules: Task-Focused/Linear intent (Emergency State) -->
<main class="flex-1 flex flex-col items-center justify-center px-container-padding pb-20 w-full max-w-md mx-auto relative overflow-hidden">
<!-- Subtle background hazard stripes -->
<div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 20px, #000 20px, #000 40px);"></div>
<div class="w-full flex flex-col items-center z-10 space-y-16">
<!-- Mascot Section -->
<div class="relative" style="animation: mascot-float 4s ease-in-out infinite;">
<!-- Red warning stroke generated via heavy drop-shadow filter -->
<img alt="Mascot Alert" class="w-48 h-48 object-contain drop-shadow-[0_0_25px_rgba(220,38,38,0.8)]" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
<!-- Alert Badge -->
<div class="absolute -top-4 -right-4 bg-error text-on-error rounded-full w-12 h-12 flex items-center justify-center shadow-lg animate-bounce">
<span class="material-symbols-outlined font-bold text-3xl" data-icon="warning" style="font-variation-settings: 'FILL' 1;">warning</span>
</div>
</div>
<!-- Panic Button Interactive Cluster -->
<div class="relative w-80 h-80 flex items-center justify-center housing-recess rounded-full">
<!-- Concentric Pulsing Rings -->
<div class="absolute inset-0 rounded-full ring-animation ring-delay-1 pointer-events-none"></div>
<div class="absolute inset-0 rounded-full ring-animation ring-delay-2 pointer-events-none"></div>
<div class="absolute inset-0 rounded-full ring-animation ring-delay-3 pointer-events-none"></div>
<!-- Main Tactile 3D Button -->
<button class="relative z-10 w-56 h-56 rounded-full btn-panic-3d flex items-center justify-center group focus:outline-none focus:ring-4 focus:ring-error focus:ring-offset-8 focus:ring-offset-surface-container-lowest">
<div class="flex flex-col items-center space-y-2 opacity-90 group-active:opacity-100 transition-opacity">
<span class="material-symbols-outlined text-white text-6xl" data-icon="notifications_active" style="font-variation-settings: 'FILL' 1;">notifications_active</span>
<span class="text-white font-title-lg text-title-lg tracking-widest font-bold">SOS</span>
</div>
</button>
</div>
<!-- Action Copy -->
<div class="text-center space-y-2 px-4">
<h2 class="font-headline-md text-headline-md font-extrabold text-primary uppercase tracking-wider">
                    Tap to Call<br/>Emergency
                </h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-[280px] mx-auto mt-4">
                    Only use in case of immediate danger or critical parking incidents.
                </p>
</div>
</div>
</main>
</body></html>

<!-- Help & Support (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Help &amp; Support</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config -->
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "surface-variant": "#e0e2e8",
                    "on-secondary-container": "#602e00",
                    "on-primary-fixed": "#001d32",
                    "tertiary": "#864a00",
                    "surface-bright": "#f7f9ff",
                    "secondary-fixed": "#ffdcc6",
                    "outline-variant": "#bfc7d1",
                    "inverse-primary": "#94ccff",
                    "on-tertiary": "#ffffff",
                    "on-tertiary-fixed": "#2e1600",
                    "on-primary": "#ffffff",
                    "on-background": "#181c20",
                    "primary-fixed-dim": "#94ccff",
                    "outline": "#707881",
                    "surface-container-highest": "#e0e2e8",
                    "on-primary-fixed-variant": "#004b74",
                    "tertiary-fixed": "#ffdcc0",
                    "tertiary-container": "#a95f00",
                    "on-primary-container": "#f3f7ff",
                    "inverse-on-surface": "#eef1f6",
                    "surface-dim": "#d7dae0",
                    "inverse-surface": "#2d3135",
                    "background": "#f7f9ff",
                    "primary-container": "#0077b6",
                    "on-surface-variant": "#404850",
                    "surface-tint": "#006399",
                    "primary-fixed": "#cde5ff",
                    "on-error": "#ffffff",
                    "surface-container-low": "#f1f4f9",
                    "primary": "#005d90",
                    "on-tertiary-fixed-variant": "#6c3a00",
                    "error": "#ba1a1a",
                    "surface-container-lowest": "#ffffff",
                    "secondary-fixed-dim": "#ffb784",
                    "error-container": "#ffdad6",
                    "surface": "#f7f9ff",
                    "surface-container": "#ebeef4",
                    "secondary-container": "#ff850d",
                    "on-secondary-fixed": "#301400",
                    "secondary": "#954a00",
                    "on-tertiary-container": "#fff6f1",
                    "on-secondary": "#ffffff",
                    "on-surface": "#181c20",
                    "tertiary-fixed-dim": "#ffb877",
                    "on-secondary-fixed-variant": "#713700",
                    "on-error-container": "#93000a",
                    "surface-container-high": "#e6e8ee"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "stack-lg": "32px",
                    "gutter": "16px",
                    "unit": "8px",
                    "container-padding": "24px",
                    "stack-sm": "8px",
                    "stack-md": "16px"
            },
            "fontFamily": {
                    "label-md": [
                            "Inter"
                    ],
                    "body-md": [
                            "Inter"
                    ],
                    "headline-md": [
                            "Lexend"
                    ],
                    "title-lg": [
                            "Lexend"
                    ],
                    "display-lg": [
                            "Lexend"
                    ],
                    "body-lg": [
                            "Inter"
                    ],
                    "display-lg-mobile": [
                            "Lexend"
                    ]
            },
            "fontSize": {
                    "label-md": [
                            "12px",
                            {
                                    "lineHeight": "16px",
                                    "letterSpacing": "0.05em",
                                    "fontWeight": "600"
                            }
                    ],
                    "body-md": [
                            "14px",
                            {
                                    "lineHeight": "20px",
                                    "fontWeight": "400"
                            }
                    ],
                    "headline-md": [
                            "24px",
                            {
                                    "lineHeight": "32px",
                                    "fontWeight": "600"
                            }
                    ],
                    "title-lg": [
                            "20px",
                            {
                                    "lineHeight": "28px",
                                    "fontWeight": "600"
                            }
                    ],
                    "display-lg": [
                            "40px",
                            {
                                    "lineHeight": "48px",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ],
                    "body-lg": [
                            "16px",
                            {
                                    "lineHeight": "24px",
                                    "fontWeight": "400"
                            }
                    ],
                    "display-lg-mobile": [
                            "32px",
                            {
                                    "lineHeight": "36px",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ]
            }
    },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 1,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        
        /* Neumorphic Extrusion (Light Mode) */
        .neu-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
            transition: all 0.2s ease-in-out;
        }
        
        /* Neumorphic Inset (Inputs) */
        .neu-inset {
            box-shadow: inset -4px -4px 10px #FFFFFF, inset 4px 4px 10px #D1D9E6;
        }
        
        /* Claymorphic Tactile Button */
        .clay-btn {
            box-shadow: inset 0px -4px 0px rgba(0, 0, 0, 0.15), 0px 4px 10px rgba(0, 0, 0, 0.05);
            transition: transform 0.1s, box-shadow 0.1s;
        }
        
        .clay-btn:active {
            transform: translateY(2px);
            box-shadow: inset 0px -2px 0px rgba(0, 0, 0, 0.15), 0px 2px 5px rgba(0, 0, 0, 0.05);
        }
        
        /* Subtle texture overlay for premium feel */
        body {
            background-color: #f7f9ff;
            background-image: radial-gradient(rgba(0, 93, 144, 0.03) 1px, transparent 1px);
            background-size: 20px 20px;
        }
        
        /* Hide scrollbar for clean UI */
        ::-webkit-scrollbar {
            display: none;
        }
    </style>
</head>
<body class="bg-surface text-on-surface min-h-screen pb-32">
<!-- TopAppBar JSON Component -->
<header class="w-full top-0 left-0 sticky z-40 bg-surface shadow-none flex items-center justify-between px-gutter h-16 max-w-md mx-auto">
<button aria-label="Menu" class="text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform flex items-center justify-center p-2 rounded-full neu-card">
<span class="material-symbols-outlined">menu</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile font-bold text-primary tracking-tight">MARKIR</h1>
<button aria-label="User profile avatar" class="text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform w-10 h-10 rounded-full neu-card overflow-hidden">
<!-- Using a solid color as placeholder since no image is provided, matching the premium feel -->
<div class="w-full h-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-title-lg">M</div>
</button>
</header>
<!-- Main Content Canvas -->
<main class="w-full max-w-md mx-auto px-container-padding flex flex-col gap-stack-lg pt-8">
<!-- Mascot Hero Section -->
<section class="flex flex-col items-center justify-center text-center animate-[fadeIn_0.5s_ease-out]">
<div class="w-48 h-48 mb-6 relative drop-shadow-[0_20px_30px_rgba(0,93,144,0.15)] hover:-translate-y-2 transition-transform duration-300">
<img alt="Guard Cone with headset mascot" class="w-full h-full object-contain filter contrast-105 brightness-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoHGKAyj9mET1_uGalGTYJ-dmc4GWhHmt-8_6Cwaj_wSgUKQasGsO-AncHN968pnIFB7eCjgVGlWIn1myYmpvRZHVFtalzzzbgkKIf71j6Jd351TPr7o8wXBxjTOpL88ROJD89OTsRSyKLPG9TQSuqkXC4f3U_59aiLG8AaDLaOtf07GZvF9ePz_SG1S2Er3XhbCeyRuspEXNKNvuxF-KsrPc-iVjI36vu9-1FPMWApPDN8sNfjs2PXnW-pQAd2XXShZwSQ17h5SOF"/>
</div>
<h2 class="font-headline-md text-headline-md text-primary mb-2">Bantuan &amp; Dukungan</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Halo! Ada yang bisa kami bantu hari ini?</p>
</section>
<!-- Search Bar (Neumorphic Inset) -->
<section class="w-full">
<div class="relative w-full">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">search</span>
</div>
<input class="w-full bg-surface-bright text-on-surface font-body-lg text-body-lg rounded-xl py-4 pl-12 pr-4 outline-none neu-inset focus:ring-2 focus:ring-primary-container/50 border-none transition-all placeholder:text-outline-variant" placeholder="Cari bantuan atau panduan..." type="text"/>
</div>
</section>
<!-- Vertical Action Buttons (Bento-style layout) -->
<section class="w-full flex flex-col gap-stack-md">
<button class="w-full bg-surface-bright rounded-2xl p-6 flex items-center justify-between neu-card clay-btn group">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary-container shadow-[inset_0px_-2px_4px_rgba(0,0,0,0.1)]">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">support_agent</span>
</div>
<div class="text-left">
<h3 class="font-title-lg text-title-lg text-[#0077B6]">Live Chat Petugas</h3>
<p class="font-label-md text-label-md text-on-surface-variant font-normal mt-1">Hubungi tim support secara langsung</p>
</div>
</div>
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
</button>
<button class="w-full bg-surface-bright rounded-2xl p-6 flex items-center justify-between neu-card clay-btn group">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shadow-[inset_0px_-2px_4px_rgba(0,0,0,0.1)]">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">nfc</span>
</div>
<div class="text-left">
<h3 class="font-title-lg text-title-lg text-[#0077B6]">FAQ Kendala NFC</h3>
<p class="font-label-md text-label-md text-on-surface-variant font-normal mt-1">Solusi masalah tap kartu &amp; pembayaran</p>
</div>
</div>
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
</button>
<button class="w-full bg-surface-bright rounded-2xl p-6 flex items-center justify-between neu-card clay-btn group">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-error shadow-[inset_0px_-2px_4px_rgba(0,0,0,0.1)]">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">report</span>
</div>
<div class="text-left">
<h3 class="font-title-lg text-title-lg text-[#0077B6]">Lapor Pungli</h3>
<p class="font-label-md text-label-md text-on-surface-variant font-normal mt-1">Adukan pungutan liar atau jukir ilegal</p>
</div>
</div>
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
</button>
</section>
</main>
<!-- BottomNavBar JSON Component -->
<!-- Note: Profile is selected as active because Help/Support usually falls under user profile/settings context in modern apps if not explicit -->
<nav class="fixed bottom-0 w-full z-50 rounded-t-xl bg-surface-container shadow-[0_-8px_20px_rgba(0,0,0,0.05)] md:hidden">
<div class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
<a class="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant/50 active:translate-y-1 transition-all duration-150" href="#">
<span class="material-symbols-outlined mb-1">home</span>
<span class="font-label-md text-label-md">Beranda</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant/50 active:translate-y-1 transition-all duration-150" href="#">
<span class="material-symbols-outlined mb-1">local_parking</span>
<span class="font-label-md text-label-md">Parkir</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant/50 active:translate-y-1 transition-all duration-150" href="#">
<span class="material-symbols-outlined mb-1">history</span>
<span class="font-label-md text-label-md">Riwayat</span>
</a>
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 hover:bg-surface-variant/50 active:translate-y-1 transition-all duration-150" href="#">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 1;">person</span>
<span class="font-label-md text-label-md">Profil</span>
</a>
</div>
</nav>
<!-- Basic animations for tactile feel -->
<script>
        document.addEventListener('DOMContentLoaded', () => {
            const buttons = document.querySelectorAll('.clay-btn');
            
            buttons.forEach(btn => {
                btn.addEventListener('touchstart', () => {
                    btn.style.transform = 'translateY(2px)';
                });
                btn.addEventListener('touchend', () => {
                    btn.style.transform = 'translateY(0)';
                });
            });
        });
    </script>
</body></html>

<!-- Help & Support (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" name="viewport"/>
<title>MARKIR - Help &amp; Support</title>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-surface": "#e0e2e8",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-secondary": "#502500",
                      "on-error-container": "#ffdad6",
                      "surface-container-high": "#272a2f",
                      "on-secondary-fixed-variant": "#713700",
                      "on-secondary-fixed": "#301400",
                      "surface-container": "#1c2024",
                      "secondary-container": "#f47d00",
                      "secondary": "#ffb784",
                      "on-tertiary-container": "#fff6f1",
                      "surface-container-lowest": "#0b0f12",
                      "secondary-fixed-dim": "#ffb784",
                      "error-container": "#93000a",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "error": "#ffb4ab",
                      "surface": "#101418",
                      "surface-tint": "#94ccff",
                      "primary-fixed": "#cde5ff",
                      "on-error": "#690005",
                      "primary": "#94ccff",
                      "surface-container-low": "#181c20",
                      "primary-container": "#0077b6",
                      "on-surface-variant": "#bfc7d1",
                      "tertiary-container": "#a95f00",
                      "on-primary-container": "#f3f7ff",
                      "tertiary-fixed": "#ffdcc0",
                      "background": "#101418",
                      "inverse-on-surface": "#2d3135",
                      "surface-dim": "#101418",
                      "inverse-surface": "#e0e2e8",
                      "on-tertiary-fixed": "#2e1600",
                      "on-primary": "#003352",
                      "on-background": "#e0e2e8",
                      "surface-bright": "#36393e",
                      "secondary-fixed": "#ffdcc6",
                      "outline-variant": "#404850",
                      "inverse-primary": "#006399",
                      "on-tertiary": "#4b2700",
                      "surface-container-highest": "#31353a",
                      "on-primary-fixed-variant": "#004b74",
                      "primary-fixed-dim": "#94ccff",
                      "outline": "#8a919b",
                      "surface-variant": "#31353a",
                      "on-secondary-container": "#572900",
                      "on-primary-fixed": "#001d32",
                      "tertiary": "#ffb877"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "gutter": "16px",
                      "margin-mobile": "20px",
                      "lg": "40px",
                      "md": "24px",
                      "base": "8px",
                      "margin-desktop": "48px",
                      "xs": "4px",
                      "sm": "12px",
                      "xl": "64px"
              },
              "fontFamily": {
                      "label-caps": ["Lexend"],
                      "body-md": ["Lexend"],
                      "headline-lg": ["Lexend"],
                      "title-md": ["Lexend"],
                      "headline-lg-mobile": ["Lexend"],
                      "display-lg": ["Lexend"],
                      "body-lg": ["Lexend"]
              },
              "fontSize": {
                      "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700"}],
                      "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                      "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                      "title-md": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
                      "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}],
                      "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
              }
            }
          }
        }
    </script>
<style>
        /* Custom Neumorphic Utilities */
        .neumorphic-inset {
            box-shadow: inset 4px 4px 10px rgba(0,0,0,0.6), inset -2px -2px 10px rgba(255,255,255,0.02);
            border-top: 1px solid rgba(0,0,0,0.8);
            border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .neumorphic-raised {
            box-shadow: 4px 4px 10px rgba(0,0,0,0.4), -2px -2px 10px rgba(255,255,255,0.05);
            border-top: 1px solid rgba(255,255,255,0.1);
        }
        .accent-glow {
            box-shadow: 0 0 15px rgba(244, 125, 0, 0.4);
        }
        .text-glow {
            text-shadow: 0 0 8px rgba(244, 125, 0, 0.5);
        }
        
        /* Hide scrollbar for a cleaner look */
        ::-webkit-scrollbar {
            display: none;
        }
        body {
            -ms-overflow-style: none;
            scrollbar-width: none;
            background-color: #000000; /* Force deep black per request */
        }
    </style>
</head>
<body class="bg-[#000000] text-on-surface font-body-md min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary pb-24">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-surface text-primary dark:text-primary font-title-md text-title-md docked full-width top-0 border-b border-white/10 bg-surface/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] flex justify-between items-center px-margin-mobile h-16 w-full z-50 sticky">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full overflow-hidden neumorphic-raised flex items-center justify-center bg-surface-container">
<img alt="Avatar Placeholder" class="w-full h-full object-cover" data-alt="A small circular avatar placeholder image showing an abstract 3D orange traffic cone mascot. The mascot is rendered in a modern, glossy 3D style against a dark background, fitting a high-tech app aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBRwtz3a-kn30kFxcGexg3tqffMPXUoSuRLXI_uQ3-98hpuSJMMNh8zX_WhHFl4QSKuuwh07lirau-NJ7Asi0H_QBgkpFpbj29UOps8Lq0RSBqAmhUTrZSxLbaYHT0qaK4fa8dE3XSAB3VEAUWHV4Wb7yJssBp4-GY0syAMyCn8LGR2S8C4irCl4rIzjurn62Cf9yx7i2SlIjKXRcJqh6rKUabg2QG6YqrSYX-a4k1C6GEcpznsDI8nySwh7UkjMFGfbj0Z3T47y2S"/>
</div>
<span class="font-display-lg text-display-lg font-black tracking-tighter text-primary dark:text-primary leading-none" style="font-size: 24px;">MARKIR</span>
</div>
<button class="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 transition-transform neumorphic-raised bg-surface-container">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</header>
<!-- Main Content Canvas -->
<main class="flex-1 px-margin-mobile pt-lg max-w-lg mx-auto w-full flex flex-col gap-lg pb-xl">
<!-- Hero Mascot Section -->
<section class="flex flex-col items-center justify-center pt-md pb-sm relative">
<!-- Ambient Glow behind mascot -->
<div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-secondary-container rounded-full blur-[80px] opacity-30 z-0"></div>
<div class="relative z-10 w-48 h-48 flex items-center justify-center">
<img alt="Guard Cone Mascot" class="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(244,125,0,0.3)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8lpG7OZRvhOBAamRpzMTbgYfc0KU7J5tFR3QwlKP9pxcks7aiFS2wA3YwEpfB2vTH5fB3fN2XKTc8HtjBFgkELEGe-SMj1tuQqlFuK4dgqEjfGF0VzcXluwtipl2_TlyWJvzMIQ5US4XOdHbo5TveYuZNh_1fIRaVYCJ8YJLwm4dWEQ2IVKr8DXfAB8ebV1fd6T---gI-G8pVP6sSjhyYDO388MeH7rF0nLnv62yikSUlcxEo4tvmzAb4XF481iBCKRLCVCDn9sKh"/>
</div>
<div class="mt-md text-center">
<h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs">Pusat Bantuan</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Tim MARKIR siap membantu Anda.</p>
</div>
</section>
<!-- Search Bar (Recessed) -->
<section class="w-full">
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline-variant group-focus-within:text-secondary transition-colors" style="font-variation-settings: 'FILL' 0;">search</span>
</div>
<input class="w-full bg-[#05070a] text-on-surface font-body-md text-body-md rounded-xl py-sm pl-xl pr-sm placeholder:text-outline-variant focus:outline-none focus:ring-1 focus:ring-secondary/50 neumorphic-inset transition-all h-14" placeholder="Cari bantuan atau panduan..." type="text"/>
</div>
</section>
<!-- Vertical Action Buttons -->
<section class="w-full flex flex-col gap-md mt-sm">
<!-- Button 1: Live Chat -->
<button class="w-full h-20 bg-surface-container rounded-xl flex items-center px-md group neumorphic-inset relative overflow-hidden transition-transform active:scale-[0.98] border border-transparent hover:border-secondary/30">
<!-- Inner glow indicator for active vibe -->
<div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary opacity-50 shadow-[0_0_10px_rgba(244,125,0,0.8)]"></div>
<div class="w-12 h-12 rounded-full bg-[#0a0c10] neumorphic-inset flex items-center justify-center text-secondary mr-md shadow-[0_0_15px_rgba(244,125,0,0.15)] group-hover:shadow-[0_0_20px_rgba(244,125,0,0.3)] transition-all">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">support_agent</span>
</div>
<div class="flex-1 text-left">
<h3 class="font-title-md text-title-md text-on-surface font-bold">Live Chat Petugas</h3>
<p class="font-label-caps text-label-caps text-on-surface-variant opacity-70 mt-1 uppercase">Tersedia 24/7</p>
</div>
<span class="material-symbols-outlined text-outline-variant group-hover:text-secondary group-hover:translate-x-1 transition-all">chevron_right</span>
</button>
<!-- Button 2: FAQ -->
<button class="w-full h-20 bg-surface-container rounded-xl flex items-center px-md group neumorphic-inset transition-transform active:scale-[0.98] border border-transparent hover:border-secondary/20">
<div class="w-12 h-12 rounded-full bg-[#0a0c10] neumorphic-inset flex items-center justify-center text-primary mr-md group-hover:text-secondary transition-colors">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">contactless</span>
</div>
<div class="flex-1 text-left">
<h3 class="font-title-md text-title-md text-on-surface font-bold">FAQ Kendala NFC</h3>
</div>
<span class="material-symbols-outlined text-outline-variant group-hover:text-secondary group-hover:translate-x-1 transition-all">chevron_right</span>
</button>
<!-- Button 3: Lapor Pungli -->
<button class="w-full h-20 bg-surface-container rounded-xl flex items-center px-md group neumorphic-inset transition-transform active:scale-[0.98] border border-transparent hover:border-error/30">
<div class="w-12 h-12 rounded-full bg-[#0a0c10] neumorphic-inset flex items-center justify-center text-error mr-md">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">gavel</span>
</div>
<div class="flex-1 text-left">
<h3 class="font-title-md text-title-md text-on-surface font-bold">Lapor Pungli</h3>
</div>
<span class="material-symbols-outlined text-outline-variant group-hover:text-error group-hover:translate-x-1 transition-all">chevron_right</span>
</button>
</section>
</main>
<!-- BottomNavBar (Hidden on desktop, shown on mobile) -->
<!-- Note: Following instruction to highlight 'Profile' or related intent. Help/Support usually falls under Profile/Settings in this array. -->
<nav class="md:hidden bg-surface-container dark:bg-surface-container text-secondary dark:text-secondary font-label-caps text-label-caps docked full-width bottom-0 rounded-t-xl bg-surface-container/90 backdrop-blur-xl border-t border-white/5 shadow-[0_-8px_20px_rgba(0,0,0,0.6)] fixed bottom-0 left-0 w-full h-20 z-50 flex justify-around items-center px-4 pb-safe pb-4">
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16 group">
<div class="w-10 h-10 rounded-full flex items-center justify-center group-active:neumorphic-inset transition-all">
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: 'FILL' 0;">local_parking</span>
</div>
<span class="mt-1 font-label-caps text-[10px]">Parking</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16 group">
<div class="w-10 h-10 rounded-full flex items-center justify-center group-active:neumorphic-inset transition-all">
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: 'FILL' 0;">directions_car</span>
</div>
<span class="mt-1 font-label-caps text-[10px]">Vehicles</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16 group -mt-6">
<div class="w-14 h-14 rounded-full bg-surface-container border border-white/5 shadow-[0_-4px_10px_rgba(0,0,0,0.5)] flex items-center justify-center group-active:neumorphic-inset transition-all">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 0;">token</span>
</div>
<span class="mt-1 font-label-caps text-[10px]">Mascot</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16 group">
<div class="w-10 h-10 rounded-full flex items-center justify-center group-active:neumorphic-inset transition-all">
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: 'FILL' 0;">history</span>
</div>
<span class="mt-1 font-label-caps text-[10px]">History</span>
</button>
<!-- Active state for Help/Support context mapped to Profile -->
<button class="flex flex-col items-center justify-center text-secondary drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16">
<div class="w-10 h-10 rounded-full flex items-center justify-center neumorphic-inset text-secondary">
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: 'FILL' 1;">person</span>
</div>
<span class="mt-1 font-label-caps text-[10px] text-glow">Profile</span>
</button>
</nav>
<script>
        // Simple JS for ripple or focus effects could go here.
        // For now, relies on CSS active states and focus-within for tactile feedback.
    </script>
</body></html>

<!-- A high-end 3D claymorphic minimalist mascot of an orange traffic cone (#F77F00) wearing a sleek, tiny modern customer support headset with a small microphone. The cone features a sleek, embossed metallic marine blue ring (#0077B6) around its center. The mascot emits a subtle neon orange glow against a solid black background. High contrast, premium 3D render. -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" name="viewport"/>
<title>MARKIR - Live Chat</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "tertiary-fixed": "#ffdcc0",
                      "on-primary": "#003352",
                      "surface-container-highest": "#31353a",
                      "primary-fixed": "#cde5ff",
                      "primary": "#94ccff",
                      "surface-container-high": "#272a2f",
                      "primary-fixed-dim": "#94ccff",
                      "inverse-on-surface": "#2d3135",
                      "outline-variant": "#404850",
                      "outline": "#8a919b",
                      "on-secondary-fixed": "#301400",
                      "surface-variant": "#31353a",
                      "secondary-fixed-dim": "#ffb784",
                      "on-tertiary-fixed": "#2e1600",
                      "on-tertiary": "#4b2700",
                      "tertiary-container": "#a95f00",
                      "background": "#101418",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "secondary-container": "#f47d00",
                      "secondary": "#ffb784",
                      "on-error": "#690005",
                      "surface-container-low": "#181c20",
                      "error-container": "#93000a",
                      "surface": "#101418",
                      "inverse-primary": "#006399",
                      "error": "#ffb4ab",
                      "tertiary": "#ffb877",
                      "surface-container": "#1c2024",
                      "on-secondary-fixed-variant": "#713700",
                      "on-secondary-container": "#572900",
                      "surface-tint": "#94ccff",
                      "surface-dim": "#101418",
                      "surface-container-lowest": "#0b0f12",
                      "on-secondary": "#502500",
                      "primary-container": "#0077b6",
                      "on-primary-container": "#f3f7ff",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-surface-variant": "#bfc7d1",
                      "secondary-fixed": "#ffdcc6",
                      "on-primary-fixed": "#001d32",
                      "inverse-surface": "#e0e2e8",
                      "on-tertiary-container": "#fff6f1",
                      "surface-bright": "#36393e",
                      "on-surface": "#e0e2e8",
                      "on-error-container": "#ffdad6",
                      "on-primary-fixed-variant": "#004b74",
                      "on-background": "#e0e2e8"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "gutter": "16px",
                      "sm": "12px",
                      "margin-mobile": "20px",
                      "xs": "4px",
                      "base": "8px",
                      "md": "24px",
                      "margin-desktop": "48px",
                      "lg": "40px",
                      "xl": "64px"
              },
              "fontFamily": {
                      "title-md": [
                              "Lexend"
                      ],
                      "headline-lg": [
                              "Lexend"
                      ],
                      "label-caps": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "headline-lg-mobile": [
                              "Lexend"
                      ],
                      "body-md": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Lexend"
                      ]
              },
              "fontSize": {
                      "title-md": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "500"
                              }
                      ],
                      "headline-lg": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-lg-mobile": [
                              "28px",
                              {
                                      "lineHeight": "36px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ]
              }
            },
          }
        }
    </script>
<style>
        body {
            background-color: #000000;
        }
        
        /* Neumorphic Extruded Shadow */
        .shadow-extruded {
            box-shadow: 4px 4px 10px rgba(0,0,0,0.4), -2px -2px 10px rgba(255,255,255,0.05);
        }
        
        /* Neumorphic Inset Shadow */
        .shadow-inset {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.6), inset -2px -2px 6px rgba(255,255,255,0.02);
        }
        
        /* Secondary Glow */
        .glow-secondary {
            box-shadow: 0 0 15px rgba(255, 183, 132, 0.3);
        }
        
        /* Primary Glow */
        .glow-primary {
            box-shadow: 0 0 15px rgba(148, 204, 255, 0.2);
        }

        /* Top highlight for glossy feel */
        .gloss-top {
            border-top: 1px solid rgba(255,255,255,0.1);
        }
        
        /* Scrollbar hiding */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        /* Chat Specific Layout */
        .chat-container {
            height: calc(100vh - 64px - 80px); /* Subtract Header and Input area */
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="text-on-background font-body-lg antialiased overflow-hidden flex flex-col h-screen">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-surface text-primary dark:text-primary font-title-md text-title-md docked full-width top-0 border-b border-white/10 bg-surface/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] flex justify-between items-center px-margin-mobile h-16 w-full z-50 shrink-0">
<div class="flex items-center gap-sm">
<button class="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_back</span>
</button>
<div class="flex items-center gap-sm relative">
<div class="w-10 h-10 rounded-full overflow-hidden shadow-extruded glow-secondary border border-secondary/20 bg-background flex items-center justify-center">
<img alt="3D Orange Traffic Cone Mascot with blue metallic ring" class="w-full h-full object-cover" data-alt="A 3D render of an orange traffic cone mascot. The cone is vibrant orange with a glossy, slightly textured surface, resembling thick rubber or plastic. It features a prominent metallic blue ring circling its midsection. The cone is wearing a sleek, modern silver headset with a small microphone extending towards the front. The lighting is cinematic, casting a soft volumetric orange glow around the mascot against a pure black background, emphasizing its physical, tactile qualities in a high-tech, neo-skeuomorphic style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYElEhSFKf8Y3z3GuywbTUwM7M_z62Z7mQi0dzGj06mjJNchCxiGws8TWowMs_FMhMWkGIcSDYoDWzKE-DvBJTwD-XWOw8kjvmygTlbk-yvdfcTRSYws5KqlzO0ET6vbZOizfq167HgSk1KiVJzqYfAqTZ4JaF5CeigGsGlBC0V-A6eWMAR6byV1nKZNMmwkCrcoz4KpNd97fXuV5cXyvRKUHb-E2CsTR9DJz7vATcYdYms_joL1Hy_3fLeGcq1UbP9jEFdAZEUIgB"/>
</div>
<div class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-surface"></div>
</div>
<div class="flex flex-col justify-center">
<span class="font-display-lg text-title-md font-black tracking-tighter text-primary dark:text-primary leading-tight">MARKIR</span>
<span class="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Support Agent</span>
</div>
</div>
<button class="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">more_vert</span>
</button>
</header>
<!-- Chat Canvas -->
<main class="chat-container flex-1 overflow-y-auto no-scrollbar p-margin-mobile flex flex-col gap-md relative">
<!-- Date Divider -->
<div class="flex justify-center w-full my-sm">
<span class="bg-surface-container-high text-on-surface-variant text-label-caps font-label-caps px-4 py-1 rounded-full shadow-extruded gloss-top text-[10px]">Today, 10:42 AM</span>
</div>
<!-- Agent Message -->
<div class="flex gap-sm max-w-[85%] self-start animate-fade-in-up">
<div class="w-8 h-8 rounded-full overflow-hidden shadow-extruded shrink-0 glow-secondary border border-secondary/20">
<img alt="Guard Cone Mascot" class="w-full h-full object-cover" data-alt="Close up 3D render of a vibrant orange traffic cone mascot wearing a modern silver communication headset. It has a glossy metallic blue ring around the middle. The mascot is illuminated by a soft, warm inner glow against a deep black void, highlighting the neumorphic, physical texture of its surface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTc5TrW-8lbCzWLH2ZuhnGH2XqyQjvXPAWQ9Imvr3AoahfruyFejd51njtmewwMk2E94wdK0s6_UNfnYwp3JfCC1tSRM8a-y02kPd9X4N4t8K5FPqz-yg9fN5vtWIr1KIGQPBKl5u8Xx6OL7h2Hm2fl_Tm98ghZYwGycvXffIp4WbyYr1frtMLS3DQmxuDNUduxD6yZa-EnbXOI0MMIArz6X3sRFkxZcbolR7OMBgmisRLmCrUIYLlgEnOIawAfa-xE-fFq1-xG-BM"/>
</div>
<div class="flex flex-col gap-1">
<div class="bg-[#121212] rounded-2xl rounded-tl-sm p-4 shadow-extruded border border-primary/20 gloss-top relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
<p class="text-on-surface font-body-md text-sm relative z-10 leading-relaxed">
                        Hello! I'm your MARKIR Guardian. I noticed a slight anomaly in the parking zone assigned to vehicle <span class="text-primary font-bold">CX-092</span>. How can I assist you with this today?
                    </p>
</div>
<span class="text-[10px] text-on-surface-variant pl-1">10:42 AM</span>
</div>
</div>
<!-- User Message -->
<div class="flex gap-sm max-w-[85%] self-end flex-row-reverse animate-fade-in-up" style="animation-delay: 100ms;">
<div class="flex flex-col gap-1 items-end">
<div class="bg-primary-container/20 rounded-2xl rounded-tr-sm p-4 shadow-extruded border border-secondary/30 gloss-top relative overflow-hidden backdrop-blur-sm">
<div class="absolute inset-0 bg-gradient-to-bl from-secondary/5 to-transparent pointer-events-none"></div>
<p class="text-on-primary-container font-body-md text-sm relative z-10 leading-relaxed">
                        Hi, yes. I saw the alert. Is it blocked or just an expired meter?
                    </p>
</div>
<div class="flex items-center gap-1 pr-1">
<span class="text-[10px] text-on-surface-variant">10:45 AM</span>
<span class="material-symbols-outlined text-[14px] text-primary" style="font-variation-settings: 'FILL' 1;">done_all</span>
</div>
</div>
</div>
<!-- Agent Message with Action Card -->
<div class="flex gap-sm max-w-[90%] self-start animate-fade-in-up" style="animation-delay: 200ms;">
<div class="w-8 h-8 rounded-full overflow-hidden shadow-extruded shrink-0 glow-secondary border border-secondary/20">
<img alt="Guard Cone Mascot" class="w-full h-full object-cover" data-alt="Close up 3D render of a vibrant orange traffic cone mascot wearing a modern silver communication headset. It has a glossy metallic blue ring around the middle. The mascot is illuminated by a soft, warm inner glow against a deep black void, highlighting the neumorphic, physical texture of its surface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2L4WnklqIu9yVOLam7RfresdvynhAGjdpEGy8KwdhMsndpXWQ8rM5Z3ur31Qyk2shKHoEcawIcyyVhT1_6Zz0E6s8DJCv5vER_O8WabtN2BT0frEFu7Z0dtEYh3z44UFN8veFmMFbeo4HijS7ApiEKZ08o1rpsBLZF7qok12AfxFSfckM0XoA_k_v4KYiIoZrGJ7aJjJlSvx1Fuc-hK24BDKLsTH1nUazgrjfp6sxYUoaUTvNdbAzjw5yb0re9oypBEDg9uvuEeaW"/>
</div>
<div class="flex flex-col gap-2 w-full">
<div class="bg-[#121212] rounded-2xl rounded-tl-sm p-4 shadow-extruded border border-primary/20 gloss-top">
<p class="text-on-surface font-body-md text-sm leading-relaxed mb-3">
                        It appears to be an unauthorized vehicle occupying the adjacent reserved slot, causing proximity sensors to trigger. Here are the current metrics for that zone:
                    </p>
<!-- Embedded Bento Card -->
<div class="grid grid-cols-2 gap-sm bg-background p-3 rounded-xl shadow-inset border border-white/5">
<div class="flex flex-col items-center justify-center p-2 bg-surface-container-high rounded-lg shadow-extruded gloss-top">
<span class="material-symbols-outlined text-secondary mb-1" style="font-variation-settings: 'FILL' 1;">sensors</span>
<span class="text-xs text-on-surface-variant font-label-caps">Proximity</span>
<span class="text-sm text-on-surface font-bold">0.4m</span>
</div>
<div class="flex flex-col items-center justify-center p-2 bg-surface-container-high rounded-lg shadow-extruded gloss-top">
<span class="material-symbols-outlined text-primary mb-1" style="font-variation-settings: 'FILL' 1;">timer</span>
<span class="text-xs text-on-surface-variant font-label-caps">Duration</span>
<span class="text-sm text-on-surface font-bold">14m</span>
</div>
<div class="col-span-2 flex items-center justify-between p-3 bg-error-container/20 border border-error/30 rounded-lg shadow-extruded mt-1">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-error" style="font-variation-settings: 'FILL' 1;">warning</span>
<span class="text-xs text-on-error-container font-medium">Action Required</span>
</div>
<button class="bg-error text-on-error text-[10px] font-bold px-3 py-1.5 rounded-full shadow-extruded hover:opacity-90 active:scale-95 transition-all">
                                DISPATCH
                            </button>
</div>
</div>
</div>
<span class="text-[10px] text-on-surface-variant pl-1">10:46 AM</span>
</div>
</div>
<!-- Typing Indicator -->
<div class="flex gap-sm max-w-[85%] self-end flex-row-reverse animate-fade-in-up opacity-70" style="animation-delay: 300ms;">
<div class="bg-surface-container/50 rounded-2xl rounded-tr-sm px-4 py-3 shadow-extruded border border-white/5 gloss-top backdrop-blur-sm flex items-center gap-1">
<div class="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
<div class="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
<div class="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
</div>
</div>
<!-- Spacer for input area -->
<div class="h-4 w-full shrink-0"></div>
</main>
<!-- Input Area -->
<footer class="bg-surface/90 backdrop-blur-xl border-t border-white/5 p-4 shrink-0 shadow-[0_-8px_20px_rgba(0,0,0,0.6)] z-50">
<div class="flex items-center gap-sm">
<button class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shadow-extruded gloss-top hover:text-primary transition-colors active:shadow-inset">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">add</span>
</button>
<div class="flex-1 relative">
<input class="w-full bg-background text-on-surface font-body-md rounded-full py-3 px-4 shadow-inset border-none focus:ring-1 focus:ring-primary/50 outline-none placeholder:text-on-surface-variant/50" placeholder="Type message..." type="text"/>
<button class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-primary/70 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 0;">mic</span>
</button>
</div>
<button class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-extruded gloss-top glow-secondary hover:brightness-110 active:shadow-inset transition-all group">
<span class="material-symbols-outlined group-active:translate-x-1 group-active:-translate-y-1 transition-transform" style="font-variation-settings: 'FILL' 1;">send</span>
</button>
</div>
<div class="w-full flex justify-center mt-3 pb-safe">
<div class="w-1/3 h-1 bg-on-surface-variant/20 rounded-full"></div>
</div>
</footer>
<style>
        @keyframes fade-in-up {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.4s ease-out forwards;
            opacity: 0;
        }
        
        .pb-safe {
            padding-bottom: env(safe-area-inset-bottom, 16px);
        }
    </style>
<script>
        // Simple script to scroll to bottom on load
        document.addEventListener("DOMContentLoaded", () => {
            const chatContainer = document.querySelector('.chat-container');
            if(chatContainer) {
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }
        });
    </script>
</body></html>

<!-- A high-end 3D claymorphic minimalist mascot of an orange traffic cone (#F77F00) wearing a sleek, tiny modern customer support headset with a small microphone. The cone features a sleek, embossed metallic marine blue ring (#0077B6) around its center. Soft rounded edges, high tactile depth, studio lighting on a neutral light gray background. Premium 3D render. -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Live Chat</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-surface-variant": "#404850",
                        "on-primary-container": "#f3f7ff",
                        "secondary-fixed": "#ffdcc6",
                        "on-primary-fixed": "#001d32",
                        "inverse-surface": "#2d3135",
                        "surface-container": "#ebeef4",
                        "tertiary": "#864a00",
                        "inverse-primary": "#94ccff",
                        "error": "#ba1a1a",
                        "primary-container": "#0077b6",
                        "surface-tint": "#006399",
                        "surface-dim": "#d7dae0",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary": "#ffffff",
                        "on-secondary-fixed-variant": "#713700",
                        "on-secondary-container": "#602e00",
                        "on-background": "#181c20",
                        "on-primary-fixed-variant": "#004b74",
                        "surface-bright": "#f7f9ff",
                        "on-surface": "#181c20",
                        "on-error-container": "#93000a",
                        "on-tertiary-container": "#fff6f1",
                        "primary-fixed-dim": "#94ccff",
                        "surface-container-high": "#e6e8ee",
                        "outline-variant": "#bfc7d1",
                        "inverse-on-surface": "#eef1f6",
                        "primary": "#005d90",
                        "surface-container-highest": "#e0e2e8",
                        "primary-fixed": "#cde5ff",
                        "tertiary-fixed": "#ffdcc0",
                        "on-primary": "#ffffff",
                        "surface-container-low": "#f1f4f9",
                        "secondary": "#954a00",
                        "on-error": "#ffffff",
                        "secondary-container": "#ff850d",
                        "surface": "#f7f9ff",
                        "error-container": "#ffdad6",
                        "secondary-fixed-dim": "#ffb784",
                        "on-tertiary-fixed": "#2e1600",
                        "on-tertiary": "#ffffff",
                        "surface-variant": "#e0e2e8",
                        "outline": "#707881",
                        "on-secondary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "background": "#ffffff", // Forced pure white for chat base
                        "tertiary-container": "#a95f00"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "2xl": "1rem",
                        "3xl": "1.5rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "container-padding": "24px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "gutter": "16px",
                        "stack-lg": "32px"
                    },
                    "fontFamily": {
                        "headline-md": ["Lexend"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "title-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "display-lg": ["Lexend"],
                        "display-lg-mobile": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
                    },
                    "boxShadow": {
                        'neumorphic': '-8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6',
                        'neumorphic-inset': 'inset -4px -4px 8px rgba(255, 255, 255, 0.7), inset 4px 4px 8px rgba(209, 217, 230, 0.7)',
                        'clay-btn': 'inset -2px -4px 8px rgba(0,0,0,0.15), inset 2px 4px 8px rgba(255,255,255,0.3), 0 4px 6px rgba(0,0,0,0.1)',
                        'clay-btn-active': 'inset -1px -2px 4px rgba(0,0,0,0.2), inset 1px 2px 4px rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.1)'
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #ffffff; /* Pure white background */
            -webkit-font-smoothing: antialiased;
        }
        
        /* Neumorphic specific styles to ensure pure white blending */
        .card-neumorphic {
            background: #ffffff;
            box-shadow: -8px -8px 20px rgba(255,255,255,0.8), 8px 8px 20px rgba(209,217,230,0.5);
            border-radius: 1.5rem;
        }

        .input-recessed {
            background: #f7f9ff;
            box-shadow: inset -4px -4px 8px rgba(255,255,255,0.9), inset 4px 4px 8px rgba(209,217,230,0.6);
            border: none;
        }
        
        .input-recessed:focus {
            outline: none;
            box-shadow: inset -4px -4px 8px rgba(255,255,255,0.9), inset 4px 4px 8px rgba(0, 119, 182, 0.2);
        }

        .btn-clay {
            background: #0077b6; /* Primary container / Glossy marine blue */
            box-shadow: inset -2px -4px 8px rgba(0,0,0,0.15), inset 2px 4px 8px rgba(255,255,255,0.3), 0 4px 6px rgba(0,0,0,0.1);
            transition: all 0.15s ease;
            transform: translateY(0);
        }

        .btn-clay:active {
            box-shadow: inset -1px -2px 4px rgba(0,0,0,0.2), inset 1px 2px 4px rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.1);
            transform: translateY(2px);
        }

        .chat-bubble-agent {
            background: #0077b6;
            box-shadow: inset -2px -2px 6px rgba(0,0,0,0.1), inset 2px 2px 6px rgba(255,255,255,0.2);
            border-bottom-left-radius: 0.25rem;
        }

        .chat-bubble-user {
            background: #F5F7FA;
            box-shadow: inset -2px -2px 6px rgba(255,255,255,0.8), inset 2px 2px 6px rgba(0,0,0,0.02), 2px 2px 8px rgba(209,217,230,0.3);
            border-bottom-right-radius: 0.25rem;
        }

        /* Hide scrollbar for chat area */
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="font-body-lg text-on-surface flex flex-col h-screen overflow-hidden max-w-md mx-auto relative shadow-2xl">
<!-- TopAppBar (Based on JSON, adapted for Chat Header) -->
<header class="w-full top-0 left-0 sticky bg-white z-40 flex items-center justify-between px-gutter h-16 shadow-[0_4px_20px_rgba(209,217,230,0.4)]">
<button class="text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest">
<span class="material-symbols-outlined">arrow_back</span>
</button>
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full overflow-hidden shadow-clay-btn bg-surface-container flex items-center justify-center border-2 border-primary-fixed">
<img alt="Guard Cone Mascot Avatar" class="w-full h-full object-cover" data-alt="A highly detailed 3D render of an orange traffic cone mascot wearing a professional call center headset. The cone has a glossy finish and a distinct metallic blue ring around its middle. The lighting is soft and studio-quality, emphasizing the tactile, claymorphic style and rounded edges. The background is isolated, focusing entirely on the friendly, high-tech character." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6DgDle8fBOh7LIw7npnbzQMdBtpg7OYuQ6PMpkhzYqd64IcyoTsDNLXgysudLl-lnMB1NMd1D6Baduzaa04D3V7kRQbTC9xjh4jvaTc5P16R1tIN1e165Yi1fB5p0tmA9QleCPbaTGyf1VmZnLN1iBNAom7R9fYMeGGEgI4NH8zCuxyZgHSeu86aNgkOoyN1VUFLLX4CmsMTxzbyLFAOjuLWRPpfa5x9uhNRyDxpMNwH56-bZFqYhkkhtztIgTQ0sMmK-i99oDSDf"/>
</div>
<div class="flex flex-col">
<h1 class="font-title-lg text-title-lg font-bold text-primary tracking-tight leading-tight">MARKIR Support</h1>
<div class="flex items-center gap-1">
<span class="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
<span class="font-label-md text-label-md text-outline">Online</span>
</div>
</div>
</div>
<button class="text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest">
<span class="material-symbols-outlined">more_vert</span>
</button>
</header>
<!-- Chat Canvas -->
<main class="flex-1 overflow-y-auto hide-scrollbar p-container-padding flex flex-col gap-stack-md bg-white pb-32">
<!-- Date Divider -->
<div class="flex justify-center my-2">
<span class="bg-surface-container text-on-surface-variant font-label-md text-[10px] px-3 py-1 rounded-full shadow-sm">Today, 09:41 AM</span>
</div>
<!-- Agent Message -->
<div class="flex items-end gap-2 max-w-[85%] self-start">
<div class="w-8 h-8 rounded-full overflow-hidden shrink-0 shadow-sm border border-outline-variant/30">
<img alt="Agent" class="w-full h-full object-cover" data-alt="A highly detailed 3D render of an orange traffic cone mascot wearing a professional call center headset. The cone has a glossy finish and a distinct metallic blue ring around its middle. The lighting is soft and studio-quality, emphasizing the tactile, claymorphic style and rounded edges. The background is isolated, focusing entirely on the friendly, high-tech character." src="https://lh3.googleusercontent.com/aida-public/AB6AXuByUyblhkyLXnOn9pnRSBmZt0AEzWsRgKsatyjOueg8H9r97AxEa0-8hjwlYBYtxtFZ5cu9vpXqUooZNJ9kE137Ea-hd03rEGYFeTNTjo6hz_tKNhYk7gghfSUUkXEq4RdW6-lyGyJt6RkOc7ptV0VWYlHfEd-K4iPEzhWn-Y9PNgorEANCrqlrUWBHuVnGX6PJolX9-8qh1tv2txJxJYaFVjKiRwmlbF8hC8dTQ0NL2WTa03cjnRYpdI3Qv-zLfRGnMn-hznHujVVQ"/>
</div>
<div class="chat-bubble-agent text-white p-3 rounded-2xl rounded-bl-sm font-body-md shadow-md">
<p>Halo! Saya Cone, asisten MARKIR Anda. Ada yang bisa saya bantu terkait parkir hari ini?</p>
</div>
</div>
<!-- User Message -->
<div class="flex items-end gap-2 max-w-[85%] self-end flex-row-reverse mt-2">
<div class="chat-bubble-user text-on-surface p-3 rounded-2xl rounded-br-sm font-body-md">
<p>Hai, saya mau tanya soal tagihan parkir yang statusnya TERTUNGGAK di area Sudirman.</p>
</div>
</div>
<!-- User Message Follow up -->
<div class="flex items-end gap-2 max-w-[85%] self-end flex-row-reverse mt-1">
<div class="chat-bubble-user text-on-surface p-3 rounded-2xl rounded-br-sm font-body-md">
<p>Padahal saya merasa sudah bayar kemarin sore pakai QRIS.</p>
<span class="text-[10px] text-outline block text-right mt-1">09:43 AM ✓✓</span>
</div>
</div>
<!-- Agent Typing Indicator -->
<div class="flex items-end gap-2 max-w-[85%] self-start mt-4">
<div class="w-8 h-8 rounded-full overflow-hidden shrink-0 shadow-sm border border-outline-variant/30 opacity-70">
<img alt="Agent" class="w-full h-full object-cover" data-alt="A highly detailed 3D render of an orange traffic cone mascot wearing a professional call center headset. The cone has a glossy finish and a distinct metallic blue ring around its middle. The lighting is soft and studio-quality, emphasizing the tactile, claymorphic style and rounded edges. The background is isolated, focusing entirely on the friendly, high-tech character." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmu_P-uI2XsicylH7o8Je-gaTZzrb1NfXyPh085b3pEbT1NKZBBA-9EsS9nrZmdpJLrx0gZHus3HRtEVinFQ-bn0C1yd2l16aaIeYnToMK8nSrp3b9E4yOhdT8dbBQnXeKsrWO03z0FzEljwTtOlsUop45t2udmAf961lOgKa1YBsR90DokvSVnOb9Bo6iUWkRrnU_e2YINL9fogU-eMh8yiwZqSSkTiaqarTj1c94FiQqf_PGP2rwL2yGeLuFPUbFvqFF7BtvlVuA"/>
</div>
<div class="chat-bubble-agent text-white p-3 rounded-2xl rounded-bl-sm flex items-center gap-1 w-16 h-10 shadow-md">
<div class="w-2 h-2 bg-white rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
<div class="w-2 h-2 bg-white rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
<div class="w-2 h-2 bg-white rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
</div>
</div>
</main>
<!-- Input Area (Fixed Bottom) -->
<div class="fixed bottom-0 left-0 w-full max-w-md mx-auto bg-white/90 backdrop-blur-md p-container-padding pb-6 z-50 border-t border-surface-container-highest">
<div class="flex items-center gap-3 w-full">
<button class="p-2 text-outline hover:text-primary transition-colors shrink-0">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add_circle</span>
</button>
<div class="flex-1 relative">
<input class="input-recessed w-full py-3 px-4 rounded-full font-body-md text-on-surface placeholder:text-outline-variant h-12" placeholder="Ketik pesan Anda..." type="text"/>
</div>
<button class="btn-clay w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white cursor-pointer">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">send</span>
</button>
</div>
</div>
</body></html>
<!-- Live Chat (Light) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Live Chat</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-fixed-dim": "#ffb877",
                        "on-surface-variant": "#404850",
                        "on-primary-container": "#f3f7ff",
                        "secondary-fixed": "#ffdcc6",
                        "on-primary-fixed": "#001d32",
                        "inverse-surface": "#2d3135",
                        "surface-container": "#ebeef4",
                        "tertiary": "#864a00",
                        "inverse-primary": "#94ccff",
                        "error": "#ba1a1a",
                        "primary-container": "#0077b6",
                        "surface-tint": "#006399",
                        "surface-dim": "#d7dae0",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary": "#ffffff",
                        "on-secondary-fixed-variant": "#713700",
                        "on-secondary-container": "#602e00",
                        "on-background": "#181c20",
                        "on-primary-fixed-variant": "#004b74",
                        "surface-bright": "#f7f9ff",
                        "on-surface": "#181c20",
                        "on-error-container": "#93000a",
                        "on-tertiary-container": "#fff6f1",
                        "primary-fixed-dim": "#94ccff",
                        "surface-container-high": "#e6e8ee",
                        "outline-variant": "#bfc7d1",
                        "inverse-on-surface": "#eef1f6",
                        "primary": "#005d90",
                        "surface-container-highest": "#e0e2e8",
                        "primary-fixed": "#cde5ff",
                        "tertiary-fixed": "#ffdcc0",
                        "on-primary": "#ffffff",
                        "surface-container-low": "#f1f4f9",
                        "secondary": "#954a00",
                        "on-error": "#ffffff",
                        "secondary-container": "#ff850d",
                        "surface": "#f7f9ff",
                        "error-container": "#ffdad6",
                        "secondary-fixed-dim": "#ffb784",
                        "on-tertiary-fixed": "#2e1600",
                        "on-tertiary": "#ffffff",
                        "surface-variant": "#e0e2e8",
                        "outline": "#707881",
                        "on-secondary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "background": "#ffffff", // Forced pure white for chat base
                        "tertiary-container": "#a95f00"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "2xl": "1rem",
                        "3xl": "1.5rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "container-padding": "24px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "gutter": "16px",
                        "stack-lg": "32px"
                    },
                    "fontFamily": {
                        "headline-md": ["Lexend"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "title-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "display-lg": ["Lexend"],
                        "display-lg-mobile": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
                    },
                    "boxShadow": {
                        'neumorphic': '-8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6',
                        'neumorphic-inset': 'inset -4px -4px 8px rgba(255, 255, 255, 0.7), inset 4px 4px 8px rgba(209, 217, 230, 0.7)',
                        'clay-btn': 'inset -2px -4px 8px rgba(0,0,0,0.15), inset 2px 4px 8px rgba(255,255,255,0.3), 0 4px 6px rgba(0,0,0,0.1)',
                        'clay-btn-active': 'inset -1px -2px 4px rgba(0,0,0,0.2), inset 1px 2px 4px rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.1)'
                    }
                }
            }
        }
    </script>
<style>
        body {
            background-color: #ffffff; /* Pure white background */
            -webkit-font-smoothing: antialiased;
        }
        
        /* Neumorphic specific styles to ensure pure white blending */
        .card-neumorphic {
            background: #ffffff;
            box-shadow: -8px -8px 20px rgba(255,255,255,0.8), 8px 8px 20px rgba(209,217,230,0.5);
            border-radius: 1.5rem;
        }

        .input-recessed {
            background: #f7f9ff;
            box-shadow: inset -4px -4px 8px rgba(255,255,255,0.9), inset 4px 4px 8px rgba(209,217,230,0.6);
            border: none;
        }
        
        .input-recessed:focus {
            outline: none;
            box-shadow: inset -4px -4px 8px rgba(255,255,255,0.9), inset 4px 4px 8px rgba(0, 119, 182, 0.2);
        }

        .btn-clay {
            background: #0077b6; /* Primary container / Glossy marine blue */
            box-shadow: inset -2px -4px 8px rgba(0,0,0,0.15), inset 2px 4px 8px rgba(255,255,255,0.3), 0 4px 6px rgba(0,0,0,0.1);
            transition: all 0.15s ease;
            transform: translateY(0);
        }

        .btn-clay:active {
            box-shadow: inset -1px -2px 4px rgba(0,0,0,0.2), inset 1px 2px 4px rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.1);
            transform: translateY(2px);
        }

        .chat-bubble-agent {
            background: #0077b6;
            box-shadow: inset -2px -2px 6px rgba(0,0,0,0.1), inset 2px 2px 6px rgba(255,255,255,0.2);
            border-bottom-left-radius: 0.25rem;
        }

        .chat-bubble-user {
            background: #F5F7FA;
            box-shadow: inset -2px -2px 6px rgba(255,255,255,0.8), inset 2px 2px 6px rgba(0,0,0,0.02), 2px 2px 8px rgba(209,217,230,0.3);
            border-bottom-right-radius: 0.25rem;
        }

        /* Hide scrollbar for chat area */
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="font-body-lg text-on-surface flex flex-col h-screen overflow-hidden max-w-md mx-auto relative shadow-2xl">
<!-- TopAppBar (Based on JSON, adapted for Chat Header) -->
<header class="w-full top-0 left-0 sticky bg-white z-40 flex items-center justify-between px-gutter h-16 shadow-[0_4px_20px_rgba(209,217,230,0.4)]">
<button class="text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest">
<span class="material-symbols-outlined">arrow_back</span>
</button>
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full overflow-hidden shadow-clay-btn bg-surface-container flex items-center justify-center border-2 border-primary-fixed">
<img alt="Guard Cone Mascot Avatar" class="w-full h-full object-cover" data-alt="A highly detailed 3D render of an orange traffic cone mascot wearing a professional call center headset. The cone has a glossy finish and a distinct metallic blue ring around its middle. The lighting is soft and studio-quality, emphasizing the tactile, claymorphic style and rounded edges. The background is isolated, focusing entirely on the friendly, high-tech character." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6DgDle8fBOh7LIw7npnbzQMdBtpg7OYuQ6PMpkhzYqd64IcyoTsDNLXgysudLl-lnMB1NMd1D6Baduzaa04D3V7kRQbTC9xjh4jvaTc5P16R1tIN1e165Yi1fB5p0tmA9QleCPbaTGyf1VmZnLN1iBNAom7R9fYMeGGEgI4NH8zCuxyZgHSeu86aNgkOoyN1VUFLLX4CmsMTxzbyLFAOjuLWRPpfa5x9uhNRyDxpMNwH56-bZFqYhkkhtztIgTQ0sMmK-i99oDSDf"/>
</div>
<div class="flex flex-col">
<h1 class="font-title-lg text-title-lg font-bold text-primary tracking-tight leading-tight">MARKIR Support</h1>
<div class="flex items-center gap-1">
<span class="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
<span class="font-label-md text-label-md text-outline">Online</span>
</div>
</div>
</div>
<button class="text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest">
<span class="material-symbols-outlined">more_vert</span>
</button>
</header>
<!-- Chat Canvas -->
<main class="flex-1 overflow-y-auto hide-scrollbar p-container-padding flex flex-col gap-stack-md bg-white pb-32">
<!-- Date Divider -->
<div class="flex justify-center my-2">
<span class="bg-surface-container text-on-surface-variant font-label-md text-[10px] px-3 py-1 rounded-full shadow-sm">Today, 09:41 AM</span>
</div>
<!-- Agent Message -->
<div class="flex items-end gap-2 max-w-[85%] self-start">
<div class="w-8 h-8 rounded-full overflow-hidden shrink-0 shadow-sm border border-outline-variant/30">
<img alt="Agent" class="w-full h-full object-cover" data-alt="A highly detailed 3D render of an orange traffic cone mascot wearing a professional call center headset. The cone has a glossy finish and a distinct metallic blue ring around its middle. The lighting is soft and studio-quality, emphasizing the tactile, claymorphic style and rounded edges. The background is isolated, focusing entirely on the friendly, high-tech character." src="https://lh3.googleusercontent.com/aida-public/AB6AXuByUyblhkyLXnOn9pnRSBmZt0AEzWsRgKsatyjOueg8H9r97AxEa0-8hjwlYBYtxtFZ5cu9vpXqUooZNJ9kE137Ea-hd03rEGYFeTNTjo6hz_tKNhYk7gghfSUUkXEq4RdW6-lyGyJt6RkOc7ptV0VWYlHfEd-K4iPEzhWn-Y9PNgorEANCrqlrUWBHuVnGX6PJolX9-8qh1tv2txJxJYaFVjKiRwmlbF8hC8dTQ0NL2WTa03cjnRYpdI3Qv-zLfRGnMn-hznHujVVQ"/>
</div>
<div class="chat-bubble-agent text-white p-3 rounded-2xl rounded-bl-sm font-body-md shadow-md">
<p>Halo! Saya Cone, asisten MARKIR Anda. Ada yang bisa saya bantu terkait parkir hari ini?</p>
</div>
</div>
<!-- User Message -->
<div class="flex items-end gap-2 max-w-[85%] self-end flex-row-reverse mt-2">
<div class="chat-bubble-user text-on-surface p-3 rounded-2xl rounded-br-sm font-body-md">
<p>Hai, saya mau tanya soal tagihan parkir yang statusnya TERTUNGGAK di area Sudirman.</p>
</div>
</div>
<!-- User Message Follow up -->
<div class="flex items-end gap-2 max-w-[85%] self-end flex-row-reverse mt-1">
<div class="chat-bubble-user text-on-surface p-3 rounded-2xl rounded-br-sm font-body-md">
<p>Padahal saya merasa sudah bayar kemarin sore pakai QRIS.</p>
<span class="text-[10px] text-outline block text-right mt-1">09:43 AM ✓✓</span>
</div>
</div>
<!-- Agent Typing Indicator -->
<div class="flex items-end gap-2 max-w-[85%] self-start mt-4">
<div class="w-8 h-8 rounded-full overflow-hidden shrink-0 shadow-sm border border-outline-variant/30 opacity-70">
<img alt="Agent" class="w-full h-full object-cover" data-alt="A highly detailed 3D render of an orange traffic cone mascot wearing a professional call center headset. The cone has a glossy finish and a distinct metallic blue ring around its middle. The lighting is soft and studio-quality, emphasizing the tactile, claymorphic style and rounded edges. The background is isolated, focusing entirely on the friendly, high-tech character." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmu_P-uI2XsicylH7o8Je-gaTZzrb1NfXyPh085b3pEbT1NKZBBA-9EsS9nrZmdpJLrx0gZHus3HRtEVinFQ-bn0C1yd2l16aaIeYnToMK8nSrp3b9E4yOhdT8dbBQnXeKsrWO03z0FzEljwTtOlsUop45t2udmAf961lOgKa1YBsR90DokvSVnOb9Bo6iUWkRrnU_e2YINL9fogU-eMh8yiwZqSSkTiaqarTj1c94FiQqf_PGP2rwL2yGeLuFPUbFvqFF7BtvlVuA"/>
</div>
<div class="chat-bubble-agent text-white p-3 rounded-2xl rounded-bl-sm flex items-center gap-1 w-16 h-10 shadow-md">
<div class="w-2 h-2 bg-white rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
<div class="w-2 h-2 bg-white rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
<div class="w-2 h-2 bg-white rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
</div>
</div>
</main>
<!-- Input Area (Fixed Bottom) -->
<div class="fixed bottom-0 left-0 w-full max-w-md mx-auto bg-white/90 backdrop-blur-md p-container-padding pb-6 z-50 border-t border-surface-container-highest">
<div class="flex items-center gap-3 w-full">
<button class="p-2 text-outline hover:text-primary transition-colors shrink-0">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add_circle</span>
</button>
<div class="flex-1 relative">
<input class="input-recessed w-full py-3 px-4 rounded-full font-body-md text-on-surface placeholder:text-outline-variant h-12" placeholder="Ketik pesan Anda..." type="text"/>
</div>
<button class="btn-clay w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white cursor-pointer">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">send</span>
</button>
</div>
</div>
</body></html>

<!-- FAQ Categories (Light) -->
<!DOCTYPE html>

<html lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Pusat Bantuan - MARKIR</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700;900&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "error": "#ba1a1a",
                        "error-container": "#ffdad6",
                        "surface-container-lowest": "#ffffff",
                        "secondary-fixed-dim": "#ffb784",
                        "surface": "#f7f9ff",
                        "on-error": "#ffffff",
                        "surface-tint": "#006399",
                        "primary-fixed": "#cde5ff",
                        "surface-container-low": "#f1f4f9",
                        "primary": "#005d90",
                        "on-secondary": "#ffffff",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-surface": "#181c20",
                        "on-secondary-fixed-variant": "#713700",
                        "surface-container-high": "#e6e8ee",
                        "on-error-container": "#93000a",
                        "secondary-container": "#ff850d",
                        "surface-container": "#ebeef4",
                        "on-secondary-fixed": "#301400",
                        "secondary": "#954a00",
                        "on-tertiary-container": "#fff6f1",
                        "on-tertiary": "#ffffff",
                        "surface-bright": "#f7f9ff",
                        "secondary-fixed": "#ffdcc6",
                        "outline-variant": "#bfc7d1",
                        "inverse-primary": "#94ccff",
                        "on-tertiary-fixed": "#2e1600",
                        "on-primary": "#ffffff",
                        "on-background": "#181c20",
                        "primary-fixed-dim": "#94ccff",
                        "outline": "#707881",
                        "surface-container-highest": "#e0e2e8",
                        "on-primary-fixed-variant": "#004b74",
                        "surface-variant": "#e0e2e8",
                        "on-secondary-container": "#602e00",
                        "on-primary-fixed": "#001d32",
                        "tertiary": "#864a00",
                        "on-surface-variant": "#404850",
                        "primary-container": "#0077b6",
                        "tertiary-fixed": "#ffdcc0",
                        "tertiary-container": "#a95f00",
                        "on-primary-container": "#f3f7ff",
                        "surface-dim": "#d7dae0",
                        "inverse-surface": "#2d3135",
                        "inverse-on-surface": "#eef1f6",
                        "background": "#f7f9ff"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-lg": "32px",
                        "gutter": "16px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "unit": "8px",
                        "container-padding": "24px"
                    },
                    "fontFamily": {
                        "title-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "body-lg": ["Inter"],
                        "display-lg-mobile": ["Lexend"],
                        "label-md": ["Inter"],
                        "body-md": ["Inter"],
                        "headline-md": ["Lexend"]
                    },
                    "fontSize": {
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        .neumorphic-card {
            background: #ffffff;
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        .clay-button {
            box-shadow: inset -2px -2px 5px rgba(0,0,0,0.1), inset 2px 2px 5px rgba(255,255,255,0.7), 0 4px 10px rgba(0,0,0,0.1);
        }
        .watermark-bg {
            background-image: url('data:image/svg+xml;utf8,<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 10 L80 90 L20 90 Z" fill="none" stroke="rgba(0,119,182,0.05)" stroke-width="2"/><ellipse cx="50" cy="70" rx="35" ry="10" fill="none" stroke="rgba(247,127,0,0.05)" stroke-width="2"/></svg>');
            background-repeat: repeat;
            background-size: 80px 80px;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface-container-lowest text-on-surface font-body-lg min-h-screen pb-20 md:pb-0">
<!-- TopAppBar -->
<header class="flex justify-between items-center px-6 h-16 w-full z-50 docked full-width top-0 border-b border-white/10 bg-surface-container-lowest/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.05),-2px_-2px_10px_rgba(255,255,255,0.8)] fixed">
<div class="flex items-center gap-4">
<button class="p-2 rounded-full clay-button active:translate-y-0.5 transition-transform text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_back</span>
</button>
<h1 class="font-title-lg text-title-lg text-primary dark:text-primary">Pusat Bantuan</h1>
</div>
<div class="flex items-center">
<!-- Trailing Icon Placeholder if needed -->
</div>
</header>
<!-- Main Content Canvas -->
<main class="pt-24 px-container-padding max-w-3xl mx-auto flex flex-col gap-stack-lg">
<!-- Header Section -->
<section class="text-center mb-stack-sm">
<h2 class="font-display-lg-mobile text-display-lg-mobile text-primary mb-2">Halo, ada yang bisa dibantu?</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Pilih kategori masalah yang sedang Anda alami.</p>
</section>
<!-- Search Bar (Recessed Input) -->
<div class="relative w-full shadow-[inset_4px_4px_8px_rgba(0,0,0,0.1),inset_-4px_-4px_8px_rgba(255,255,255,0.7)] rounded-xl bg-surface-container-lowest p-1">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">search</span>
</div>
<input class="w-full bg-transparent border-none focus:ring-0 text-on-surface pl-12 py-3 rounded-xl font-body-md placeholder:text-outline-variant outline-none" placeholder="Cari bantuan..." type="text"/>
</div>
<!-- FAQ Categories Bento Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-stack-md mt-stack-sm">
<!-- Card 1 -->
<button class="neumorphic-card rounded-2xl p-6 flex items-start gap-4 text-left relative overflow-hidden group active:scale-[0.98] transition-transform duration-200">
<div class="absolute inset-0 watermark-bg opacity-50 pointer-events-none transition-opacity group-hover:opacity-100"></div>
<div class="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center shrink-0 shadow-inner z-10">
<span class="material-symbols-outlined text-primary-container" style="font-variation-settings: 'FILL' 1;">nfc</span>
</div>
<div class="z-10">
<h3 class="font-title-lg text-title-lg text-primary mb-1">Kendala Hardware NFC</h3>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Masalah tap kartu, device tidak merespon, atau error pada alat pembaca.</p>
</div>
</button>
<!-- Card 2 -->
<button class="neumorphic-card rounded-2xl p-6 flex items-start gap-4 text-left relative overflow-hidden group active:scale-[0.98] transition-transform duration-200">
<div class="absolute inset-0 watermark-bg opacity-50 pointer-events-none transition-opacity group-hover:opacity-100"></div>
<div class="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center shrink-0 shadow-inner z-10">
<span class="material-symbols-outlined text-secondary-container" style="font-variation-settings: 'FILL' 1;">account_balance_wallet</span>
</div>
<div class="z-10">
<h3 class="font-title-lg text-title-lg text-primary mb-1">Masalah Pembayaran</h3>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Saldo terpotong namun status belum lunas, top-up gagal, atau kendala e-wallet.</p>
</div>
</button>
<!-- Card 3 -->
<button class="neumorphic-card rounded-2xl p-6 flex items-start gap-4 text-left relative overflow-hidden group active:scale-[0.98] transition-transform duration-200">
<div class="absolute inset-0 watermark-bg opacity-50 pointer-events-none transition-opacity group-hover:opacity-100"></div>
<div class="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center shrink-0 shadow-inner z-10">
<span class="material-symbols-outlined text-primary-container" style="font-variation-settings: 'FILL' 1;">security</span>
</div>
<div class="z-10">
<h3 class="font-title-lg text-title-lg text-primary mb-1">Akun &amp; Keamanan</h3>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Lupa password, pergantian nomor HP, atau indikasi aktivitas mencurigakan.</p>
</div>
</button>
<!-- Card 4 -->
<button class="neumorphic-card rounded-2xl p-6 flex items-start gap-4 text-left relative overflow-hidden group active:scale-[0.98] transition-transform duration-200">
<div class="absolute inset-0 watermark-bg opacity-50 pointer-events-none transition-opacity group-hover:opacity-100"></div>
<div class="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center shrink-0 shadow-inner z-10">
<span class="material-symbols-outlined text-secondary-container" style="font-variation-settings: 'FILL' 1;">menu_book</span>
</div>
<div class="z-10">
<h3 class="font-title-lg text-title-lg text-primary mb-1">Panduan Retribusi</h3>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Informasi tarif, lokasi parkir, dan regulasi retribusi daerah terbaru.</p>
</div>
</button>
</div>
<!-- Contact Support Clay Button -->
<div class="mt-stack-lg mb-stack-lg flex justify-center">
<button class="clay-button bg-primary text-on-primary font-title-lg text-title-lg py-4 px-8 rounded-full flex items-center gap-2 hover:bg-surface-tint transition-colors">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">support_agent</span>
                Hubungi CS MARKIR
            </button>
</div>
</main>
<!-- BottomNavBar (Hidden on desktop, shown on mobile as part of ecosystem) -->
<!-- Assuming FAQ is accessed from Profile, so Profile is active -->
<nav class="md:hidden bg-surface-container dark:bg-surface-container docked full-width bottom-0 rounded-t-xl bg-surface-container/90 backdrop-blur-xl border-t border-white/5 shadow-[0_-8px_20px_rgba(0,0,0,0.1)] fixed bottom-0 left-0 w-full h-20 z-50 flex justify-around items-center px-4 pb-safe">
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:scale-90 transition-all duration-150" href="#">
<span class="material-symbols-outlined text-2xl mb-1">local_parking</span>
<span class="font-label-caps text-label-caps text-[10px]">Parking</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:scale-90 transition-all duration-150" href="#">
<span class="material-symbols-outlined text-2xl mb-1">directions_car</span>
<span class="font-label-caps text-label-caps text-[10px]">Vehicles</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:scale-90 transition-all duration-150" href="#">
<span class="material-symbols-outlined text-2xl mb-1">token</span>
<span class="font-label-caps text-label-caps text-[10px]">Mascot</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:scale-90 transition-all duration-150" href="#">
<span class="material-symbols-outlined text-2xl mb-1">history</span>
<span class="font-label-caps text-label-caps text-[10px]">History</span>
</a>
<a class="flex flex-col items-center justify-center text-secondary drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] hover:text-secondary/80 transition-colors active:scale-90 transition-all duration-150" href="#">
<span class="material-symbols-outlined text-2xl mb-1" style="font-variation-settings: 'FILL' 1;">person</span>
<span class="font-label-caps text-label-caps text-[10px] font-bold">Profile</span>
</a>
</nav>
</body></html>

<!-- Live Chat (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" name="viewport"/>
<title>MARKIR - Live Chat</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "tertiary-fixed": "#ffdcc0",
                      "on-primary": "#003352",
                      "surface-container-highest": "#31353a",
                      "primary-fixed": "#cde5ff",
                      "primary": "#94ccff",
                      "surface-container-high": "#272a2f",
                      "primary-fixed-dim": "#94ccff",
                      "inverse-on-surface": "#2d3135",
                      "outline-variant": "#404850",
                      "outline": "#8a919b",
                      "on-secondary-fixed": "#301400",
                      "surface-variant": "#31353a",
                      "secondary-fixed-dim": "#ffb784",
                      "on-tertiary-fixed": "#2e1600",
                      "on-tertiary": "#4b2700",
                      "tertiary-container": "#a95f00",
                      "background": "#101418",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "secondary-container": "#f47d00",
                      "secondary": "#ffb784",
                      "on-error": "#690005",
                      "surface-container-low": "#181c20",
                      "error-container": "#93000a",
                      "surface": "#101418",
                      "inverse-primary": "#006399",
                      "error": "#ffb4ab",
                      "tertiary": "#ffb877",
                      "surface-container": "#1c2024",
                      "on-secondary-fixed-variant": "#713700",
                      "on-secondary-container": "#572900",
                      "surface-tint": "#94ccff",
                      "surface-dim": "#101418",
                      "surface-container-lowest": "#0b0f12",
                      "on-secondary": "#502500",
                      "primary-container": "#0077b6",
                      "on-primary-container": "#f3f7ff",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-surface-variant": "#bfc7d1",
                      "secondary-fixed": "#ffdcc6",
                      "on-primary-fixed": "#001d32",
                      "inverse-surface": "#e0e2e8",
                      "on-tertiary-container": "#fff6f1",
                      "surface-bright": "#36393e",
                      "on-surface": "#e0e2e8",
                      "on-error-container": "#ffdad6",
                      "on-primary-fixed-variant": "#004b74",
                      "on-background": "#e0e2e8"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "gutter": "16px",
                      "sm": "12px",
                      "margin-mobile": "20px",
                      "xs": "4px",
                      "base": "8px",
                      "md": "24px",
                      "margin-desktop": "48px",
                      "lg": "40px",
                      "xl": "64px"
              },
              "fontFamily": {
                      "title-md": [
                              "Lexend"
                      ],
                      "headline-lg": [
                              "Lexend"
                      ],
                      "label-caps": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "headline-lg-mobile": [
                              "Lexend"
                      ],
                      "body-md": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Lexend"
                      ]
              },
              "fontSize": {
                      "title-md": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "500"
                              }
                      ],
                      "headline-lg": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-lg-mobile": [
                              "28px",
                              {
                                      "lineHeight": "36px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ]
              }
            },
          }
        }
    </script>
<style>
        body {
            background-color: #000000;
        }
        
        /* Neumorphic Extruded Shadow */
        .shadow-extruded {
            box-shadow: 4px 4px 10px rgba(0,0,0,0.4), -2px -2px 10px rgba(255,255,255,0.05);
        }
        
        /* Neumorphic Inset Shadow */
        .shadow-inset {
            box-shadow: inset 4px 4px 8px rgba(0,0,0,0.6), inset -2px -2px 6px rgba(255,255,255,0.02);
        }
        
        /* Secondary Glow */
        .glow-secondary {
            box-shadow: 0 0 15px rgba(255, 183, 132, 0.3);
        }
        
        /* Primary Glow */
        .glow-primary {
            box-shadow: 0 0 15px rgba(148, 204, 255, 0.2);
        }

        /* Top highlight for glossy feel */
        .gloss-top {
            border-top: 1px solid rgba(255,255,255,0.1);
        }
        
        /* Scrollbar hiding */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        /* Chat Specific Layout */
        .chat-container {
            height: calc(100vh - 64px - 80px); /* Subtract Header and Input area */
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="text-on-background font-body-lg antialiased overflow-hidden flex flex-col h-screen">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-surface text-primary dark:text-primary font-title-md text-title-md docked full-width top-0 border-b border-white/10 bg-surface/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] flex justify-between items-center px-margin-mobile h-16 w-full z-50 shrink-0">
<div class="flex items-center gap-sm">
<button class="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_back</span>
</button>
<div class="flex items-center gap-sm relative">
<div class="w-10 h-10 rounded-full overflow-hidden shadow-extruded glow-secondary border border-secondary/20 bg-background flex items-center justify-center">
<img alt="3D Orange Traffic Cone Mascot with blue metallic ring" class="w-full h-full object-cover" data-alt="A 3D render of an orange traffic cone mascot. The cone is vibrant orange with a glossy, slightly textured surface, resembling thick rubber or plastic. It features a prominent metallic blue ring circling its midsection. The cone is wearing a sleek, modern silver headset with a small microphone extending towards the front. The lighting is cinematic, casting a soft volumetric orange glow around the mascot against a pure black background, emphasizing its physical, tactile qualities in a high-tech, neo-skeuomorphic style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYElEhSFKf8Y3z3GuywbTUwM7M_z62Z7mQi0dzGj06mjJNchCxiGws8TWowMs_FMhMWkGIcSDYoDWzKE-DvBJTwD-XWOw8kjvmygTlbk-yvdfcTRSYws5KqlzO0ET6vbZOizfq167HgSk1KiVJzqYfAqTZ4JaF5CeigGsGlBC0V-A6eWMAR6byV1nKZNMmwkCrcoz4KpNd97fXuV5cXyvRKUHb-E2CsTR9DJz7vATcYdYms_joL1Hy_3fLeGcq1UbP9jEFdAZEUIgB"/>
</div>
<div class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-surface"></div>
</div>
<div class="flex flex-col justify-center">
<span class="font-display-lg text-title-md font-black tracking-tighter text-primary dark:text-primary leading-tight">MARKIR</span>
<span class="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Support Agent</span>
</div>
</div>
<button class="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">more_vert</span>
</button>
</header>
<!-- Chat Canvas -->
<main class="chat-container flex-1 overflow-y-auto no-scrollbar p-margin-mobile flex flex-col gap-md relative">
<!-- Date Divider -->
<div class="flex justify-center w-full my-sm">
<span class="bg-surface-container-high text-on-surface-variant text-label-caps font-label-caps px-4 py-1 rounded-full shadow-extruded gloss-top text-[10px]">Today, 10:42 AM</span>
</div>
<!-- Agent Message -->
<div class="flex gap-sm max-w-[85%] self-start animate-fade-in-up">
<div class="w-8 h-8 rounded-full overflow-hidden shadow-extruded shrink-0 glow-secondary border border-secondary/20">
<img alt="Guard Cone Mascot" class="w-full h-full object-cover" data-alt="Close up 3D render of a vibrant orange traffic cone mascot wearing a modern silver communication headset. It has a glossy metallic blue ring around the middle. The mascot is illuminated by a soft, warm inner glow against a deep black void, highlighting the neumorphic, physical texture of its surface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTc5TrW-8lbCzWLH2ZuhnGH2XqyQjvXPAWQ9Imvr3AoahfruyFejd51njtmewwMk2E94wdK0s6_UNfnYwp3JfCC1tSRM8a-y02kPd9X4N4t8K5FPqz-yg9fN5vtWIr1KIGQPBKl5u8Xx6OL7h2Hm2fl_Tm98ghZYwGycvXffIp4WbyYr1frtMLS3DQmxuDNUduxD6yZa-EnbXOI0MMIArz6X3sRFkxZcbolR7OMBgmisRLmCrUIYLlgEnOIawAfa-xE-fFq1-xG-BM"/>
</div>
<div class="flex flex-col gap-1">
<div class="bg-[#121212] rounded-2xl rounded-tl-sm p-4 shadow-extruded border border-primary/20 gloss-top relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
<p class="text-on-surface font-body-md text-sm relative z-10 leading-relaxed">
                        Hello! I'm your MARKIR Guardian. I noticed a slight anomaly in the parking zone assigned to vehicle <span class="text-primary font-bold">CX-092</span>. How can I assist you with this today?
                    </p>
</div>
<span class="text-[10px] text-on-surface-variant pl-1">10:42 AM</span>
</div>
</div>
<!-- User Message -->
<div class="flex gap-sm max-w-[85%] self-end flex-row-reverse animate-fade-in-up" style="animation-delay: 100ms;">
<div class="flex flex-col gap-1 items-end">
<div class="bg-primary-container/20 rounded-2xl rounded-tr-sm p-4 shadow-extruded border border-secondary/30 gloss-top relative overflow-hidden backdrop-blur-sm">
<div class="absolute inset-0 bg-gradient-to-bl from-secondary/5 to-transparent pointer-events-none"></div>
<p class="text-on-primary-container font-body-md text-sm relative z-10 leading-relaxed">
                        Hi, yes. I saw the alert. Is it blocked or just an expired meter?
                    </p>
</div>
<div class="flex items-center gap-1 pr-1">
<span class="text-[10px] text-on-surface-variant">10:45 AM</span>
<span class="material-symbols-outlined text-[14px] text-primary" style="font-variation-settings: 'FILL' 1;">done_all</span>
</div>
</div>
</div>
<!-- Agent Message with Action Card -->
<div class="flex gap-sm max-w-[90%] self-start animate-fade-in-up" style="animation-delay: 200ms;">
<div class="w-8 h-8 rounded-full overflow-hidden shadow-extruded shrink-0 glow-secondary border border-secondary/20">
<img alt="Guard Cone Mascot" class="w-full h-full object-cover" data-alt="Close up 3D render of a vibrant orange traffic cone mascot wearing a modern silver communication headset. It has a glossy metallic blue ring around the middle. The mascot is illuminated by a soft, warm inner glow against a deep black void, highlighting the neumorphic, physical texture of its surface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2L4WnklqIu9yVOLam7RfresdvynhAGjdpEGy8KwdhMsndpXWQ8rM5Z3ur31Qyk2shKHoEcawIcyyVhT1_6Zz0E6s8DJCv5vER_O8WabtN2BT0frEFu7Z0dtEYh3z44UFN8veFmMFbeo4HijS7ApiEKZ08o1rpsBLZF7qok12AfxFSfckM0XoA_k_v4KYiIoZrGJ7aJjJlSvx1Fuc-hK24BDKLsTH1nUazgrjfp6sxYUoaUTvNdbAzjw5yb0re9oypBEDg9uvuEeaW"/>
</div>
<div class="flex flex-col gap-2 w-full">
<div class="bg-[#121212] rounded-2xl rounded-tl-sm p-4 shadow-extruded border border-primary/20 gloss-top">
<p class="text-on-surface font-body-md text-sm leading-relaxed mb-3">
                        It appears to be an unauthorized vehicle occupying the adjacent reserved slot, causing proximity sensors to trigger. Here are the current metrics for that zone:
                    </p>
<!-- Embedded Bento Card -->
<div class="grid grid-cols-2 gap-sm bg-background p-3 rounded-xl shadow-inset border border-white/5">
<div class="flex flex-col items-center justify-center p-2 bg-surface-container-high rounded-lg shadow-extruded gloss-top">
<span class="material-symbols-outlined text-secondary mb-1" style="font-variation-settings: 'FILL' 1;">sensors</span>
<span class="text-xs text-on-surface-variant font-label-caps">Proximity</span>
<span class="text-sm text-on-surface font-bold">0.4m</span>
</div>
<div class="flex flex-col items-center justify-center p-2 bg-surface-container-high rounded-lg shadow-extruded gloss-top">
<span class="material-symbols-outlined text-primary mb-1" style="font-variation-settings: 'FILL' 1;">timer</span>
<span class="text-xs text-on-surface-variant font-label-caps">Duration</span>
<span class="text-sm text-on-surface font-bold">14m</span>
</div>
<div class="col-span-2 flex items-center justify-between p-3 bg-error-container/20 border border-error/30 rounded-lg shadow-extruded mt-1">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-error" style="font-variation-settings: 'FILL' 1;">warning</span>
<span class="text-xs text-on-error-container font-medium">Action Required</span>
</div>
<button class="bg-error text-on-error text-[10px] font-bold px-3 py-1.5 rounded-full shadow-extruded hover:opacity-90 active:scale-95 transition-all">
                                DISPATCH
                            </button>
</div>
</div>
</div>
<span class="text-[10px] text-on-surface-variant pl-1">10:46 AM</span>
</div>
</div>
<!-- Typing Indicator -->
<div class="flex gap-sm max-w-[85%] self-end flex-row-reverse animate-fade-in-up opacity-70" style="animation-delay: 300ms;">
<div class="bg-surface-container/50 rounded-2xl rounded-tr-sm px-4 py-3 shadow-extruded border border-white/5 gloss-top backdrop-blur-sm flex items-center gap-1">
<div class="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
<div class="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
<div class="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
</div>
</div>
<!-- Spacer for input area -->
<div class="h-4 w-full shrink-0"></div>
</main>
<!-- Input Area -->
<footer class="bg-surface/90 backdrop-blur-xl border-t border-white/5 p-4 shrink-0 shadow-[0_-8px_20px_rgba(0,0,0,0.6)] z-50">
<div class="flex items-center gap-sm">
<button class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shadow-extruded gloss-top hover:text-primary transition-colors active:shadow-inset">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">add</span>
</button>
<div class="flex-1 relative">
<input class="w-full bg-background text-on-surface font-body-md rounded-full py-3 px-4 shadow-inset border-none focus:ring-1 focus:ring-primary/50 outline-none placeholder:text-on-surface-variant/50" placeholder="Type message..." type="text"/>
<button class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-primary/70 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 0;">mic</span>
</button>
</div>
<button class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-extruded gloss-top glow-secondary hover:brightness-110 active:shadow-inset transition-all group">
<span class="material-symbols-outlined group-active:translate-x-1 group-active:-translate-y-1 transition-transform" style="font-variation-settings: 'FILL' 1;">send</span>
</button>
</div>
<div class="w-full flex justify-center mt-3 pb-safe">
<div class="w-1/3 h-1 bg-on-surface-variant/20 rounded-full"></div>
</div>
</footer>
<style>
        @keyframes fade-in-up {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.4s ease-out forwards;
            opacity: 0;
        }
        
        .pb-safe {
            padding-bottom: env(safe-area-inset-bottom, 16px);
        }
    </style>
<script>
        // Simple script to scroll to bottom on load
        document.addEventListener("DOMContentLoaded", () => {
            const chatContainer = document.querySelector('.chat-container');
            if(chatContainer) {
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }
        });
    </script>
</body></html>

<!-- FAQ Categories (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Pusat Bantuan</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "secondary": "#ffb784",
                      "on-tertiary-container": "#fff6f1",
                      "on-secondary-fixed": "#301400",
                      "surface-container": "#1c2024",
                      "secondary-container": "#f47d00",
                      "on-error-container": "#ffdad6",
                      "surface-container-high": "#272a2f",
                      "on-secondary-fixed-variant": "#713700",
                      "on-surface": "#e0e2e8",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-secondary": "#502500",
                      "primary": "#94ccff",
                      "surface-container-low": "#181c20",
                      "surface-tint": "#94ccff",
                      "primary-fixed": "#cde5ff",
                      "on-error": "#690005",
                      "surface": "#101418",
                      "surface-container-lowest": "#0b0f12",
                      "secondary-fixed-dim": "#ffb784",
                      "error-container": "#93000a",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "error": "#ffb4ab",
                      "background": "#101418",
                      "inverse-on-surface": "#2d3135",
                      "surface-dim": "#101418",
                      "inverse-surface": "#e0e2e8",
                      "tertiary-container": "#a95f00",
                      "on-primary-container": "#f3f7ff",
                      "tertiary-fixed": "#ffdcc0",
                      "primary-container": "#0077b6",
                      "on-surface-variant": "#bfc7d1",
                      "tertiary": "#ffb877",
                      "surface-variant": "#31353a",
                      "on-secondary-container": "#572900",
                      "on-primary-fixed": "#001d32",
                      "surface-container-highest": "#31353a",
                      "on-primary-fixed-variant": "#004b74",
                      "primary-fixed-dim": "#94ccff",
                      "outline": "#8a919b",
                      "on-tertiary-fixed": "#2e1600",
                      "on-primary": "#003352",
                      "on-background": "#e0e2e8",
                      "surface-bright": "#36393e",
                      "secondary-fixed": "#ffdcc6",
                      "outline-variant": "#404850",
                      "inverse-primary": "#006399",
                      "on-tertiary": "#4b2700"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "base": "8px",
                      "md": "24px",
                      "margin-mobile": "20px",
                      "lg": "40px",
                      "gutter": "16px",
                      "xl": "64px",
                      "sm": "12px",
                      "xs": "4px",
                      "margin-desktop": "48px"
              },
              "fontFamily": {
                      "headline-lg-mobile": [
                              "Lexend"
                      ],
                      "display-lg": [
                              "Lexend"
                      ],
                      "body-lg": [
                              "Lexend"
                      ],
                      "title-md": [
                              "Lexend"
                      ],
                      "headline-lg": [
                              "Lexend"
                      ],
                      "body-md": [
                              "Lexend"
                      ],
                      "label-caps": [
                              "Lexend"
                      ]
              },
              "fontSize": {
                      "headline-lg-mobile": [
                              "28px",
                              {
                                      "lineHeight": "36px",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-lg": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "title-md": [
                              "20px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "500"
                              }
                      ],
                      "headline-lg": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "700"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        body {
            background-color: #000000;
        }
        
        .neumorphic-recessed {
            box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.8), 
                        inset -2px -2px 6px rgba(255, 255, 255, 0.05);
        }

        .neon-accent-blue {
            box-shadow: 0 0 10px rgba(148, 204, 255, 0.3), inset 2px 0 0 rgba(148, 204, 255, 0.8);
        }
        
        .neon-accent-orange {
            box-shadow: 0 0 10px rgba(244, 125, 0, 0.3), inset 2px 0 0 rgba(244, 125, 0, 0.8);
        }

        .watermark-pattern {
            background-image: radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px);
            background-size: 20px 20px;
            opacity: 0.5;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="text-on-background font-body-md min-h-screen pb-[100px]">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-surface border-b border-white/10 bg-surface/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] docked full-width top-0 z-50 sticky top-0">
<div class="flex justify-between items-center px-margin-mobile h-16 w-full z-50">
<div class="flex items-center gap-sm">
<button class="text-primary dark:text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform p-2 rounded-full hover:bg-surface-variant flex items-center justify-center">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_back</span>
</button>
<div class="flex items-center gap-xs">
<img alt="Avatar" class="w-8 h-8 rounded-full border border-primary/20 object-cover shadow-[0_0_8px_rgba(148,204,255,0.3)]" data-alt="A 3D render of an orange traffic cone mascot with a blue metallic ring, styled in a modern, dark neumorphic aesthetic with soft dramatic lighting against a pure black background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY5uvbZrrRdhXHpn4h43WsxoQxjBZQxl4fc2Hj3cbl4EY08aBM48H2XUORyYgtZob8kjeZTMQLuanc7-qLOdY6Tphyez9J1zNpWka-6d0Et2J7NdrY5k4Z5aFUgixjwqtUUfl-qAyl0O7nuZ7jVSXYjnnNj7s2J27VZv68wQLqduqpLkhQO8IbN-FzR7UDKr-hTYdyY4vKbPYbu73iIlOmcFRVQkwZxMKdtg1cWwIKZswtrZcybLjEQxykqkJ6wc0DfLr2soyoRtQP"/>
</div>
</div>
<h1 class="font-display-lg text-display-lg font-black tracking-tighter text-primary dark:text-primary text-center absolute left-1/2 -translate-x-1/2">MARKIR</h1>
<button class="text-primary dark:text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform p-2 rounded-full hover:bg-surface-variant flex items-center justify-center">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</div>
</header>
<!-- Main Canvas Content -->
<main class="px-margin-mobile pt-md pb-xl md:px-margin-desktop md:max-w-[1440px] md:mx-auto">
<div class="mb-lg mt-sm">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs">Pusat Bantuan</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Pilih kategori masalah yang Anda alami.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<!-- Category Card 1 -->
<button class="group relative bg-surface-container rounded-xl p-md neumorphic-recessed neon-accent-blue overflow-hidden text-left hover:opacity-90 active:scale-95 transition-all duration-200 flex flex-col justify-between min-h-[140px]">
<div class="absolute inset-0 watermark-pattern pointer-events-none"></div>
<div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
<span class="material-symbols-outlined text-[100px] text-primary" style="font-variation-settings: 'FILL' 1;">nfc</span>
</div>
<div class="z-10 flex justify-between items-start w-full">
<span class="material-symbols-outlined text-primary text-[32px] drop-shadow-[0_0_8px_rgba(148,204,255,0.4)]" style="font-variation-settings: 'FILL' 0;">nfc</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</div>
<div class="z-10 mt-auto">
<h3 class="font-title-md text-title-md text-on-surface mb-xs font-semibold tracking-wide">Kendala Hardware NFC</h3>
<p class="font-body-md text-body-md text-on-surface-variant opacity-80">Masalah tap, mesin tidak merespon, error baca kartu.</p>
</div>
</button>
<!-- Category Card 2 -->
<button class="group relative bg-surface-container rounded-xl p-md neumorphic-recessed neon-accent-orange overflow-hidden text-left hover:opacity-90 active:scale-95 transition-all duration-200 flex flex-col justify-between min-h-[140px]">
<div class="absolute inset-0 watermark-pattern pointer-events-none"></div>
<div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
<span class="material-symbols-outlined text-[100px] text-secondary" style="font-variation-settings: 'FILL' 1;">payments</span>
</div>
<div class="z-10 flex justify-between items-start w-full">
<span class="material-symbols-outlined text-secondary text-[32px] drop-shadow-[0_0_8px_rgba(244,125,0,0.4)]" style="font-variation-settings: 'FILL' 0;">payments</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</div>
<div class="z-10 mt-auto">
<h3 class="font-title-md text-title-md text-on-surface mb-xs font-semibold tracking-wide">Masalah Pembayaran</h3>
<p class="font-body-md text-body-md text-on-surface-variant opacity-80">Saldo terpotong ganda, top-up gagal, riwayat tidak muncul.</p>
</div>
</button>
<!-- Category Card 3 -->
<button class="group relative bg-surface-container rounded-xl p-md neumorphic-recessed neon-accent-blue overflow-hidden text-left hover:opacity-90 active:scale-95 transition-all duration-200 flex flex-col justify-between min-h-[140px]">
<div class="absolute inset-0 watermark-pattern pointer-events-none"></div>
<div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
<span class="material-symbols-outlined text-[100px] text-primary" style="font-variation-settings: 'FILL' 1;">shield_person</span>
</div>
<div class="z-10 flex justify-between items-start w-full">
<span class="material-symbols-outlined text-primary text-[32px] drop-shadow-[0_0_8px_rgba(148,204,255,0.4)]" style="font-variation-settings: 'FILL' 0;">shield_person</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</div>
<div class="z-10 mt-auto">
<h3 class="font-title-md text-title-md text-on-surface mb-xs font-semibold tracking-wide">Akun &amp; Keamanan</h3>
<p class="font-body-md text-body-md text-on-surface-variant opacity-80">Lupa PIN, ganti nomor, verifikasi identitas, akun terkunci.</p>
</div>
</button>
<!-- Category Card 4 -->
<button class="group relative bg-surface-container rounded-xl p-md neumorphic-recessed neon-accent-orange overflow-hidden text-left hover:opacity-90 active:scale-95 transition-all duration-200 flex flex-col justify-between min-h-[140px]">
<div class="absolute inset-0 watermark-pattern pointer-events-none"></div>
<div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
<span class="material-symbols-outlined text-[100px] text-secondary" style="font-variation-settings: 'FILL' 1;">menu_book</span>
</div>
<div class="z-10 flex justify-between items-start w-full">
<span class="material-symbols-outlined text-secondary text-[32px] drop-shadow-[0_0_8px_rgba(244,125,0,0.4)]" style="font-variation-settings: 'FILL' 0;">menu_book</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</div>
<div class="z-10 mt-auto">
<h3 class="font-title-md text-title-md text-on-surface mb-xs font-semibold tracking-wide">Panduan Retribusi</h3>
<p class="font-body-md text-body-md text-on-surface-variant opacity-80">Tarif parkir, lokasi zona retribusi, cara bayar.</p>
</div>
</button>
</div>
<!-- Search alternative -->
<div class="mt-lg flex justify-center">
<button class="flex items-center gap-sm py-sm px-md rounded-full bg-surface-container border border-white/5 hover:bg-surface-variant transition-colors shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] active:scale-95">
<span class="material-symbols-outlined text-on-surface-variant" style="font-variation-settings: 'FILL' 0;">search</span>
<span class="font-body-md text-body-md text-on-surface-variant">Cari masalah lain...</span>
</button>
</div>
</main>
<!-- BottomNavBar -->
<!-- Not rendering bottom nav based on logic: "Task-Focused: Any sub-page featuring a "Close" or "Back" action that implies a temporary departure from the main navigation flow." The prompt explicitly asks for "Top bar with "Pusat Bantuan" title and back button." implying a sub-page. However, the prompt ALSO explicitly asks: "Bottom navigation included." I will follow the explicit prompt request over the general rule if they conflict directly in the user request, but actually the instructions say "You MUST exclude the navigation shell if the page intent is: Task-Focused: Any sub-page featuring a "Close" or "Back" action". But the user prompt says "Bottom navigation included." Conflict. I will include it as requested by the user. Active state: Since it's FAQ/Help, it aligns closest to Profile/Settings ecosystem, so I'll make Profile active. -->
<nav class="md:hidden bg-surface-container dark:bg-surface-container bg-surface-container/90 backdrop-blur-xl border-t border-white/5 shadow-[0_-8px_20px_rgba(0,0,0,0.6)] docked full-width bottom-0 rounded-t-xl fixed bottom-0 left-0 w-full h-20 z-50 flex justify-around items-center px-4 pb-safe">
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">local_parking</span>
<span class="font-label-caps text-label-caps">Parking</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">directions_car</span>
<span class="font-label-caps text-label-caps">Vehicles</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16">
<span class="material-symbols-outlined mb-1 text-[28px]" style="font-variation-settings: 'FILL' 0;">token</span>
<span class="font-label-caps text-label-caps">Mascot</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 0;">history</span>
<span class="font-label-caps text-label-caps">History</span>
</button>
<button class="flex flex-col items-center justify-center text-secondary drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 w-16">
<span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 1;">person</span>
<span class="font-label-caps text-label-caps">Profile</span>
</button>
</nav>
</body></html>

<!-- Official Announcements (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Pengumuman Resmi</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "inverse-primary": "#006399",
                        "surface-container-highest": "#31353a",
                        "primary-fixed": "#cde5ff",
                        "on-primary-container": "#f3f7ff",
                        "tertiary-fixed": "#ffdcc0",
                        "primary-container": "#0077b6",
                        "error": "#ffb4ab",
                        "secondary-container": "#f47d00",
                        "on-primary": "#003352",
                        "surface-dim": "#101418",
                        "on-tertiary-fixed": "#2e1600",
                        "inverse-on-surface": "#2d3135",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-error-container": "#ffdad6",
                        "background": "#101418",
                        "surface-container-high": "#272a2f",
                        "surface-container": "#1c2024",
                        "on-background": "#e0e2e8",
                        "surface-variant": "#31353a",
                        "outline-variant": "#404850",
                        "on-secondary-fixed": "#301400",
                        "error-container": "#93000a",
                        "secondary-fixed-dim": "#ffb784",
                        "tertiary": "#ffb877",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-surface": "#e0e2e8",
                        "on-secondary-fixed-variant": "#713700",
                        "on-primary-fixed-variant": "#004b74",
                        "on-surface-variant": "#bfc7d1",
                        "surface-bright": "#36393e",
                        "surface": "#101418",
                        "primary": "#94ccff",
                        "on-tertiary-container": "#fff6f1",
                        "on-primary-fixed": "#001d32",
                        "outline": "#8a919b",
                        "inverse-surface": "#e0e2e8",
                        "surface-tint": "#94ccff",
                        "surface-container-low": "#181c20",
                        "primary-fixed-dim": "#94ccff",
                        "on-secondary-container": "#572900",
                        "on-error": "#690005",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary": "#4b2700",
                        "on-secondary": "#502500",
                        "surface-container-lowest": "#0b0f12",
                        "tertiary-container": "#a95f00",
                        "secondary": "#ffb784"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "lg": "40px",
                        "gutter": "16px",
                        "xl": "64px",
                        "margin-desktop": "48px",
                        "sm": "12px",
                        "md": "24px",
                        "xs": "4px",
                        "margin-mobile": "20px",
                        "base": "8px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "title-md": ["Lexend"],
                        "body-md": ["Lexend"],
                        "label-caps": ["Lexend"],
                        "body-lg": ["Lexend"],
                        "headline-lg": ["Lexend"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "title-md": ["20px", { "lineHeight": "28px", "fontWeight": "500" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Custom Utilities for Dark Neumorphism */
        .neumorphic-dark {
            box-shadow: -4px -4px 10px rgba(255, 255, 255, 0.02), 4px 4px 15px rgba(0, 0, 0, 0.8);
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .neumorphic-inset {
            box-shadow: inset 4px 4px 10px rgba(0, 0, 0, 0.8), inset -4px -4px 10px rgba(255, 255, 255, 0.02);
        }
        .glow-text-primary {
            text-shadow: 0 0 12px rgba(148, 204, 255, 0.4);
        }
        .glow-divider {
            box-shadow: 0 0 8px rgba(244, 125, 0, 0.6);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-[#000000] text-on-background min-h-screen flex flex-col font-body-md overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<!-- TopAppBar -->
<header class="fixed bg-surface dark:bg-on-surface text-primary dark:text-primary-fixed-dim font-headline-md text-headline-md-mobile w-full top-0 z-50 shadow-[inset_0_-2px_4px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.05)] drop-shadow-[-4px_-4px_10px_#FFFFFF] drop-shadow-[4px_4px_10px_#D1D9E6] dark:drop-shadow-none flex items-center justify-between px-margin-mobile py-sm">
<button class="material-symbols-outlined text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-opacity active:translate-y-0.5 active:shadow-inner" data-icon="menu">menu</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary dark:text-primary-fixed-dim uppercase">MARKIR</h1>
<button class="material-symbols-outlined text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-opacity active:translate-y-0.5 active:shadow-inner" data-icon="notifications">notifications</button>
</header>
<!-- Main Content Area -->
<main class="flex-grow pt-24 pb-32 px-margin-mobile flex flex-col gap-md relative z-10">
<!-- Header Section -->
<div class="flex flex-col gap-xs mb-sm">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-background tracking-tight">Pengumuman Resmi Zona Parkir</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Update terkini dari Dinas Perhubungan Regional.</p>
</div>
<!-- Feed Container (Recessed) -->
<div class="neumorphic-inset bg-[#0b0f12] rounded-xl p-sm flex flex-col gap-md">
<!-- News Card 1 -->
<article class="neumorphic-dark bg-[#121212] rounded-lg p-md flex flex-col gap-sm relative overflow-hidden group">
<!-- Glossy highlight effect on hover -->
<div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
<header class="flex justify-between items-start w-full">
<span class="font-label-caps text-label-caps text-on-surface-variant tracking-wider">HARI INI • 08:30 WIB</span>
<span aria-label="Official Emblem" class="material-symbols-outlined text-secondary opacity-70" style="font-variation-settings: 'FILL' 0;">traffic</span>
</header>
<h3 class="font-title-md text-title-md text-on-background glow-text-primary leading-snug">Penyesuaian Tarif Progresif Zona Sudirman</h3>
<div class="w-16 h-[2px] bg-secondary-container glow-divider rounded-full my-xs"></div>
<p class="font-body-md text-body-md text-on-surface opacity-90 leading-relaxed">
                    Efektif mulai tanggal 15 bulan ini, tarif parkir on-street di sepanjang koridor Sudirman akan menggunakan skema progresif baru untuk menekan kepadatan lalu lintas di jam sibuk.
                </p>
</article>
<!-- News Card 2 -->
<article class="neumorphic-dark bg-[#121212] rounded-lg p-md flex flex-col gap-sm relative overflow-hidden group">
<div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
<header class="flex justify-between items-start w-full">
<span class="font-label-caps text-label-caps text-on-surface-variant tracking-wider">KEMARIN • 14:15 WIB</span>
<span aria-label="Official Emblem" class="material-symbols-outlined text-secondary opacity-70" style="font-variation-settings: 'FILL' 0;">traffic</span>
</header>
<h3 class="font-title-md text-title-md text-on-background leading-snug">Penutupan Akses Parkir Blok M Square</h3>
<div class="w-16 h-[2px] bg-secondary-container glow-divider rounded-full my-xs"></div>
<p class="font-body-md text-body-md text-on-surface opacity-90 leading-relaxed">
                    Sehubungan dengan adanya pemeliharaan utilitas bawah tanah, akses masuk parkir sisi timur Blok M Square ditutup sementara selama 3 hari kedepan. Harap gunakan pintu selatan.
                </p>
</article>
<!-- News Card 3 -->
<article class="neumorphic-dark bg-[#121212] rounded-lg p-md flex flex-col gap-sm relative overflow-hidden group">
<div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
<header class="flex justify-between items-start w-full">
<span class="font-label-caps text-label-caps text-on-surface-variant tracking-wider">10 OKT • 09:00 WIB</span>
<span aria-label="Official Emblem" class="material-symbols-outlined text-secondary opacity-70" style="font-variation-settings: 'FILL' 0;">traffic</span>
</header>
<h3 class="font-title-md text-title-md text-on-background leading-snug">Wajib Update Aplikasi MARKIR v2.4</h3>
<div class="w-16 h-[2px] bg-secondary-container glow-divider rounded-full my-xs"></div>
<p class="font-body-md text-body-md text-on-surface opacity-90 leading-relaxed">
                    Untuk memastikan kelancaran transaksi digital dan akurasi lokasi zona parkir, seluruh pengguna diwajibkan melakukan pembaruan aplikasi ke versi terbaru melalui App Store atau Play Store.
                </p>
</article>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 w-full z-50 rounded-t-xl bg-surface dark:bg-on-surface border-t border-outline-variant dark:border-outline shadow-[0_-8px_20px_rgba(209,217,230,0.5)] dark:shadow-none flex justify-around items-center px-4 pt-2 pb-6 md:hidden">
<!-- Active Tab: Home (matches Feed context) -->
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.5)] active:scale-95 transition-transform duration-150 ease-out font-label-md text-label-md" href="#">
<span class="material-symbols-outlined" data-icon="home" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="mt-xs">Home</span>
</a>
<!-- Inactive Tabs -->
<a class="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant opacity-70 hover:text-primary dark:hover:text-primary-fixed active:scale-95 transition-transform duration-150 ease-out font-label-md text-label-md" href="#">
<span class="material-symbols-outlined" data-icon="local_parking">local_parking</span>
<span class="mt-xs">Parking</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant opacity-70 hover:text-primary dark:hover:text-primary-fixed active:scale-95 transition-transform duration-150 ease-out font-label-md text-label-md" href="#">
<span class="material-symbols-outlined" data-icon="history">history</span>
<span class="mt-xs">History</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant opacity-70 hover:text-primary dark:hover:text-primary-fixed active:scale-95 transition-transform duration-150 ease-out font-label-md text-label-md" href="#">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="mt-xs">Profile</span>
</a>
</nav>
</body></html>

<!-- Official Announcements (Light) -->
<!DOCTYPE html>

<html class="light" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Pengumuman Resmi Zona Parkir - MARKIR</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Lexend:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary": "#864a00",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "secondary-fixed-dim": "#ffb784",
                        "on-primary-fixed-variant": "#004b74",
                        "on-surface": "#181c20",
                        "on-secondary-fixed-variant": "#713700",
                        "surface": "#f7f9ff",
                        "primary": "#005d90",
                        "surface-bright": "#f7f9ff",
                        "on-surface-variant": "#404850",
                        "on-tertiary-container": "#fff6f1",
                        "on-primary-fixed": "#001d32",
                        "surface-tint": "#006399",
                        "surface-container-low": "#f1f4f9",
                        "primary-fixed-dim": "#94ccff",
                        "on-secondary-container": "#602e00",
                        "on-error": "#ffffff",
                        "inverse-surface": "#2d3135",
                        "outline": "#707881",
                        "on-tertiary": "#ffffff",
                        "on-secondary": "#ffffff",
                        "secondary-fixed": "#ffdcc6",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#954a00",
                        "tertiary-container": "#a95f00",
                        "surface-container-highest": "#e0e2e8",
                        "inverse-primary": "#94ccff",
                        "on-primary-container": "#f3f7ff",
                        "primary-fixed": "#cde5ff",
                        "secondary-container": "#ff850d",
                        "on-primary": "#ffffff",
                        "error": "#ba1a1a",
                        "primary-container": "#0077b6",
                        "tertiary-fixed": "#ffdcc0",
                        "on-tertiary-fixed": "#2e1600",
                        "inverse-on-surface": "#eef1f6",
                        "surface-dim": "#d7dae0",
                        "tertiary-fixed-dim": "#ffb877",
                        "surface-container-high": "#e6e8ee",
                        "on-error-container": "#93000a",
                        "background": "#f7f9ff",
                        "surface-container": "#ebeef4",
                        "on-background": "#181c20",
                        "error-container": "#ffdad6",
                        "surface-variant": "#e0e2e8",
                        "outline-variant": "#bfc7d1",
                        "on-secondary-fixed": "#301400"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "container-padding": "24px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "title-lg": ["Lexend"],
                        "label-md": ["Inter"],
                        "body-md": ["Inter"],
                        "headline-md": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "display-lg-mobile": ["Lexend"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .neo-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
            background-color: #f7f9ff;
            border-radius: 0.75rem;
        }
        .neo-card-inner {
            box-shadow: inset -4px -4px 10px #FFFFFF, inset 4px 4px 10px #D1D9E6;
            background-color: #f7f9ff;
            border-radius: 0.5rem;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface-lowest text-on-surface font-body-md min-h-screen flex flex-col pt-24 pb-32">
<!-- TopAppBar -->
<header class="fixed w-full top-0 z-50 bg-surface text-primary font-headline-md text-headline-md-mobile shadow-[inset_0_-2px_4px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.05)] drop-shadow-[-4px_-4px_10px_#FFFFFF] drop-shadow-[4px_4px_10px_#D1D9E6] flex items-center justify-between px-container-padding py-stack-md">
<button aria-label="Menu" class="text-on-surface-variant hover:opacity-80 transition-opacity active:translate-y-0.5 active:shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">menu</span>
</button>
<h1 class="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary">MARKIR</h1>
<button aria-label="Notifications" class="text-on-surface-variant hover:opacity-80 transition-opacity active:translate-y-0.5 active:shadow-inner">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">notifications</span>
</button>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow px-container-padding max-w-lg mx-auto w-full flex flex-col gap-stack-lg">
<div class="mb-stack-md text-center">
<h2 class="font-title-lg text-title-lg text-on-surface mb-2">Pengumuman Resmi Zona Parkir</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Update terbaru dari Dinas Perhubungan Regional.</p>
</div>
<!-- Announcement List -->
<div class="flex flex-col gap-stack-md">
<!-- Announcement Card 1 -->
<article class="neo-card p-container-padding relative overflow-hidden transition-transform active:scale-95 duration-150">
<div class="absolute top-4 right-4 text-secondary-container opacity-20">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">traffic</span>
</div>
<div class="flex items-center gap-2 mb-3">
<span class="bg-primary-container text-on-primary-container font-label-md text-label-md px-3 py-1 rounded-full shadow-inner">PENTING</span>
<span class="text-on-surface-variant font-label-md text-label-md">12 Okt 2023</span>
</div>
<h3 class="font-title-lg text-title-lg text-primary-container mb-2 relative z-10">Penyesuaian Tarif Kawasan Pusat Kota</h3>
<p class="font-body-md text-body-md text-on-surface-variant relative z-10">Mulai tanggal 15 Oktober, terdapat penyesuaian tarif progresif untuk zona A. Pastikan saldo e-wallet Anda mencukupi.</p>
<div class="mt-4 pt-4 border-t border-outline-variant/30 flex justify-end">
<button class="text-primary font-label-md text-label-md flex items-center gap-1 hover:opacity-80 transition-opacity">
                        Baca Selengkapnya <span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</article>
<!-- Announcement Card 2 -->
<article class="neo-card p-container-padding relative overflow-hidden transition-transform active:scale-95 duration-150">
<div class="absolute top-4 right-4 text-secondary-container opacity-20">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">traffic</span>
</div>
<div class="flex items-center gap-2 mb-3">
<span class="bg-surface-variant text-on-surface-variant font-label-md text-label-md px-3 py-1 rounded-full shadow-inner">INFO</span>
<span class="text-on-surface-variant font-label-md text-label-md">10 Okt 2023</span>
</div>
<h3 class="font-title-lg text-title-lg text-primary-container mb-2 relative z-10">Pemeliharaan Sistem MARKIR</h3>
<p class="font-body-md text-body-md text-on-surface-variant relative z-10">Sistem pembayaran akan mengalami downtime singkat pada pukul 02:00 - 04:00 WIB dini hari untuk pembaruan keamanan rutin.</p>
</article>
<!-- Announcement Card 3 -->
<article class="neo-card p-container-padding relative overflow-hidden transition-transform active:scale-95 duration-150">
<div class="absolute top-4 right-4 text-secondary-container opacity-20">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">traffic</span>
</div>
<div class="flex items-center gap-2 mb-3">
<span class="bg-surface-variant text-on-surface-variant font-label-md text-label-md px-3 py-1 rounded-full shadow-inner">INFO</span>
<span class="text-on-surface-variant font-label-md text-label-md">05 Okt 2023</span>
</div>
<h3 class="font-title-lg text-title-lg text-primary-container mb-2 relative z-10">Zona Bebas Parkir Baru</h3>
<p class="font-body-md text-body-md text-on-surface-variant relative z-10">Jl. Merdeka kini resmi menjadi zona bebas parkir kendaraan roda empat pada akhir pekan. Pelanggar akan ditindak.</p>
</article>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 w-full z-50 rounded-t-xl bg-surface text-primary font-label-md text-label-md border-t border-outline-variant shadow-[0_-8px_20px_rgba(209,217,230,0.5)] flex justify-around items-center px-4 pt-2 pb-6 md:hidden">
<a aria-label="Home" class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.5)] hover:text-primary active:scale-95 transition-transform duration-150 ease-out" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
<span>Home</span>
</a>
<a aria-label="Parking" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:text-primary active:scale-95 transition-transform duration-150 ease-out" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">local_parking</span>
<span>Parking</span>
</a>
<a aria-label="History" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:text-primary active:scale-95 transition-transform duration-150 ease-out" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">history</span>
<span>History</span>
</a>
<a aria-label="Profile" class="flex flex-col items-center justify-center text-on-surface-variant opacity-70 hover:text-primary active:scale-95 transition-transform duration-150 ease-out" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">person</span>
<span>Profile</span>
</a>
</nav>
</body></html>

<!-- Developer Profile (Light) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR Developer Profile</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&amp;family=Inter:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        
        /* Neumorphic / Claymorphic utilities */
        .neu-card {
            box-shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #D1D9E6;
        }
        .clay-button {
            box-shadow: inset 0 -4px 0 rgba(0,0,0,0.1), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            transition: all 0.15s ease-out;
        }
        .clay-button:active {
            transform: translateY(2px);
            box-shadow: inset 0 -2px 0 rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.06);
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-tertiary-fixed": "#2e1600",
                        "on-surface-variant": "#404850",
                        "background": "#f7f9ff",
                        "secondary": "#954a00",
                        "primary": "#005d90",
                        "inverse-on-surface": "#eef1f6",
                        "on-error-container": "#93000a",
                        "on-background": "#181c20",
                        "tertiary-container": "#a95f00",
                        "on-secondary-fixed-variant": "#713700",
                        "primary-container": "#0077b6",
                        "primary-fixed": "#cde5ff",
                        "surface-container-low": "#f1f4f9",
                        "surface-container": "#ebeef4",
                        "surface-variant": "#e0e2e8",
                        "on-secondary-container": "#602e00",
                        "on-primary-fixed": "#001d32",
                        "inverse-primary": "#94ccff",
                        "tertiary": "#864a00",
                        "on-secondary": "#ffffff",
                        "on-secondary-fixed": "#301400",
                        "on-primary-container": "#f3f7ff",
                        "tertiary-fixed": "#ffdcc0",
                        "surface-container-high": "#e6e8ee",
                        "surface-container-lowest": "#ffffff",
                        "error": "#ba1a1a",
                        "surface-dim": "#d7dae0",
                        "secondary-fixed-dim": "#ffb784",
                        "outline": "#707881",
                        "inverse-surface": "#2d3135",
                        "on-primary": "#ffffff",
                        "error-container": "#ffdad6",
                        "secondary-container": "#ff850d",
                        "on-error": "#ffffff",
                        "surface-tint": "#006399",
                        "tertiary-fixed-dim": "#ffb877",
                        "on-tertiary-container": "#fff6f1",
                        "surface-bright": "#f7f9ff",
                        "primary-fixed-dim": "#94ccff",
                        "surface-container-highest": "#e0e2e8",
                        "secondary-fixed": "#ffdcc6",
                        "on-tertiary": "#ffffff",
                        "outline-variant": "#bfc7d1",
                        "on-primary-fixed-variant": "#004b74",
                        "surface": "#f7f9ff",
                        "on-tertiary-fixed-variant": "#6c3a00",
                        "on-surface": "#181c20"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "stack-sm": "8px",
                        "container-padding": "24px",
                        "unit": "8px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "label-md": ["Inter"],
                        "display-lg-mobile": ["Lexend"],
                        "title-lg": ["Lexend"],
                        "display-lg": ["Lexend"],
                        "headline-md": ["Lexend"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                        "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-surface-container-lowest text-on-surface antialiased min-h-screen flex flex-col">
<!-- TopAppBar -->
<header class="w-full top-0 z-50 bg-surface dark:bg-on-surface text-primary dark:text-primary-fixed-dim font-headline-md text-headline-md-mobile shadow-[inset_0_-2px_4px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.05)] drop-shadow-[-4px_-4px_10px_#FFFFFF] drop-shadow-[4px_4px_10px_#D1D9E6] dark:drop-shadow-none">
<div class="flex items-center justify-between px-container-padding py-stack-md w-full max-w-[1200px] mx-auto">
<button aria-label="Menu" class="hover:opacity-80 transition-opacity active:translate-y-0.5 active:shadow-inner p-2 rounded-full text-primary">
<span class="material-symbols-outlined">menu</span>
</button>
<div class="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary dark:text-primary-fixed-dim">
                MARKIR
            </div>
<button aria-label="Notifications" class="hover:opacity-80 transition-opacity active:translate-y-0.5 active:shadow-inner p-2 rounded-full text-on-surface-variant">
<span class="material-symbols-outlined">notifications</span>
</button>
</div>
</header>
<!-- Main Content -->
<main class="flex-grow flex items-center justify-center p-container-padding pb-24 md:pb-container-padding max-w-[1200px] mx-auto w-full">
<div class="relative w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-stack-lg md:gap-[48px]">
<!-- Mascot -->
<div class="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 relative z-10 md:-mr-12 drop-shadow-2xl">
<img alt="3D claymorphic orange traffic cone mascot with marine blue ring" class="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<!-- Neo-skeuomorphic Badge Card -->
<div class="neu-card bg-surface rounded-[24px] p-stack-lg md:p-[40px] w-full max-w-md flex flex-col md:flex-row items-center md:items-start gap-stack-lg relative z-20 border border-white/50">
<!-- Profile Image Placeholder -->
<div class="w-24 h-24 rounded-full flex-shrink-0 neu-card overflow-hidden border-4 border-surface p-1">
<img alt="Profile Image" class="w-full h-full object-cover rounded-full shadow-inner" data-alt="A professional studio headshot of a young male developer wearing a clean white t-shirt and modern glasses. The lighting is bright and high-key, creating a clean, modern aesthetic with soft shadows. The background is a crisp, pure white. The subject has a friendly, confident expression, fitting a premium digital portfolio." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwFgj0NZ7JrbDW0GF0jK04ygNnAAvHkmiHam6gq7LurWEqApCjeu2im4cDFC_vcdG2lVZTU77K_-VZzxHCktCzoywXcefSS4dmNid4cxAnrtWRFpubQGGh7oFUdr03h1ykZ27x-zO2ImS-_Jxn1okbX1bs9xsEY4kCQnEBa0VydWz0pwFdlYkOEEqEg5JWC5U4nPFYTE8u9Bxsb8L3ay2dj2RniK_fxQ2ldzD9-MxWGF4kFvwzCG-jqpwuSRuqQWN83H4XFp5R7EbJ"/>
</div>
<!-- Info -->
<div class="flex flex-col items-center md:items-start text-center md:text-left space-y-stack-sm">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary-container tracking-tight">
                        M. Valdo
                    </h1>
<div class="space-y-1">
<p class="font-title-lg text-title-lg text-on-surface">
                            Sistem Komputer UIGM
                        </p>
<p class="font-body-md text-body-md text-on-surface-variant max-w-[200px] md:max-w-none">
                            Universitas Indo Global Mandiri Palembang
                        </p>
</div>
<button class="mt-stack-md clay-button bg-primary text-on-primary font-label-md text-label-md px-6 py-3 rounded-full flex items-center gap-2">
<span class="material-symbols-outlined text-[18px]">contact_page</span>
                        Connect
                    </button>
</div>
</div>
</div>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 w-full z-50 rounded-t-xl bg-surface dark:bg-on-surface border-t border-outline-variant dark:border-outline shadow-[0_-8px_20px_rgba(209,217,230,0.5)] dark:shadow-none">
<div class="flex justify-around items-center w-full px-4 pt-2 pb-6">
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant opacity-70 hover:text-primary dark:hover:text-primary-fixed active:scale-95 transition-transform duration-150 ease-out gap-1">
<span class="material-symbols-outlined" data-weight="fill">home</span>
<span class="font-label-md text-label-md">Home</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant opacity-70 hover:text-primary dark:hover:text-primary-fixed active:scale-95 transition-transform duration-150 ease-out gap-1">
<span class="material-symbols-outlined" data-weight="fill">local_parking</span>
<span class="font-label-md text-label-md">Parking</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant opacity-70 hover:text-primary dark:hover:text-primary-fixed active:scale-95 transition-transform duration-150 ease-out gap-1">
<span class="material-symbols-outlined" data-weight="fill">history</span>
<span class="font-label-md text-label-md">History</span>
</button>
<button class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.5)] active:scale-95 transition-transform duration-150 ease-out gap-1">
<span class="material-symbols-outlined" data-weight="fill" style="font-variation-settings: 'FILL' 1;">person</span>
<span class="font-label-md text-label-md">Profile</span>
</button>
</div>
</nav>
</body></html>

<!-- Developer Profile (Dark) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MARKIR - Profile</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-error": "#690005",
                      "secondary-container": "#f47d00",
                      "surface-tint": "#94ccff",
                      "tertiary-fixed-dim": "#ffb877",
                      "on-tertiary-container": "#fff6f1",
                      "inverse-surface": "#e0e2e8",
                      "secondary-fixed-dim": "#ffb784",
                      "outline": "#8a919b",
                      "on-primary": "#003352",
                      "error-container": "#93000a",
                      "outline-variant": "#404850",
                      "on-primary-fixed-variant": "#004b74",
                      "on-tertiary": "#4b2700",
                      "surface": "#101418",
                      "on-tertiary-fixed-variant": "#6c3a00",
                      "on-surface": "#e0e2e8",
                      "surface-bright": "#36393e",
                      "primary-fixed-dim": "#94ccff",
                      "secondary-fixed": "#ffdcc6",
                      "surface-container-highest": "#31353a",
                      "on-error-container": "#ffdad6",
                      "on-background": "#e0e2e8",
                      "tertiary-container": "#a95f00",
                      "on-secondary-fixed-variant": "#713700",
                      "primary-fixed": "#cde5ff",
                      "primary-container": "#0077b6",
                      "surface-container-low": "#181c20",
                      "on-tertiary-fixed": "#2e1600",
                      "on-surface-variant": "#bfc7d1",
                      "background": "#101418",
                      "secondary": "#ffb784",
                      "primary": "#94ccff",
                      "inverse-on-surface": "#2d3135",
                      "on-secondary-fixed": "#301400",
                      "on-primary-container": "#f3f7ff",
                      "surface-container-lowest": "#0b0f12",
                      "tertiary-fixed": "#ffdcc0",
                      "surface-container-high": "#272a2f",
                      "surface-dim": "#101418",
                      "error": "#ffb4ab",
                      "surface-container": "#1c2024",
                      "on-secondary-container": "#572900",
                      "on-primary-fixed": "#001d32",
                      "inverse-primary": "#006399",
                      "surface-variant": "#31353a",
                      "tertiary": "#ffb877",
                      "on-secondary": "#502500"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-mobile": "20px",
                      "lg": "40px",
                      "sm": "12px",
                      "md": "24px",
                      "margin-desktop": "48px",
                      "xl": "64px",
                      "xs": "4px",
                      "gutter": "16px",
                      "base": "8px"
              },
              "fontFamily": {
                      "headline-lg": ["Lexend"],
                      "display-lg": ["Lexend"],
                      "label-caps": ["Lexend"],
                      "title-md": ["Lexend"],
                      "headline-lg-mobile": ["Lexend"],
                      "body-md": ["Lexend"],
                      "body-lg": ["Lexend"]
              },
              "fontSize": {
                      "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                      "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700"}],
                      "title-md": ["20px", {"lineHeight": "28px", "fontWeight": "500"}],
                      "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}],
                      "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                      "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
              }
            }
          }
        }
    </script>
<style>
        body {
            background-color: #000000; /* Strict solid black request */
            margin: 0;
            overflow-x: hidden;
            color: theme('colors.on-surface');
        }
        
        .neu-pressed {
            box-shadow: inset 4px 4px 10px rgba(0,0,0,0.8), inset -2px -2px 10px rgba(255,255,255,0.05);
            background: linear-gradient(145deg, #0a0c0f, #14191e);
        }
        
        .neu-raised {
            box-shadow: 6px 6px 14px rgba(0,0,0,0.6), -2px -2px 10px rgba(255,255,255,0.05);
            background: theme('colors.surface-container');
            border-top: 1px solid rgba(255,255,255,0.08);
        }

        .neon-text-blue {
            text-shadow: 0 0 10px rgba(148, 204, 255, 0.5), 0 0 20px rgba(148, 204, 255, 0.3);
        }
        
        .accent-glow {
            filter: drop-shadow(0 0 15px rgba(244, 125, 0, 0.6));
        }

        .bg-pattern {
            background-image: radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            background-size: 20px 20px;
        }
    </style>
</head>
<body class="flex flex-col min-h-screen relative pb-24 md:pb-0">
<!-- TopAppBar -->
<header class="docked full-width top-0 border-b border-white/10 bg-surface/80 backdrop-blur-md shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_10px_rgba(255,255,255,0.05)] flex justify-between items-center px-margin-mobile h-16 w-full z-50 fixed">
<div class="flex items-center gap-sm">
<div class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center overflow-hidden neu-raised">
<img alt="3D Orange Traffic Cone Mascot" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
<h1 class="font-display-lg text-display-lg font-black tracking-tighter text-primary dark:text-primary">MARKIR</h1>
</div>
<!-- Desktop Nav -->
<nav class="hidden md:flex gap-md items-center">
<a class="text-on-surface-variant hover:opacity-80 transition-opacity font-title-md text-title-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">local_parking</span>
                Parking
            </a>
<a class="text-on-surface-variant hover:opacity-80 transition-opacity font-title-md text-title-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">directions_car</span>
                Vehicles
            </a>
<a class="text-on-surface-variant hover:opacity-80 transition-opacity font-title-md text-title-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">token</span>
                Mascot
            </a>
<a class="text-on-surface-variant hover:opacity-80 transition-opacity font-title-md text-title-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">history</span>
                History
            </a>
<a class="text-secondary font-bold hover:opacity-80 transition-opacity font-title-md text-title-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">person</span>
                Profile
            </a>
</nav>
<button class="w-10 h-10 rounded-full flex items-center justify-center text-primary dark:text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform neu-raised">
<span class="material-symbols-outlined">notifications</span>
</button>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow pt-24 px-margin-mobile md:px-margin-desktop flex items-center justify-center relative w-full max-w-[1440px] mx-auto bg-pattern">
<!-- Central Profile Container -->
<section class="w-full max-w-4xl grid md:grid-cols-12 gap-lg items-center relative z-10">
<!-- Mascot Standee (Left on desktop, hidden on small mobile) -->
<div class="hidden md:flex col-span-4 justify-end items-end relative h-[400px]">
<div class="absolute bottom-0 w-[250px] h-[350px] accent-glow animate-pulse" style="animation-duration: 4s;">
<img alt="3D Orange Traffic Cone Mascot" class="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]" src="https://lh3.googleusercontent.com/aida/ADBb0ui66AzHV9FmGEHGo5y-AYTbnTXgni9p8Q3Ng7lZdb476HIwYen0mKWxiMfmdJRp-Dg4hZMQtk-V52ZgvMNoL3K326C8mbl3cYpwJ8gZpmoxumN0-GlFlVSbk0bxddtfucdB10kKywEC1lmmERZCsJniF_WxmArYNePbsz-ljVmzB5rfz0MWNr057Kilxe39GGNIeipXDu0qjuYBS7v2DqLEdFe_ArTXfdWWORdN1scj3E3eRIB_CwUwCQeK"/>
</div>
</div>
<!-- ID Card Slate (Center/Right) -->
<div class="col-span-12 md:col-span-8 p-md rounded-xl neu-pressed relative overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-lg border border-white/5">
<!-- Background decorative elements -->
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
<!-- Profile Image Placeholder -->
<div class="w-32 h-32 md:w-48 md:h-48 rounded-lg neu-raised flex-shrink-0 relative overflow-hidden group">
<img alt="Developer Profile Image" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 filter grayscale contrast-125" data-alt="A striking portrait of a male developer standing in a dimly lit, high-tech server room environment. The subject is wearing dark casual clothing, illuminated by sharp, cool neon blue side lighting that casts dramatic, modern shadows. The aesthetic is dark neumorphic, emphasizing stealth, focus, and technical precision. The image is rendered with premium studio quality, high contrast, and deep black backgrounds to integrate seamlessly with a professional dark mode interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_yit8i6JYeh_qOtoFcNbo0I7VG7luplinnIZUQAUqJ04TCuZ_xryVsJnr9pdc74uwkeLM_tfN8PFkOgPzYMAAdia9dN-fMCiC2uXN-ofa6ZNbOBh3blc1bXYVe5Ez3yNc8cYaXrqtzOqXlFMAgaw_ToFwLwFZHxORwPeQ0lfplFp4liYEEbwNPDk34HvcrMcSGZge1t9utateSgEcAjvq_5Q7tZvHCSPytFXBvL9OX-0fgguz-nP7gMaHE8NI_0xk7BLz3ISu9Ffp"/>
<div class="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-lg pointer-events-none"></div>
</div>
<!-- Developer Info -->
<div class="flex flex-col justify-center h-full w-full py-sm z-10 text-center md:text-left">
<div class="inline-flex items-center gap-xs mb-2 md:justify-start justify-center">
<span class="w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_8px_#f47d00]"></span>
<span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest opacity-80">Verified Developer</span>
</div>
<h2 class="font-display-lg text-display-lg text-primary font-bold neon-text-blue mb-1">M. Valdo</h2>
<h3 class="font-title-md text-title-md text-surface-tint opacity-90 mb-xs">Sistem Komputer UIGM</h3>
<p class="font-body-md text-body-md text-on-surface-variant max-w-sm mb-lg">Universitas Indo Global Mandiri Palembang</p>
<!-- Tech Stats Grid -->
<div class="grid grid-cols-3 gap-sm w-full mt-auto">
<div class="flex flex-col items-center justify-center p-sm neu-raised rounded-lg border border-white/5">
<span class="material-symbols-outlined text-secondary-fixed-dim mb-1" style="font-variation-settings: 'FILL' 1;">terminal</span>
<span class="font-title-md text-title-md text-on-surface font-semibold">9.8k</span>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-50">Commits</span>
</div>
<div class="flex flex-col items-center justify-center p-sm neu-raised rounded-lg border border-white/5">
<span class="material-symbols-outlined text-surface-tint mb-1" style="font-variation-settings: 'FILL' 1;">local_parking</span>
<span class="font-title-md text-title-md text-on-surface font-semibold">142</span>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-50">Sessions</span>
</div>
<div class="flex flex-col items-center justify-center p-sm neu-raised rounded-lg border border-white/5">
<span class="material-symbols-outlined text-tertiary mb-1" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-title-md text-title-md text-on-surface font-semibold">4.9</span>
<span class="font-label-caps text-label-caps text-on-surface-variant opacity-50">Rating</span>
</div>
</div>
</div>
<!-- Watermark -->
<div class="absolute -bottom-8 -right-8 opacity-5 pointer-events-none">
<span class="material-symbols-outlined text-[200px]" style="font-variation-settings: 'FILL' 1;">code</span>
</div>
</div>
</section>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full h-20 z-50 flex justify-around items-center px-4 pb-safe bg-surface-container/90 backdrop-blur-xl border-t border-white/5 shadow-[0_-8px_20px_rgba(0,0,0,0.6)] rounded-t-xl">
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 gap-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">local_parking</span>
<span class="font-label-caps text-label-caps">Parking</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 gap-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">directions_car</span>
<span class="font-label-caps text-label-caps">Vehicles</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 gap-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">token</span>
<span class="font-label-caps text-label-caps">Mascot</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 gap-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">history</span>
<span class="font-label-caps text-label-caps">History</span>
</a>
<a class="flex flex-col items-center justify-center text-secondary drop-shadow-[0_0_8px_rgba(244,125,0,0.5)] hover:text-secondary/80 transition-colors active:inner-shadow-lg scale-90 transition-all duration-150 gap-1" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">person</span>
<span class="font-label-caps text-label-caps">Profile</span>
</a>
</nav>
</body></html>