import { useState } from 'react';
import { Copy, Check, FileText } from 'lucide-react';

export default function ExportPanel() {
  const [copied, setCopied] = useState(false);

  // The standalone index.html content designed exactly to be copy-pasted anywhere!
  const rawHtmlCode = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Elizabeth Golf Apartment | Luxury Living in Nyarutarama, Kigali</title>
    
    <!-- Google Fonts for Playfair Display (Serif) and Inter (Sans-serif) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Tailwind Custom Configuration -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['"Playfair Display"', 'Georgia', 'serif'],
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        golf: {
                            green: '#0A3A20',
                            gold: '#D4AF37',
                            goldHover: '#C5A12D',
                            dark: '#1B1C17',
                            sand: '#FDFCF8',
                        }
                    }
                }
            }
        }
    </script>
    
    <!-- Extra Custom Animation Styles -->
    <style>
        .lightbox-open { overflow: hidden; }
    </style>
</head>
<body class="bg-gray-50 text-gray-900 font-sans antialiased overflow-x-hidden">

    <!-- 1. NAVIGATION BAR -->
    <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-gradient-to-b from-black/60 to-transparent py-5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <!-- Logo -->
                <a href="#home" class="flex items-center space-x-3 text-white">
                    <div class="bg-golf-gold text-golf-green p-2 rounded-full shadow-md">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </div>
                    <div class="flex flex-col">
                        <span class="font-serif text-lg sm:text-2xl font-semibold tracking-wide uppercase leading-none text-golf-gold">Elizabeth</span>
                        <span class="font-sans text-xs tracking-widest uppercase font-light text-white/80">Golf Apartment • Kigali</span>
                    </div>
                </a>

                <!-- Desktop links -->
                <div class="hidden md:flex items-center space-x-8">
                    <a href="#home" class="text-white hover:text-golf-gold text-xs tracking-wider uppercase font-medium transition-colors">Home</a>
                    <a href="#overview" class="text-white hover:text-golf-gold text-xs tracking-wider uppercase font-medium transition-colors">Overview</a>
                    <a href="#rooms" class="text-white hover:text-golf-gold text-xs tracking-wider uppercase font-medium transition-colors">Suites</a>
                    <a href="#gallery" class="text-white hover:text-golf-gold text-xs tracking-wider uppercase font-medium transition-colors">Gallery</a>
                    <a href="#booking" class="text-white hover:text-golf-gold text-xs tracking-wider uppercase font-medium transition-colors">Booking</a>
                    <a href="#booking" class="px-5 py-2.5 bg-golf-gold hover:bg-golf-goldHover text-golf-green font-sans font-semibold text-xs uppercase tracking-widest rounded-sm transition-all shadow-md transform hover:-translate-y-0.5">Book Stay</a>
                </div>

                <!-- Mobile Menu Button -->
                <div class="md:hidden">
                    <button id="menu-btn" class="text-white hover:text-golf-gold p-2 focus:outline-none">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu Slider -->
        <div id="mobile-menu" class="hidden md:hidden bg-golf-green shadow-xl border-t border-white/10">
            <div class="px-4 pt-2 pb-6 space-y-3">
                <a href="#home" class="block text-white hover:text-golf-gold px-3 py-2 text-sm uppercase tracking-wider font-medium">Home</a>
                <a href="#overview" class="block text-white hover:text-golf-gold px-3 py-2 text-sm uppercase tracking-wider font-medium">Overview</a>
                <a href="#rooms" class="block text-white hover:text-golf-gold px-3 py-2 text-sm uppercase tracking-wider font-medium">Suites</a>
                <a href="#gallery" class="block text-white hover:text-golf-gold px-3 py-2 text-sm uppercase tracking-wider font-medium">Gallery</a>
                <a href="#booking" class="block text-white hover:text-golf-gold px-3 py-2 text-sm uppercase tracking-wider font-medium">Booking</a>
                <a href="#booking" class="block w-full text-center px-4 py-3 bg-golf-gold hover:bg-golf-goldHover text-golf-green font-semibold uppercase text-xs tracking-widest rounded-sm shadow">Book Stay Now</a>
            </div>
        </div>
    </nav>

    <!-- 2. HERO SECTION -->
    <header id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0 z-0">
            <img src="assets/images/facade_dusk_hq.webp" alt="Elizabeth Golf Apartment Dusk View" class="w-full h-full object-cover scale-102 filter brightness-[0.45]">
            <div class="absolute inset-0 bg-gradient-to-t from-golf-green/80 via-black/30 to-black/70 z-10"></div>
        </div>

        <div class="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-32">
            <div class="inline-flex items-center space-x-2 bg-golf-gold/15 border border-golf-gold/30 px-4 py-1.5 rounded-full mb-6 max-w-max mx-auto backdrop-blur-sm animate-pulse">
                <span class="h-2 w-2 rounded-full bg-golf-gold"></span>
                <span class="text-golf-gold text-xs uppercase tracking-widest font-semibold">Premium Residence • Nyarutarama</span>
            </div>

            <h1 class="font-serif text-4xl sm:text-6xl lg:text-7.5xl text-white font-medium tracking-tight leading-[1.1] mb-6 drop-shadow-md">
                Luxury Living Overlooking <br>
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-golf-gold via-yellow-200 to-white font-semibold italic">Kigali Golf Course</span>
            </h1>

            <p class="font-sans text-white/80 text-base sm:text-lg lg:text-xl font-light tracking-wide max-w-3xl mx-auto mb-10 leading-relaxed">
                Escape in style. Exceptional high-end furnished suites designed for discerning travelers, international expats, and savvy real estate investors, positioned in Kigali’s premier diplomatic district.
            </p>

            <div class="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
                <a href="#booking" class="w-full sm:w-auto px-8 py-4 bg-golf-gold hover:bg-golf-goldHover text-golf-green font-semibold rounded-sm text-sm uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 shadow-xl">Book Your Stay</a>
                <a href="#gallery" class="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-sm text-sm uppercase tracking-widest transition-all duration-300 border border-white/20 hover:border-white/50 backdrop-blur-sm transform hover:-translate-y-0.5">View Gallery</a>
            </div>
        </div>

        <!-- Floating Quick-facts bar -->
        <div class="absolute bottom-10 left-4 right-4 z-20 max-w-5xl mx-auto md:bottom-12">
            <div class="bg-golf-dark/90 backdrop-blur-lg border border-white/10 rounded-lg p-5 sm:p-6 shadow-2xl grid grid-cols-1 sm:grid-cols-3 gap-6 sm:divide-x sm:divide-white/10">
                <div class="flex items-center space-x-4">
                    <div class="bg-golf-gold/10 p-3 rounded-full text-golf-gold">
                        <svg class="h-6 w-6 text-golf-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <div>
                        <p class="text-white/50 text-[10px] uppercase tracking-widest leading-none mb-1">Prime Location</p>
                        <h3 class="text-white font-serif text-lg font-medium leading-tight">Nyarutarama, Kigali</h3>
                        <p class="text-golf-gold text-xs font-light">Adjacent Golf Club</p>
                    </div>
                </div>
                <div class="flex items-center space-x-4 sm:pl-6">
                    <div class="bg-golf-gold/10 p-3 rounded-full text-golf-gold">
                        <svg class="h-6 w-6 text-golf-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <p class="text-white/50 text-[10px] uppercase tracking-widest leading-none mb-1">Luxury Standard</p>
                        <h3 class="text-white font-serif text-lg font-medium leading-tight">From $101 / Night</h3>
                        <p class="text-golf-gold text-xs font-light">Short & Long-term Rates</p>
                    </div>
                </div>
                <div class="flex items-center space-x-4 sm:pl-6 font-semibold">
                    <div class="bg-golf-gold/10 p-3 rounded-full text-golf-gold">
                        <svg class="h-6 w-6 text-golf-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div>
                        <p class="text-white/50 text-[10px] uppercase tracking-widest leading-none mb-1">Wellness Living</p>
                        <h3 class="text-white font-serif text-lg font-medium leading-tight">Infinite Pool & Gym</h3>
                        <p class="text-golf-gold text-xs font-light">24h Elite Front Desk</p>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- 3. OVERVIEW SECTION -->
    <section id="overview" class="py-24 bg-golf-sand text-golf-dark relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
                <div class="lg:col-span-5">
                    <p class="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">The Finest Address in Kigali</p>
                    <h2 class="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green leading-tight">An Elevated Sanctuary in Nyarutarama</h2>
                </div>
                <div class="lg:col-span-7">
                    <p class="font-sans text-gray-700 text-base sm:text-lg leading-relaxed mb-6 font-light">
                        Superbly situated in the ultra-prestigious sector of <strong>Nyarutarama, Kigali</strong>, Elizabeth Golf Apartment combines modern architectural intelligence with unmatched residential safety. Highly praised for its paved, walkable lanes, the property is situated just minutes from the high-activity <strong>MTN Shopping Center</strong>, cozy gourmet coffee shops, standard embassies, and globally recognized international academies.
                    </p>
                </div>
            </div>

            <!-- Highlights Grid -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="bg-white rounded-md border border-gray-200 shadow-xl p-8 flex flex-col justify-between">
                    <div>
                        <div class="w-12 h-12 rounded-sm bg-golf-green/5 flex items-center justify-center text-golf-green mb-6 border border-golf-green/10">
                            <svg class="h-6 w-6 text-golf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h3 class="font-serif text-xl font-semibold mb-3 text-golf-green tracking-wide">Premium Amenities</h3>
                        <p class="font-sans text-[#4A5E4F] text-sm leading-relaxed mb-6 font-light">
                            Pamper yourself in our world-class facilities. Enjoy our private heated swimming pool, fully-equipped gym with state-of-the-art cardiovascular and weight infrastructure, secure underground parking, and a premium 24h reception concierge ready to assist check-ins.
                        </p>
                    </div>
                    <div class="border-t border-gray-100 pt-5 mt-auto flex flex-wrap gap-2">
                        <span class="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5">Private Gym</span>
                        <span class="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5">Sparkling Pool</span>
                    </div>
                </div>

                <div class="bg-white rounded-md border border-gray-200 shadow-xl p-8 flex flex-col justify-between">
                    <div>
                        <div class="w-12 h-12 rounded-sm bg-golf-green/5 flex items-center justify-center text-golf-green mb-6 border border-golf-green/10">
                            <svg class="h-6 w-6 text-golf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                            </svg>
                        </div>
                        <h3 class="font-serif text-xl font-semibold mb-3 text-golf-green tracking-wide">Fully Furnished Units</h3>
                        <p class="font-sans text-[#4A5E4F] text-sm leading-relaxed mb-6 font-light">
                            Step into styled residences. Every unit features a premium fitted kitchenette (built-in microwave and oven), high-grade laundry washing machine, metallic appliances, luxury custom furniture, deep luxury bedding, and beautiful private balconies capturing scenic green golf club views.
                        </p>
                    </div>
                    <div class="border-t border-gray-100 pt-5 mt-auto flex flex-wrap gap-2">
                        <span class="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5">In-Suite Laundry</span>
                        <span class="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5">Fitted Balcony</span>
                    </div>
                </div>

                <div class="bg-white rounded-md border border-gray-200 shadow-xl p-8 flex flex-col justify-between">
                    <div>
                        <div class="w-12 h-12 rounded-sm bg-golf-green/5 flex items-center justify-center text-golf-green mb-6 border border-golf-green/10">
                            <svg class="h-6 w-6 text-golf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h3 class="font-serif text-xl font-semibold mb-3 text-golf-green tracking-wide">Prime Investment</h3>
                        <p class="font-sans text-[#4A5E4F] text-sm leading-relaxed mb-6 font-light">
                            Elizabeth Golf Apartment represents a cornerstone of high-yield Kigali real-estate wealth. Positioned in the prime diplomatic zone, it caters perfectly to long-term expatriates, international executives, embassy families, as well as highly active premium digital nomads.
                        </p>
                    </div>
                    <div class="border-t border-gray-100 pt-5 mt-auto flex flex-wrap gap-2">
                        <span class="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5">High Yields</span>
                        <span class="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5">Prestige Enclave</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. APARTMENT GALLERY/TYPES SECTION -->
    <section id="rooms" class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-20">
                <p class="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">Elite Accommodations</p>
                <h2 class="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green mb-4">Residences Designed For Opulence</h2>
                <div class="w-20 h-0.5 bg-golf-gold mx-auto mb-6"></div>
            </div>

            <div class="space-y-16">
                <!-- One-Bedroom Card -->
                <div class="bg-white rounded-md border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
                    <div class="relative h-72 lg:h-auto lg:min-h-[440px] lg:col-span-6 overflow-hidden">
                        <img src="assets/images/bedroom_hq.webp" alt="Sumptuous Bedroom" class="w-full h-full object-cover">
                        <div class="absolute top-6 left-6 bg-golf-green text-golf-gold text-xs font-bold uppercase tracking-widest px-4 py-2">From $101 / Night</div>
                    </div>
                    <div class="p-8 sm:p-12 lg:col-span-6 flex flex-col justify-between">
                        <div>
                            <span class="text-xs uppercase tracking-widest font-bold text-gray-400 mb-2 block">Modern Elegance for Solo Executives</span>
                            <h3 class="font-serif text-2xl sm:text-3xl font-medium text-golf-green mb-4">Executive One-Bedroom Suite</h3>
                            <p class="font-sans text-gray-600 font-light text-sm mb-6">A finely curated urban sanctuary. Designed with high-contrast luxury details, a fully furnished kitchenette, fitted laundry, and private balcony overlooking the hills of Nyarutarama.</p>
                            <div class="grid grid-cols-4 gap-2 bg-golf-sand text-golf-green p-4 rounded text-center mb-6">
                                <div><span class="text-xs font-bold block">1</span><span class="text-[10px] text-gray-400 uppercase">Bed</span></div>
                                <div><span class="text-xs font-bold block">1</span><span class="text-[10px] text-gray-400 uppercase">Bath</span></div>
                                <div><span class="text-xs font-bold block">2</span><span class="text-[10px] text-gray-400 uppercase">Guests</span></div>
                                <div><span class="text-xs font-bold block">68m²</span><span class="text-[10px] text-gray-400 uppercase">Size</span></div>
                            </div>
                        </div>
                        <div class="border-t border-gray-100 pt-6 flex items-center justify-between">
                            <div><span class="text-xs text-gray-400">Rate</span><span class="block text-xl font-bold text-golf-green">$101/night</span></div>
                            <button onclick="selectSuite('one-bedroom')" class="px-6 py-3 bg-golf-green hover:bg-golf-dark text-golf-gold text-xs uppercase tracking-wide font-semibold">Check Availability</button>
                        </div>
                    </div>
                </div>

                <!-- Two-Bedroom Card -->
                <div class="bg-white rounded-md border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
                    <div class="relative h-72 lg:h-auto lg:min-h-[440px] lg:col-span-6 overflow-hidden lg:order-2">
                        <img src="assets/images/golf_course_hq.webp" alt="Scenic Golf Vistas" class="w-full h-full object-cover">
                        <div class="absolute top-6 left-6 bg-golf-green text-golf-gold text-xs font-bold uppercase tracking-widest px-4 py-2">From $185 / Night</div>
                    </div>
                    <div class="p-8 sm:p-12 lg:col-span-6 flex flex-col justify-between lg:order-1">
                        <div>
                            <span class="text-xs uppercase tracking-widest font-bold text-gray-400 mb-2 block">Spacious Family Living</span>
                            <h3 class="font-serif text-2xl sm:text-3xl font-medium text-golf-green mb-4">Two-Bedroom Executive Duplex</h3>
                            <p class="font-sans text-gray-600 font-light text-sm mb-6">Featuring a spectacular architectural design. A double-height duplex showcasing a floating staircase, deep blue velvet lounge furniture, custom daybeds, and majestic vistas of the Kigali Golf Course.</p>
                            <div class="grid grid-cols-4 gap-2 bg-golf-sand text-golf-green p-4 rounded text-center mb-6">
                                <div><span class="text-xs font-bold block">2</span><span class="text-[10px] text-gray-400 uppercase">Beds</span></div>
                                <div><span class="text-xs font-bold block">2.5</span><span class="text-[10px] text-gray-400 uppercase">Baths</span></div>
                                <div><span class="text-xs font-bold block">4</span><span class="text-[10px] text-gray-400 uppercase">Guests</span></div>
                                <div><span class="text-xs font-bold block">142m²</span><span class="text-[10px] text-gray-400 uppercase">Size</span></div>
                            </div>
                        </div>
                        <div class="border-t border-gray-100 pt-6 flex items-center justify-between">
                            <div><span class="text-xs text-gray-400">Rate</span><span class="block text-xl font-bold text-golf-green">$185/night</span></div>
                            <button onclick="selectSuite('two-bedroom-executive')" class="px-6 py-3 bg-golf-green hover:bg-golf-dark text-golf-gold text-xs uppercase tracking-wide font-semibold">Check Availability</button>
                        </div>
                    </div>
                </div>

                <!-- Signature Penthouse Card -->
                <div class="bg-white rounded-md border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 animate-fade-in">
                    <div class="relative h-72 lg:h-auto lg:min-h-[440px] lg:col-span-6 overflow-hidden">
                        <img src="assets/images/bathroom_hq.webp" alt="Signature Penthouse ensuite bathroom" class="w-full h-full object-cover">
                        <div class="absolute top-6 left-6 bg-golf-green text-golf-gold text-xs font-bold uppercase tracking-widest px-4 py-2">From $290 / Night</div>
                    </div>
                    <div class="p-8 sm:p-12 lg:col-span-6 flex flex-col justify-between">
                        <div>
                            <span class="text-xs uppercase tracking-widest font-bold text-gray-400 mb-2 block">The Ultimate Kigali Pinnacle Suite</span>
                            <h3 class="font-serif text-2xl sm:text-3xl font-medium text-golf-green mb-4">Elizabeth Signature Penthouse</h3>
                            <p class="font-sans text-gray-600 font-light text-sm mb-6">A masterpiece of premium architecture. Occupying the uppermost levels of the building, featuring a wrap-around sky terrace, custom design furniture, elegant marble bar bathroom, full-sized chef kitchen, and direct key-elevator entry.</p>
                            <div class="grid grid-cols-4 gap-2 bg-golf-sand text-golf-green p-4 rounded text-center mb-6">
                                <div><span class="text-xs font-bold block">3</span><span class="text-[10px] text-gray-400 uppercase">Beds</span></div>
                                <div><span class="text-xs font-bold block">3.5</span><span class="text-[10px] text-gray-400 uppercase">Baths</span></div>
                                <div><span class="text-xs font-bold block">6</span><span class="text-[10px] text-gray-400 uppercase">Guests</span></div>
                                <div><span class="text-xs font-bold block">215m²</span><span class="text-[10px] text-gray-400 uppercase">Size</span></div>
                            </div>
                        </div>
                        <div class="border-t border-gray-100 pt-6 flex items-center justify-between">
                            <div><span class="text-xs text-gray-400">Rate</span><span class="block text-xl font-bold text-golf-green">$290/night</span></div>
                            <button onclick="selectSuite('luxury-penthouse')" class="px-6 py-3 bg-golf-green hover:bg-golf-dark text-golf-gold text-xs uppercase tracking-wide font-semibold">Check Availability</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. PHOTO GALLERY PORTFOLIO -->
    <section id="gallery" class="py-24 bg-golf-sand">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <p class="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3 font-semibold">TOUR THE APARTMENTS</p>
                <h2 class="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green mb-4">Inside the Elite Enclave</h2>
                <div class="w-20 h-0.5 bg-golf-gold mx-auto mb-6"></div>
            </div>

            <!-- Custom Category Buttons -->
            <div class="flex flex-wrap justify-center gap-2 mb-12">
                <button onclick="filterGallery('all')" class="gallery-pill px-5 py-2 bg-golf-green text-golf-gold text-xs font-semibold tracking-wider uppercase border border-golf-green">All Photo Assets</button>
                <button onclick="filterGallery('interior')" class="gallery-pill px-5 py-2 bg-white text-gray-700 hover:bg-gray-100 text-xs font-semibold tracking-wider uppercase border border-gray-200">Suite Interiors</button>
                <button onclick="filterGallery('exterior')" class="gallery-pill px-5 py-2 bg-white text-gray-700 hover:bg-gray-100 text-xs font-semibold tracking-wider uppercase border border-gray-200">Pool & Exterior</button>
                <button onclick="filterGallery('amenities')" class="gallery-pill px-5 py-2 bg-white text-gray-700 hover:bg-gray-100 text-xs font-semibold tracking-wider uppercase border border-gray-200">Gym & Amenities</button>
            </div>

            <!-- Image Mosaic Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Picture 5 (sunset rendering) -->
                <div class="gallery-card group relative h-80 rounded overflow-hidden cursor-pointer bg-gray-200" data-category="exterior" onclick="launchLightbox(0)">
                    <img src="assets/images/facade_dusk_hq.webp" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <p class="text-golf-gold text-xs uppercase tracking-widest">Exterior View</p>
                        <h4 class="text-white font-serif text-lg font-medium">Sunset Residence Rendering</h4>
                    </div>
                </div>
                <!-- Picture 6 (real exterior pool) -->
                <div class="gallery-card group relative h-80 rounded overflow-hidden cursor-pointer bg-gray-200" data-category="exterior" onclick="launchLightbox(1)">
                    <img src="assets/images/pool_real_hq.webp" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <p class="text-golf-gold text-xs uppercase tracking-widest">Pool side</p>
                        <h4 class="text-white font-serif text-lg font-medium">Pristine Resort Swimming Pool</h4>
                    </div>
                </div>
                <!-- Picture 4 (duplex staircase / now Golf views) -->
                <div class="gallery-card group relative h-80 rounded overflow-hidden cursor-pointer bg-gray-200" data-category="exterior" onclick="launchLightbox(2)">
                    <img src="assets/images/golf_course_hq.webp" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <p class="text-golf-gold text-xs uppercase tracking-widest">Golf Vistas</p>
                        <h4 class="text-white font-serif text-lg font-medium">Kigali Golf Course Panoramas</h4>
                    </div>
                </div>
                <!-- Picture 3 (bedroom windows seat) -->
                <div class="gallery-card group relative h-80 rounded overflow-hidden cursor-pointer bg-gray-200" data-category="interior" onclick="launchLightbox(3)">
                    <img src="assets/images/bedroom_hq.webp" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <p class="text-golf-gold text-xs uppercase tracking-widest">Bedroom</p>
                        <h4 class="text-white font-serif text-lg font-medium">Sumptuous Guest Bedroom Suite</h4>
                    </div>
                </div>
                <!-- Picture 2 (kitchen, fridge, washing machine / now Bathroom) -->
                <div class="gallery-card group relative h-80 rounded overflow-hidden cursor-pointer bg-gray-200" data-category="interior" onclick="launchLightbox(4)">
                    <img src="assets/images/bathroom_hq.webp" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <p class="text-golf-gold text-xs uppercase tracking-widest">Ensuite Bathroom</p>
                        <h4 class="text-white font-serif text-lg font-medium">Luxury Marble Ensuite Bathroom</h4>
                    </div>
                </div>
                <!-- Picture 1 (treadmills gym) -->
                <div class="gallery-card group relative h-80 rounded overflow-hidden cursor-pointer bg-gray-200" data-category="amenities" onclick="launchLightbox(5)">
                    <img src="assets/images/gym_hq.webp" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <p class="text-golf-gold text-xs uppercase tracking-wildest">Club wellness</p>
                        <h4 class="text-white font-serif text-lg font-medium">Bespoke Fitness Center Gym</h4>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. INTERACTIVE BOOKING/INQUIRY FORM -->
    <section id="booking" class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div class="lg:col-span-5">
                    <p class="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">CONCIERGE HOTLINE</p>
                    <h2 class="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green mb-6 leading-tight">Begin Your Premium Stay</h2>
                    <p class="font-sans text-gray-600 font-light text-sm sm:text-base leading-relaxed mb-6">
                        Submit your check-in dates and stay details. Our dedicated booking coordinators in collaboration with <strong>Plut Properties Partnership</strong> agents will evaluate availability and compile rates within two hours of submission.
                    </p>
                    <div class="space-y-4">
                        <div class="flex items-center space-x-3 text-golf-green text-sm">
                            <span class="p-2 bg-golf-gold/15 rounded-full">📍</span>
                            <span>43 KG 9 Ave, Nyarutarama, Kigali, Rwanda</span>
                        </div>
                        <div class="flex items-center space-x-3 text-golf-green text-sm">
                            <span class="p-2 bg-golf-gold/15 rounded-full">📞</span>
                            <span>+250 788 888 888 (WhatsApp)</span>
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-7 bg-golf-sand border border-gray-200 rounded-lg p-6 sm:p-10 shadow-2xl">
                    <form id="inquiry-form" class="space-y-6" onsubmit="handleFormSubmission(event)">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Full Name</label>
                                <input type="text" id="form-name" required placeholder="E.g., Audrey Belmont" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green">
                            </div>
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Email Address</label>
                                <input type="email" id="form-email" required placeholder="E.g., audrey@mail.com" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Phone / WhatsApp</label>
                                <input type="text" id="form-phone" required placeholder="E.g., +250 788 123 456" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green">
                            </div>
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Inquiry Type</label>
                                <select id="form-inquiry-type" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green h-11">
                                    <option value="Short-term Stay">Short-term Stay (1-14 Days)</option>
                                    <option value="Long-term Rental">Long-term lease (1-12 Months)</option>
                                    <option value="Property Investment">Property Investment</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Suite Choice</label>
                                <select id="form-suite" onchange="calculatePrice()" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green h-11">
                                    <option value="one-bedroom">Executive One-Bedroom ($101/n)</option>
                                    <option value="two-bedroom-executive">Two-Bedroom Executive Duplex ($185/n)</option>
                                    <option value="luxury-penthouse">Elizabeth Signature Penthouse ($290/n)</option>
                                    <option value="general">General Inquiries</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Guests</label>
                                <select id="form-guests" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green h-11">
                                    <option value="1">1 Guest</option>
                                    <option value="2">2 Guests</option>
                                    <option value="3">3 Guests</option>
                                    <option value="4">4 Guests</option>
                                    <option value="5">5 Guests</option>
                                    <option value="6">6 Guests</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Check-in Date</label>
                                <input type="date" id="form-checkin" required onchange="calculatePrice()" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green">
                            </div>
                            <div>
                                <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Check-out Date</label>
                                <input type="date" id="form-checkout" required onchange="calculatePrice()" class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green">
                            </div>
                        </div>

                        <!-- Price summary box -->
                        <div id="price-card" class="hidden bg-golf-green/5 border border-golf-green/10 rounded p-5 flex flex-col sm:flex-row items-center justify-between text-golf-green text-center sm:text-left gap-4">
                            <div>
                                <span class="text-[10px] font-bold tracking-widest uppercase text-golf-gold block">ESTIMATED STAY DETAILS</span>
                                <p id="price-duration" class="font-serif text-base font-semibold mt-1">Nights: 0</p>
                            </div>
                            <div>
                                <span class="text-[10px] text-gray-400 block tracking-widest uppercase">CONCIERGE QUOTE</span>
                                <span id="price-quote" class="text-2xl font-black font-sans tracking-tight">$0</span>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">Special Requests</label>
                            <textarea id="form-message" rows="3" placeholder="Tell us about special flight arrival times or billing arrangements..." class="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-golf-green resize-none"></textarea>
                        </div>

                        <button type="submit" class="w-full py-4 bg-golf-green hover:bg-golf-dark text-golf-gold hover:text-white font-semibold text-xs uppercase tracking-widest transition-all">Submit Concierge Inquiry</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- 7. FOOTER SECTION -->
    <footer class="bg-golf-dark py-16 text-white border-t border-white/5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="md:col-span-2">
                <h4 class="font-serif text-xl font-medium tracking-wide text-golf-gold mb-3">Elizabeth Golf Apartment</h4>
                <p class="font-sans text-xs text-white/50 leading-relaxed max-w-sm font-light mb-6">43 KG 9 Ave, Nyarutarama, Kigali, Rwanda. A pristine luxury development nestled in Nyarutarama, offering elite expatriate properties overlooking the prestigious 18-hole Kigali Golf Course.</p>
                <p class="text-xs text-white/30">&copy; 2026 Elizabeth Golf Apartment. All reserved assets.</p>
            </div>
            <div>
                <h5 class="text-xs font-bold tracking-widest text-golf-gold uppercase mb-4">Partner Portals</h5>
                <ul class="space-y-2 text-xs text-white/70 font-light">
                    <li><a href="https://booking.com" class="hover:text-golf-gold">Booking.com Listing</a></li>
                    <li><a href="https://expedia.com" class="hover:text-golf-gold">Expedia Stays</a></li>
                    <li><a href="https://agoda.com" class="hover:text-golf-gold">Agoda Residences</a></li>
                    <li><a href="https://plutproperties.com" class="hover:text-golf-gold">Plut Properties Portfolio</a></li>
                </ul>
            </div>
            <div>
                <h5 class="text-xs font-bold tracking-widest text-golf-gold uppercase mb-4">Contacts</h5>
                <p class="text-xs text-white/80 leading-relaxed mb-1 font-light">Elizabeth Concierge Office</p>
                <p class="text-xs text-golf-gold font-mono mb-4">+250 788 888 888</p>
                <div class="flex space-x-3 text-white/50 text-sm">
                    <span>🗲 Twitter</span>
                    <span>📷 Instagram</span>
                </div>
            </div>
        </div>
    </footer>

    <!-- LIGHTBOX MODAL OVERLAY -->
    <div id="lightbox" class="hidden fixed inset-0 z-50 bg-black/95 backdrop-blur flex flex-col justify-between p-4">
        <div class="flex items-center justify-between text-white py-2 px-4">
            <span id="lightbox-counter" class="text-xs tracking-widest text-white/50 uppercase font-semibold">1 / 6</span>
            <button onclick="closeLightbox()" class="text-white hover:text-golf-gold text-2xl font-bold p-2">&times;</button>
        </div>
        <div class="relative flex-1 flex items-center justify-center">
            <button onclick="slidePrev()" class="absolute left-4 bg-black/60 text-white hover:text-golf-gold p-3 rounded-full text-xl border border-white/10">&lsaquo;</button>
            <img id="lightbox-img" src="" class="max-h-[70vh] object-contain rounded">
            <button onclick="slideNext()" class="absolute right-4 bg-black/60 text-white hover:text-golf-gold p-3 rounded-full text-xl border border-white/10">&rsaquo;</button>
        </div>
        <div class="text-center text-white pb-8 max-w-xl mx-auto">
            <h4 id="lightbox-title" class="font-serif text-xl text-golf-gold mb-1">Title</h4>
            <p id="lightbox-desc" class="text-xs text-white/80 font-light">Desc</p>
        </div>
    </div>

    <!-- SUCCESS MODAL OVERLAY -->
    <div id="success-modal" class="hidden fixed inset-0 z-50 bg-black/60 backdrop-blur flex items-center justify-center p-4">
        <div class="bg-white rounded p-8 max-w-lg w-full shadow-2xl border border-gray-100 text-center">
            <div class="w-16 h-16 bg-golf-green/10 text-golf-green p-4 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg class="h-10 w-10 text-golf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h3 class="font-serif text-2xl text-golf-green font-semibold">Inquiry Pack Transmitted!</h3>
            <p class="text-sm text-gray-500 font-light mt-2">Thank you! Your stay reservation details has been securely sent to our concierge coordinators.</p>
            <div id="success-summary" class="bg-golf-sand text-[#121E15] p-5 rounded border border-gray-200 text-left my-6 text-xs space-y-2"></div>
            <button onclick="closeSuccess()" class="w-full py-3 bg-golf-green text-golf-gold uppercase tracking-wider font-semibold text-xs hover:bg-golf-dark">Return to Website</button>
        </div>
    </div>

    <!-- INTERACTIVE JAVASCRIPT PORT -->
    <script>
        // Navbar Scrolled Effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 20) {
                navbar.classList.add('bg-golf-green', 'shadow-lg');
                navbar.classList.remove('bg-gradient-to-b', 'from-black/60');
            } else {
                navbar.classList.remove('bg-golf-green', 'shadow-lg');
                navbar.classList.add('bg-gradient-to-b', 'from-black/60');
            }
        });

        // Mobile Menu Button Toggle
        document.getElementById('menu-btn').addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });

        // Gallery Filter Logic
        function filterGallery(category) {
            const cards = document.querySelectorAll('.gallery-card');
            cards.forEach(card => {
                const cat = card.getAttribute('data-category');
                if (category === 'all' || cat === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            // Update pills styles
            const pills = document.querySelectorAll('.gallery-pill');
            pills.forEach(pill => {
                pill.className = "gallery-pill px-5 py-2 bg-white text-gray-700 hover:bg-gray-100 text-xs font-semibold tracking-wider uppercase border border-gray-200";
            });
            event.target.className = "gallery-pill px-5 py-2 bg-golf-green text-golf-gold text-xs font-semibold tracking-wider uppercase border border-golf-green";
        }

        // Room Selection Link Callback
        function selectSuite(suiteId) {
            const selectEl = document.getElementById('form-suite');
            selectEl.value = suiteId;
            document.getElementById('booking').scrollIntoView();
            document.getElementById('form-checkin').focus();
            calculatePrice();
        }

        // Price Estimator Logic
        function calculatePrice() {
            const checkinVal = document.getElementById('form-checkin').value;
            const checkoutVal = document.getElementById('form-checkout').value;
            const suiteType = document.getElementById('form-suite').value;
            const inquiryType = document.getElementById('form-inquiry-type').value;

            const priceCard = document.getElementById('price-card');
            if (!checkinVal || !checkoutVal || suiteType === 'general') {
                priceCard.classList.add('hidden');
                return;
            }

            const checkin = new Date(checkinVal);
            const checkout = new Date(checkoutVal);
            const diffTime = checkout.getTime() - checkin.getTime();
            const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (nights <= 0) {
                priceCard.classList.add('hidden');
                return;
            }

            let pricePerNight = 101;
            if (suiteType === 'two-bedroom-executive') pricePerNight = 185;
            if (suiteType === 'luxury-penthouse') pricePerNight = 290;

            let total = pricePerNight * nights;
            if (inquiryType === 'Long-term Rental') {
                total = Math.round(total * 0.82); // apply long rent discount
            }

            priceCard.classList.remove('hidden');
            document.getElementById('price-duration').innerText = 'Duration: ' + nights + ' ' + (nights === 1 ? 'Night' : 'Nights') + ' stay';
            document.getElementById('price-quote').innerText = '$' + total.toLocaleString();
        }

        // Gallery Lightbox Details list
        const galleryListData = [
            { title: "The Elizabeth Residence Facade (Dusk)", desc: "Our modern multi-story residential building captured during sunset, highlighting clean architectural lines and ambient landscape lighting.", url: "assets/images/facade_dusk_hq.webp" },
            { title: "Pristine Resort Swimming Pool", desc: "The resort-style swimming pool, complete with premium sun loungers, large shade umbrellas, and modern white minimalist architectural facade.", url: "assets/images/pool_real_hq.webp" },
            { title: "Scenic Kigali Golf Course Vistas", desc: "The residential view overlooking the lush green fairway valleys of the premier 18-hole Kigali Golf Club in Nyarutarama.", url: "assets/images/golf_course_hq.webp" },
            { title: "Sumptuous Guest Bedroom Suite", desc: "A clean perspective of our premium guest bedroom suite featuring an elegant platform bed, crisp linens, and custom bay-window reading nook.", url: "assets/images/bedroom_hq.webp" },
            { title: "Luxury Marble Ensuite Bathroom", desc: "A contemporary ensuite bathroom detailing a sleek glass shower, custom marble tilework, floating wooden vanity, and modern accessories.", url: "assets/images/bathroom_hq.webp" },
            { title: "Bespoke Wellness Fitness Center", desc: "Our residents-only gym fitted with professional quality treadmills, free weights, and cross-trainers overlooking floor-to-ceiling windows.", url: "assets/images/gym_hq.webp" }
        ];

        let cursorIdx = 0;
        function launchLightbox(idx) {
            cursorIdx = idx;
            document.getElementById('lightbox').classList.remove('hidden');
            document.body.classList.add('lightbox-open');
            hydrateLightbox();
        }
        function closeLightbox() {
            document.getElementById('lightbox').classList.add('hidden');
            document.body.classList.remove('lightbox-open');
        }
        function slidePrev() {
            cursorIdx = (cursorIdx > 0) ? cursorIdx - 1 : galleryListData.length - 1;
            hydrateLightbox();
        }
        function slideNext() {
            cursorIdx = (cursorIdx < galleryListData.length - 1) ? cursorIdx + 1 : 0;
            hydrateLightbox();
        }
        function hydrateLightbox() {
            const data = galleryListData[cursorIdx];
            document.getElementById('lightbox-img').src = data.url;
            document.getElementById('lightbox-title').innerText = data.title;
            document.getElementById('lightbox-desc').innerText = data.desc;
            document.getElementById('lightbox-counter').innerText = (cursorIdx + 1) + ' / ' + galleryListData.length;
        }

        // Form Submit Handler
        function handleFormSubmission(event) {
            event.preventDefault();
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const phone = document.getElementById('form-phone').value;
            const checkin = document.getElementById('form-checkin').value;
            const checkout = document.getElementById('form-checkout').value;
            const suite = document.getElementById('form-suite').value;
            const guests = document.getElementById('form-guests').value;
            const inquiry = document.getElementById('form-inquiry-type').value;

            let suiteName = "Executive One-Bedroom";
            if (suite === 'two-bedroom-executive') suiteName = "Two-Bedroom Executive Duplex";
            if (suite === 'general') suiteName = "General Inquiry";

            let detailsHtml = "<strong>Primary Client:</strong> " + name + "<br>" +
                              "<strong>Email Address:</strong> " + email + "<br>" +
                              "<strong>Phone / WhatsApp:</strong> " + phone + "<br>" +
                              "<strong>Inquiry Unit:</strong> " + suiteName + "<br>" +
                              "<strong>Category Type:</strong> " + inquiry + "<br>" +
                              "<strong>Check-in:</strong> " + (checkin || "Not specified") + " | <strong>Check-out:</strong> " + (checkout || "Not specified") + "<br>" +
                              "<strong>Staying Guests:</strong> " + guests + " Guest(s)";

            document.getElementById('success-summary').innerHTML = detailsHtml;
            document.getElementById('success-modal').classList.remove('hidden');
            document.getElementById('inquiry-form').reset();
            document.getElementById('price-card').classList.add('hidden');
        }

        function closeSuccess() {
            document.getElementById('success-modal').classList.add('hidden');
        }
    </script>
</body>
</html>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(rawHtmlCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="bg-golf-dark py-12 px-6 border-t border-white/5 relative z-10 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-golf-gold/15 border border-golf-gold/30 px-3 py-1 rounded-full mb-4">
          <FileText className="h-3 w-3 text-golf-gold" />
          <span className="text-[10px] text-golf-gold font-bold uppercase tracking-widest">
            Expert Deliverable Panel
          </span>
        </div>
        <h3 className="font-serif text-2xl text-white font-medium mb-3">
          Download Your Standalone HTML Landing Page
        </h3>
        <p className="text-white/60 text-sm font-light max-w-xl mx-auto mb-8 leading-relaxed">
          As requested, we have packaged the entire website — clean semantic HTML5, CDN Tailwind layouts, high-resolution media mapping, and functional vanilla JavaScript interaction layers — into a single, light file. Copy it right to your clipboard!
        </p>

        <button
          onClick={copyToClipboard}
          className="mx-auto px-6 py-3.5 bg-golf-gold hover:bg-golf-gold-hover text-golf-green font-bold uppercase rounded-sm text-xs tracking-wildest transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-black/30 transform hover:-translate-y-0.5"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>Full HTML Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy Standalone index.html Code</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
