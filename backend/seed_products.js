const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

mongoose
    .connect(process.env.MONGO_URL || "mongodb://localhost:27017/shopping-platform")
    .then(() => console.log("DB Connection Successful!"))
    .catch((err) => { console.log(err); });

const products = [
    // ===== AUDIO =====
    {
        name: "Sony WH-1000XM5 Wireless Headphones",
        description: "Industry-leading noise canceling, 30-hour battery, multipoint connection, crystal clear hands-free calling",
        price: 29599, originalPrice: 33999, discountPercentage: 13, isDeal: true,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
        stock: 45, rating: 4.9, numReviews: 1245
    },
    {
        name: "Apple AirPods Pro (2nd Gen)",
        description: "Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio, MagSafe Charging Case",
        price: 16899, originalPrice: 21199, discountPercentage: 20, isDeal: true,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=600&q=80",
        stock: 120, rating: 4.8, numReviews: 2156
    },
    {
        name: "Bose QuietComfort 45 Headphones",
        description: "Wireless Noise Cancelling, 24-Hour Battery, Plush Comfort, Foldable, with Case",
        price: 23699, originalPrice: 27999, discountPercentage: 15, isDeal: true,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80",
        stock: 88, rating: 4.7, numReviews: 2100
    },
    {
        name: "Samsung Galaxy Buds2 Pro",
        description: "True Wireless Earbuds, Active Noise Cancellation, 360 Audio, IPX7 Waterproof, 8hr Battery",
        price: 15199, originalPrice: 19499, discountPercentage: 21, isDeal: true,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
        stock: 88, rating: 4.6, numReviews: 1654
    },
    {
        name: "Twelve South AirFly Pro Bluetooth Transmitter",
        description: "Wireless Bluetooth Transmitter/Receiver for 3.5mm Audio Jack, Share Audio with 2 AirPods on flights",
        price: 3799, originalPrice: 4699, discountPercentage: 18, isDeal: true,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1628202926206-c63a34b1618f?w=600&q=80",
        stock: 120, rating: 4.4, numReviews: 890
    },
    {
        name: "HyperX Cloud Alpha Wireless Gaming Headset",
        description: "300-Hour Battery Life, DTS Headphone:X Spatial Audio, Dual Chamber Drivers, Discord Certified",
        price: 13499, originalPrice: 16999, discountPercentage: 20, isDeal: true,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f7?w=600&q=80",
        stock: 50, rating: 4.8, numReviews: 890
    },

    // ===== COMPUTERS & LAPTOPS =====
    {
        name: "MacBook Air M2 13-inch",
        description: "Apple M2 chip, 8GB RAM, 256GB SSD, Liquid Retina Display, Touch ID, All-Day Battery Life",
        price: 93399, originalPrice: 101899, discountPercentage: 8, isDeal: false,
        category: "Computers & Laptops",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
        stock: 25, rating: 4.9, numReviews: 3421
    },
    {
        name: "Dell XPS 13 Laptop",
        description: "13.4-inch FHD+, Intel Core i7, 16GB RAM, 512GB SSD, Windows 11, Platinum Silver",
        price: 110499,
        category: "Computers & Laptops",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
        stock: 18, rating: 4.7, numReviews: 1876
    },
    {
        name: "iPad Air (5th Generation)",
        description: "10.9-inch Liquid Retina, M1 chip, 5G capable, USB-C, Touch ID, Center Stage camera",
        price: 63699, originalPrice: 67899, discountPercentage: 6, isDeal: false,
        category: "Computers & Laptops",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
        stock: 55, rating: 4.9, numReviews: 2890
    },
    {
        name: "ASUS ROG Strix Gaming Laptop",
        description: "AMD Ryzen 9, NVIDIA RTX 4080, 16GB DDR5, 1TB NVMe SSD, 300Hz QHD Display",
        price: 212399, originalPrice: 237899, discountPercentage: 11, isDeal: true,
        category: "Computers & Laptops",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80",
        stock: 12, rating: 4.9, numReviews: 1120
    },

    // ===== COMPUTER ACCESSORIES =====
    {
        name: "Logitech MX Master 3S Mouse",
        description: "8K DPI Sensor, Silent Clicks, Ergonomic Design, USB-C Charging, Works on any surface",
        price: 8499, originalPrice: 10199, discountPercentage: 16, isDeal: true,
        category: "Computer Accessories",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
        stock: 175, rating: 4.8, numReviews: 3240
    },
    {
        name: "Keychron K2 Mechanical Keyboard",
        description: "Wireless Bluetooth 5.1, Hot-swappable, RGB Backlight, Gateron Brown Switch, 75% Layout",
        price: 6799,
        category: "Computer Accessories",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
        stock: 95, rating: 4.6, numReviews: 1234
    },
    {
        name: "Anker 555 USB-C Hub (8-in-1)",
        description: "4K 60Hz HDMI, 100W PD, USB 3.0 Ports, SD/microSD Reader, Ethernet, Slim Design",
        price: 4199, originalPrice: 5599, discountPercentage: 24, isDeal: true,
        category: "Computer Accessories",
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&q=80",
        stock: 150, rating: 4.6, numReviews: 2341
    },
    {
        name: "Ugreen 100W Nexode GaN Charger",
        description: "4-Port GaN USB-C Desktop Charger, 100W Delivery, Foldable Plug, Charges 4 Devices at once",
        price: 4999, originalPrice: 6399, discountPercentage: 21, isDeal: true,
        category: "Computer Accessories",
        image: "https://images.unsplash.com/photo-1618397746666-63405ce5d015?w=600&q=80",
        stock: 90, rating: 4.8, numReviews: 1245
    },
    {
        name: "SteelSeries Apex Pro TKL Keyboard",
        description: "OmniPoint 2.0 Adjustable Magnetic Switches, OLED Smart Display, RGB Per-Key Illumination",
        price: 16999, originalPrice: 19499, discountPercentage: 13, isDeal: true,
        category: "Computer Accessories",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80",
        stock: 60, rating: 4.8, numReviews: 1890
    },
    {
        name: "Peak Design Everyday Backpack 20L",
        description: "Laptop Bag, FlexFold Dividers, MagLatch closure, Weather-Resistant, Camera Ready",
        price: 23799,
        category: "Computer Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
        stock: 48, rating: 4.8, numReviews: 2130
    },

    // ===== MONITORS & DISPLAYS =====
    {
        name: "LG 27-inch 4K UHD Monitor",
        description: "IPS Display, HDR10, AMD FreeSync, USB-C, Height Adjustable Stand, VESA Mount Compatible",
        price: 33999, originalPrice: 38199, discountPercentage: 11, isDeal: true,
        category: "Monitors & Displays",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
        stock: 42, rating: 4.7, numReviews: 987
    },
    {
        name: "Samsung 34\" Curved Ultrawide Monitor",
        description: "34-inch WQHD Curved Monitor, 100Hz, USB-C, Picture-by-Picture, Height Adjustable",
        price: 59499, originalPrice: 67999, discountPercentage: 12, isDeal: true,
        category: "Monitors & Displays",
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80",
        stock: 28, rating: 4.8, numReviews: 1456
    },

    // ===== GAMING =====
    {
        name: "PlayStation 5 Console",
        description: "Ultra-High Speed SSD, Ray Tracing, 4K-TV Gaming, Haptic Feedback, 825GB Storage",
        price: 42399,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80",
        stock: 15, rating: 4.9, numReviews: 8765
    },
    {
        name: "Xbox Series X",
        description: "1TB SSD, 4K Gaming, 120fps, Ray Tracing, Quick Resume, Game Pass Compatible",
        price: 42399,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&q=80",
        stock: 22, rating: 4.8, numReviews: 7654
    },
    {
        name: "Nintendo Switch OLED Model",
        description: "7-inch OLED screen, vivid colors, crisp contrast, 64GB internal storage, enhanced audio",
        price: 29699,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&q=80",
        stock: 40, rating: 4.9, numReviews: 5432
    },
    {
        name: "DualSense Wireless Controller",
        description: "Haptic feedback, Adaptive triggers, Built-in microphone, USB-C Charging for PS5",
        price: 5899, originalPrice: 6799, discountPercentage: 12, isDeal: true,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1605386849182-a70eb58da374?w=600&q=80",
        stock: 85, rating: 4.8, numReviews: 3210
    },
    {
        name: "Razer DeathAdder V3 Pro Gaming Mouse",
        description: "Wireless, Focus Pro 30K Sensor, 90-Hour Battery, 5 Programmable Buttons, Ultra-lightweight",
        price: 10999, originalPrice: 12699, discountPercentage: 14, isDeal: true,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=600&q=80",
        stock: 78, rating: 4.7, numReviews: 2341
    },
    {
        name: "Secretlab TITAN Evo Gaming Chair",
        description: "Ergonomic Design, 4D Armrests, Magnetic Memory Foam Pillow, Cold-Cure Foam Seat",
        price: 46699,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600&q=80",
        stock: 15, rating: 4.8, numReviews: 3215
    },
    {
        name: "Elgato 4K60 Pro MK.2 Capture Card",
        description: "Internal PCIe Capture Card, 4K60 HDR10 Gaming, Zero-Latency Passthrough, Instant Gameview",
        price: 16999, originalPrice: 21199, discountPercentage: 20, isDeal: true,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=600&q=80",
        stock: 30, rating: 4.6, numReviews: 675
    },
    {
        name: "Valve Steam Deck 512GB",
        description: "Handheld Gaming PC, AMD APU, 512GB NVMe SSD, 7-inch 800p Display, 40Wh Battery",
        price: 55199, originalPrice: 63699, discountPercentage: 13, isDeal: true,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1640955014216-75201056c829?w=600&q=80",
        stock: 25, rating: 4.7, numReviews: 4321
    },

    // ===== STORAGE DEVICES =====
    {
        name: "Samsung T7 Portable SSD 2TB",
        description: "External Solid State Drive, USB 3.2 Gen 2, Up to 1050MB/s Read, Password Protection",
        price: 12699, originalPrice: 15299, discountPercentage: 16, isDeal: true,
        category: "Storage Devices",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80",
        stock: 135, rating: 4.9, numReviews: 4321
    },
    {
        name: "Western Digital 4TB My Passport",
        description: "Portable External Hard Drive, USB 3.0, Backup Software Included, Password Protection",
        price: 7599, originalPrice: 9299, discountPercentage: 18, isDeal: true,
        category: "Storage Devices",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
        stock: 200, rating: 4.6, numReviews: 7823
    },
    {
        name: "SanDisk Extreme Pro 1TB SSD",
        description: "Portable SSD, Up to 2000MB/s, IP55 Rated, Drop Resistant, USB-C, Mac/Windows/Chrome",
        price: 12699, originalPrice: 16099, discountPercentage: 21, isDeal: true,
        category: "Storage Devices",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80",
        stock: 145, rating: 4.8, numReviews: 3456
    },
    {
        name: "Samsung 990 Pro 2TB NVMe SSD",
        description: "PCIe 4.0 M.2 Internal SSD, Up to 7450MB/s Read, 6900MB/s Write, PS5 Compatible",
        price: 13599, originalPrice: 16999, discountPercentage: 20, isDeal: true,
        category: "Storage Devices",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80",
        stock: 88, rating: 4.9, numReviews: 2190
    },
    {
        name: "Seagate IronWolf Pro 16TB NAS HDD",
        description: "7200RPM SATA 6Gb/s, 256MB Cache, Designed for NAS, 3-Year Recovery Services",
        price: 29699, originalPrice: 33899, discountPercentage: 12, isDeal: false,
        category: "Storage Devices",
        image: "https://images.unsplash.com/photo-1601185975820-19adb100cf96?w=600&q=80",
        stock: 55, rating: 4.7, numReviews: 1234
    },

    // ===== SMART HOME =====
    {
        name: "Philips Hue Smart Bulb Starter Kit",
        description: "4-Pack Color LED, Works with Alexa/Google, 16 Million Colors, Voice Control, Bridge Included",
        price: 13499, originalPrice: 16999, discountPercentage: 20, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80",
        stock: 125, rating: 4.7, numReviews: 5432
    },
    {
        name: "Ring Video Doorbell Pro 2",
        description: "1536p HD Video, 3D Motion Detection, Alexa Compatible, Hardwired, Night Vision, Pre-Roll",
        price: 16899, originalPrice: 21199, discountPercentage: 20, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=600&q=80",
        stock: 64, rating: 4.6, numReviews: 3876
    },
    {
        name: "Ecobee Smart Thermostat Premium",
        description: "Works with Alexa/Google/Siri, SmartSensor Included, Indoor Air Quality Monitor, ENERGY STAR",
        price: 18599, originalPrice: 21199, discountPercentage: 12, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=600&q=80",
        stock: 45, rating: 4.8, numReviews: 1245
    },
    {
        name: "Amazon Echo Show 10 (3rd Gen)",
        description: "10.1\" HD smart display with motion, premium sound, Zigbee hub, Fire TV, Alexa built-in",
        price: 21199, originalPrice: 25399, discountPercentage: 16, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1512446816042-444d641267d4?w=600&q=80",
        stock: 78, rating: 4.5, numReviews: 2120
    },
    {
        name: "Arlo Pro 4 Security Camera",
        description: "2K Video, Color Night Vision, Wireless, 160° View, Spotlight, Works with Alexa/Google",
        price: 15199, originalPrice: 17799, discountPercentage: 14, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80",
        stock: 55, rating: 4.6, numReviews: 893
    },
    {
        name: "TP-Link Tapo Smart Plug Mini",
        description: "Wi-Fi Mini Outlet, Remote Control, Energy Monitoring, Timer, Works with Alexa/Google",
        price: 1399, originalPrice: 1699, discountPercentage: 20, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=600&q=80",
        stock: 300, rating: 4.6, numReviews: 7890
    },
    {
        name: "iRobot Roomba j7+ Robot Vacuum",
        description: "Self-Emptying, Avoids Pet Waste & Cords, Clean Map Reporting, Wi-Fi, Works with Alexa",
        price: 50899, originalPrice: 67899, discountPercentage: 25, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&q=80",
        stock: 28, rating: 4.7, numReviews: 3421
    },
    {
        name: "Nanoleaf Shapes Hexagons Starter Kit",
        description: "9 Panels, 16.7M Colors, Music Visualizer, Touch Sensitive, Works with HomeKit & Alexa",
        price: 10999, originalPrice: 13499, discountPercentage: 18, isDeal: true,
        category: "Smart Home",
        image: "https://images.unsplash.com/photo-1586105449897-20b5efeb3233?w=600&q=80",
        stock: 65, rating: 4.5, numReviews: 1560
    },

    // ===== WEARABLES =====
    {
        name: "Apple Watch Series 9",
        description: "GPS + Cellular, 45mm, Always-On Retina Display, Double Tap Gesture, Crash Detection, ECG",
        price: 33899, originalPrice: 42399, discountPercentage: 20, isDeal: true,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
        stock: 72, rating: 4.8, numReviews: 3456
    },
    {
        name: "Samsung Galaxy Watch6 Classic",
        description: "47mm, Rotating Bezel, Advanced Health Monitoring, BIA Body Composition, Wear OS",
        price: 27999, originalPrice: 32199, discountPercentage: 13, isDeal: true,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80",
        stock: 65, rating: 4.6, numReviews: 1876
    },
    {
        name: "Fitbit Sense 2 Health Watch",
        description: "Stress Management, ECG App, Skin Temperature Sensor, Built-in GPS, 6-Day Battery",
        price: 15199, originalPrice: 19499, discountPercentage: 21, isDeal: true,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80",
        stock: 110, rating: 4.5, numReviews: 2789
    },
    {
        name: "Garmin Forerunner 265 Running Watch",
        description: "AMOLED Display, Advanced Running Dynamics, GPS, Daily Suggested Workouts, 13-Day Battery",
        price: 38199, originalPrice: 42399, discountPercentage: 10, isDeal: false,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&q=80",
        stock: 55, rating: 4.7, numReviews: 1845
    },
    {
        name: "Oura Ring Gen3",
        description: "Heritage Silver Smart Ring, Sleep & Activity Tracking, Readiness Score, Health Monitoring",
        price: 25399,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80",
        stock: 30, rating: 4.5, numReviews: 942
    },
    {
        name: "Apple Watch Ultra 2",
        description: "49mm Titanium Case, Next-Level GPS Precision, Action Button, 36hr Battery, 100m Water Resistance",
        price: 67899,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600&q=80",
        stock: 20, rating: 4.9, numReviews: 1232
    },
    {
        name: "Whoop 4.0 Health Monitor",
        description: "Continuous Health Monitoring, Strain Coach, Sleep Coach, Recovery Score, Screenless",
        price: 20299, originalPrice: 25399, discountPercentage: 20, isDeal: true,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&q=80",
        stock: 45, rating: 4.4, numReviews: 765
    },

    // ===== CAMERAS & PHOTOGRAPHY =====
    {
        name: "GoPro HERO12 Black Action Camera",
        description: "5.3K60 Video, 27MP Photos, HyperSmooth 6.0, Waterproof to 33ft, Live Streaming",
        price: 29699, originalPrice: 33999, discountPercentage: 12, isDeal: true,
        category: "Cameras & Photography",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80",
        stock: 67, rating: 4.7, numReviews: 1923
    },
    {
        name: "Canon EOS R50 Mirrorless Camera",
        description: "24.2MP APS-C Sensor, 4K Video, Dual Pixel CMOS AF II, Compact Design, Wi-Fi Connectivity",
        price: 59399, originalPrice: 64499, discountPercentage: 8, isDeal: false,
        category: "Cameras & Photography",
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80",
        stock: 33, rating: 4.8, numReviews: 876
    },
    {
        name: "Moment Smartphone Lens Kit",
        description: "Wide, Tele & Macro Lenses, Universal Clip Mount, Real Optical Glass for Pro-Quality Shots",
        price: 8399, originalPrice: 10099, discountPercentage: 16, isDeal: true,
        category: "Cameras & Photography",
        image: "https://images.unsplash.com/photo-1593978301851-40c1849d47d4?w=600&q=80",
        stock: 45, rating: 4.5, numReviews: 567
    },

    // ===== MOBILE ACCESSORIES =====
    {
        name: "Apple iPhone 15 Pro",
        description: "48MP Main Camera, A17 Pro chip, USB-C, Titanium Design, Action Button, ProRes Video",
        price: 84899,
        category: "Mobile Accessories",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80",
        stock: 40, rating: 4.9, numReviews: 4521
    },
    {
        name: "Samsung Galaxy S24 Ultra",
        description: "200MP Camera, S Pen Included, Titanium Frame, 12GB RAM, 256GB, Snapdragon 8 Gen 3",
        price: 101899, originalPrice: 110399, discountPercentage: 8, isDeal: true,
        category: "Mobile Accessories",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80",
        stock: 35, rating: 4.8, numReviews: 3210
    },
    {
        name: "Anker PowerCore 26800mAh Power Bank",
        description: "Ultra-High Capacity, Triple USB Ports, 65W PD, Charge Laptops & Phones, LED Indicator",
        price: 4799, originalPrice: 5899, discountPercentage: 20, isDeal: false,
        category: "Mobile Accessories",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
        stock: 180, rating: 4.6, numReviews: 3421
    },
    {
        name: "Spigen Rugged Armor Phone Case",
        description: "Military-Grade Drop Protection, Air Cushion Technology, Matte Black, Wireless Charging Ready",
        price: 1299,
        category: "Mobile Accessories",
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80",
        stock: 350, rating: 4.7, numReviews: 8934
    },
    {
        name: "Nomad Base One Max MagSafe Charger",
        description: "15W MagSafe for iPhone 14/15, 12W Apple Watch Fast Charge, 5W AirPods, USB-C Powered",
        price: 8399, originalPrice: 10099, discountPercentage: 16, isDeal: false,
        category: "Mobile Accessories",
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80",
        stock: 67, rating: 4.6, numReviews: 1102
    },
    {
        name: "Kindle Paperwhite (11th Gen)",
        description: "6.8\" display, adjustable warm light, weeks of battery life, 8GB, IPX8 waterproof",
        price: 11899, originalPrice: 13599, discountPercentage: 12, isDeal: true,
        category: "Office Electronics",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
        stock: 200, rating: 4.7, numReviews: 5678
    },
];

const seedProducts = async () => {
    try {
        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log(`${products.length} products seeded successfully`);
        process.exit();
    } catch (err) {
        console.log(err);
        process.exit();
    }
};

seedProducts();
