// ==========================================
// Anti Gravity Audio - Static Web Database
// ==========================================

const AUDIO_DB = {
    products: [
        {
            id: "gravity-x1",
            name: "Gravity X1",
            tagline: "Studio Reference Wireless",
            category: "Flagship",
            price: 349.99,
            rating: 4.9,
            reviewsCount: 142,
            featured: true,
            colors: [
                { name: "Matte Black", hex: "#0c0c0e", class: "black" },
                { name: "Chrome Silver", hex: "#d1d5db", class: "silver" },
                { name: "Cosmic Purple", hex: "#8b5cf6", class: "purple" }
            ],
            image: "assets/images/headphone_black.png",
            images: {
                "Matte Black": "assets/images/headphone_black.png",
                "Chrome Silver": "assets/images/headphone_silver.png",
                "Cosmic Purple": "assets/images/headphone_purple.png"
            },
            description: "The peak of acoustic engineering. Featuring bespoke 40mm Beryllium-coated dynamic drivers and custom dual-hybrid feedback Active Noise Cancellation, the Gravity X1 isolates you in a pure vacuum of high-resolution sound.",
            specs: {
                "Drivers": "40mm Beryllium-coated",
                "Frequency Response": "5Hz - 45,000Hz",
                "ANC Depth": "-45dB Smart Hybrid",
                "Bluetooth Version": "5.4 LE Audio Ready",
                "Battery Life": "50 Hours (ANC On)",
                "Codec Support": "LDAC, aptX Adaptive, AAC, SBC",
                "Weight": "260g",
                "Charging": "USB-C Fast (10 min = 5 hours)"
            },
            highlights: [
                "Intelligent Spatial Audio with dynamic head tracking",
                "Studio-grade reference audio signature",
                "Aircraft-grade aluminum structural headband",
                "Pressure-relieving memory foam earcups with sweatproof coating"
            ]
        },
        {
            id: "orbit-air",
            name: "Orbit Air",
            tagline: "Ultralight Commuter & Travel",
            category: "Active",
            price: 249.99,
            rating: 4.7,
            reviewsCount: 88,
            featured: true,
            colors: [
                { name: "Polar White", hex: "#f9fafb", class: "white" },
                { name: "Nebula Blue", hex: "#06b6d4", class: "blue" },
                { name: "Stealth Black", hex: "#1f2937", class: "black" }
            ],
            image: "assets/images/headphone_silver.png",
            images: {
                "Polar White": "assets/images/headphone_silver.png",
                "Nebula Blue": "assets/images/headphone_blue.png",
                "Stealth Black": "assets/images/headphone_black.png"
            },
            description: "Engineered specifically for the daily traveler. The Orbit Air focuses on featherlight materials, smart noise dampening, and custom quick-pass transparency modes, allowing you to glide through city streets in ultimate sonic comfort.",
            specs: {
                "Drivers": "38mm Bio-cellulose",
                "Frequency Response": "10Hz - 35,000Hz",
                "ANC Depth": "-40dB Adaptive",
                "Bluetooth Version": "5.3 Multi-Point",
                "Battery Life": "40 Hours (ANC On)",
                "Codec Support": "aptX HD, AAC, SBC",
                "Weight": "220g",
                "Charging": "USB-C Fast (15 min = 6 hours)"
            },
            highlights: [
                "Foldable, compact design for easy storage",
                "Smart touch control surface on ear cups",
                "Wear detection sensors (auto play/pause)",
                "Optimized voice capture with 6 beamforming microphones"
            ]
        },
        {
            id: "singularity-pro",
            name: "Singularity Pro",
            tagline: "Haptic Gaming & Theater",
            category: "Pro",
            price: 399.99,
            rating: 4.8,
            reviewsCount: 76,
            featured: true,
            colors: [
                { name: "Obsidian Black", hex: "#111827", class: "black" },
                { name: "Cyber Purple", hex: "#a855f7", class: "purple" }
            ],
            image: "assets/images/headphone_purple.png",
            images: {
                "Obsidian Black": "assets/images/headphone_black.png",
                "Cyber Purple": "assets/images/headphone_purple.png"
            },
            description: "Total sensory immersion. The Singularity Pro combines ultra-low latency wireless transmitters with dual-motor tactile haptic feedback, transporting you directly inside games, movies, and live performances with physical resonance.",
            specs: {
                "Drivers": "50mm Neodymium + Haptic Drivers",
                "Frequency Response": "15Hz - 40,000Hz",
                "ANC Depth": "-38dB Standard ANC",
                "Bluetooth Version": "5.4 + 2.4GHz Dual-mode",
                "Battery Life": "30 Hours (ANC + Haptics On)",
                "Codec Support": "LC3, aptX Low Latency, AAC",
                "Weight": "310g",
                "Charging": "Magnetic Dock + USB-C Quick Charge"
            },
            highlights: [
                "Lofelt L5 tactile haptic feedback engines",
                "Simultaneous 2.4GHz and Bluetooth connection",
                "Detachable studio-broadcast quality boom mic",
                "Dynamic RGB system synchronizations"
            ]
        },
        {
            id: "zero-sonic",
            name: "Zero Sonic",
            tagline: "Minimalist Fit & Finish",
            category: "Essential",
            price: 179.99,
            rating: 4.5,
            reviewsCount: 54,
            featured: false,
            colors: [
                { name: "Satin Silver", hex: "#e5e7eb", class: "silver" },
                { name: "Aurora Teal", hex: "#0f766e", class: "teal" }
            ],
            image: "assets/images/headphone_silver.png",
            images: {
                "Satin Silver": "assets/images/headphone_silver.png",
                "Aurora Teal": "assets/images/headphone_teal.png"
            },
            description: "Strip away the excess. Zero Sonic provides clean, unadulterated high-resolution audio in a ultra-thin, low-profile frame. A streamlined audiophile experience for those who value minimalist form alongside functional performance.",
            specs: {
                "Drivers": "40mm PET diaphragm",
                "Frequency Response": "20Hz - 22,000Hz",
                "ANC Depth": "Passive Isolation",
                "Bluetooth Version": "5.3 Smart",
                "Battery Life": "35 Hours",
                "Codec Support": "AAC, SBC",
                "Weight": "195g",
                "Charging": "USB-C standard"
            },
            highlights: [
                "Anodized silver metal sliders",
                "Whisper-thin headband layout",
                "Tangle-free analog backup cable included",
                "Physical custom click buttons"
            ]
        }
    ],
    features: [
        {
            icon: "shield",
            title: "Smart Hybrid ANC",
            desc: "Bespoke feedback & feedforward microphones isolate ambient noise up to 45dB with automated environment adaptation."
        },
        {
            icon: "compass",
            title: "Spatial Audio 3D",
            desc: "Custom inertial head-tracking sensors recreate a full 360-degree theater acoustic dome around your coordinates."
        },
        {
            icon: "battery-charging",
            title: "50-Hour Power",
            desc: "Class-leading energy density batteries provide up to 50 hours of wireless playback, charges 5 hours in 10 minutes."
        },
        {
            icon: "cpu",
            title: "AI Noise Reduction",
            desc: "Neural network algorithms process microphone inputs, removing background chatter and isolating clear voice output."
        },
        {
            icon: "wifi",
            title: "Bluetooth 5.4 LE",
            desc: "Next-gen Bluetooth streaming offers dual-device multi-point support, lower latency, and uncompressed high-def codecs."
        },
        {
            icon: "heart",
            title: "Memory Foam Ergonomics",
            desc: "Slow-rebound foam wrapped in liquid silicone lining offers unmatched acoustic seals without pinna pressure."
        }
    ],
    reviews: [
        {
            id: "rev-1",
            author: "Marcus Vance",
            role: "Sound Engineer & Producer",
            stars: 5,
            date: "June 12, 2026",
            title: "A revelation for wireless monitors.",
            quote: "I was skeptical about wireless audio in the studio, but the LDAC quality on the Gravity X1 is flawless. The frequency curves are amazingly flat, giving me reference-grade monitoring on the move. Absolute masterpiece."
        },
        {
            id: "rev-2",
            author: "Aria Sterling",
            role: "Tech Columnist",
            stars: 5,
            date: "May 28, 2026",
            title: "Sony and Apple should watch their back.",
            quote: "The combination of design aesthetic and sheer performance is breathtaking. The glassmorphism elements, the physical comfort, and the depth of the active noise cancellation rivals any standard industry giants. Simply gorgeous."
        },
        {
            id: "rev-3",
            author: "Kaelen Cross",
            role: "Cinematographer",
            stars: 5,
            date: "April 15, 2026",
            title: "Absolute cinematic immersion.",
            quote: "Watching 4K movies with the Singularity Pro is incredible. The haptic feedback pulses dynamically with low frequencies, making cinematic explosions feel physically real. Spatial tracking keeps dialogues locked in place."
        },
        {
            id: "rev-4",
            author: "Elena Rostov",
            role: "Daily Commuter",
            stars: 4,
            date: "June 20, 2026",
            title: "The Orbit Air is the commuter's dream.",
            quote: "These are so incredibly light I forget they are on my head during my 2-hour subway ride. Transparency mode filters out high squeals but lets traffic alerts through perfectly. 10/10 comfort."
        }
    ],
    blog: [
        {
            id: "blog-1",
            title: "The Physics of Acoustic Isolation",
            excerpt: "How phase-inverted waveforms cancel ambient noise and create the vacuum chamber effect in high-end ANC headphones.",
            date: "June 18, 2026",
            category: "Acoustics",
            image: "assets/images/blog_1.jpg",
            readTime: "6 min read",
            content: "Active Noise Cancellation (ANC) works on the principle of wave phase cancellation. Ambient noise is composed of acoustic compression and rarefaction waves. By capturing these sounds through external microphones, the processor in our headphones rapidly computes a mirrored anti-phase wave (shifted by exactly 180 degrees) and plays it through the drivers. When the peak of the background noise wave meets the trough of the anti-phase sound wave, they destructive-interfere, leaving behind pure silence. In the Gravity X1, we run double-hybrid DSP chips that complete this loop at over 48,000 cycles per second."
        },
        {
            id: "blog-2",
            title: "Decoding Spatial Audio & Head Tracking",
            excerpt: "Exploring the HRTF algorithms and gyroscopic sensor arrays that trick the human brain into hearing 3D physical coordinates.",
            date: "May 25, 2026",
            category: "Technology",
            image: "assets/images/blog_2.jpg",
            readTime: "8 min read",
            content: "Our ears perceive direction based on time delays (Interaural Time Difference) and frequency modifications caused by the shape of our outer ear (Head-Related Transfer Function, or HRTF). Spatial Audio works by running digital sound channels through customized HRTF algorithms to simulate these spatial modifications. To keep the soundstage fixed even when you turn your head, we embedded an ultra-fast gyroscopic and accelerometer sensor array inside the headphones. The headphones track your head orientation 100 times a second, instantly recalculating the sound sources relative to your device's physical coordinates."
        },
        {
            id: "blog-3",
            title: "Designing for Comfort: Memory Foam Mechanics",
            excerpt: "A deep dive into slow-rebound polymer cell configurations and silicone coverings to eliminate wear fatigue.",
            date: "April 10, 2026",
            category: "Design",
            image: "assets/images/blog_3.jpg",
            readTime: "5 min read",
            content: "Most headphone fatigue comes from unequal pressure distribution on the temporal bones and around the jaw. To solve this, we formulated a custom slow-rebound memory foam polymer. Under body heat, the cells open up, conforming precisely to the individual anatomy without expanding back with high pressure. We then encapsulate this foam in a microscopically perforated breathable protein leather and silicone blend. This structure prevents moisture build-up while establishing a perfect acoustic seal to ensure sub-bass frequencies do not escape the ear cup."
        }
    ],
    instagram: [
        { id: "ig-1", img: "assets/images/insta_1.jpg", likes: 1204 },
        { id: "ig-2", img: "assets/images/insta_2.jpg", likes: 980 },
        { id: "ig-3", img: "assets/images/insta_3.jpg", likes: 1450 },
        { id: "ig-4", img: "assets/images/insta_4.jpg", likes: 2110 },
        { id: "ig-5", img: "assets/images/insta_5.jpg", likes: 887 },
        { id: "ig-6", img: "assets/images/insta_6.jpg", likes: 1730 }
    ]
};
