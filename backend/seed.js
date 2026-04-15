const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/shopping-platform')
    .then(() => console.log('DB Connection Successful!'))
    .catch((err) => {
        console.log(err);
        process.exit(1);
    });

const products = [
    {
        name: "Apple iPhone 14 Pro (128 GB) - Deep Purple",
        description: "6.1-inch Super Retina XDR display featuring Always-On and ProMotion. 48MP Main camera for up to 4x greater resolution.",
        price: 999,
        category: "Electronics",
        image: "https://images.pexels.com/photos/14666017/pexels-photo-14666017.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 50
    },
    {
        name: "Samsung Galaxy S23 Ultra 5G",
        description: "200MP camera, Nightography, S Pen embedded, Snapdragon 8 Gen 2 Mobile Platform for Galaxy.",
        price: 1199,
        category: "Electronics",
        image: "https://images.pexels.com/photos/16471208/pexels-photo-16471208.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 45
    },
    {
        name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
        description: "Industry-leading noise cancellation, crystal clear hands-free calling, up to 30-hour battery life.",
        price: 348,
        category: "Electronics",
        image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 100
    },
    {
        name: "Apple MacBook Air Laptop with M2 chip",
        description: "13.6-inch Liquid Retina Display, 8GB RAM, 256GB SSD Storage, Backlit Keyboard, 1080p FaceTime HD Camera.",
        price: 1099,
        category: "Computers",
        image: "https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=600",
        stock: 30
    },
    {
        name: "Logitech MX Master 3S - Wireless Performance Mouse",
        description: "Ultra-fast scrolling, Ergo design, 8K DPI, Track on glass, Quiet Clicks, USB-C, Bluetooth, Windows, Linux, Chrome.",
        price: 99,
        category: "Accessories",
        image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 150
    },
    {
        name: "Kindle Paperwhite (16 GB)",
        description: "6.8” display and adjustable warm light. Now with 20% faster page turns.",
        price: 139,
        category: "Electronics",
        image: "https://images.pexels.com/photos/4005499/pexels-photo-4005499.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 80
    },
    {
        name: "PlayStation 5 Console",
        description: "Experience lightning fast loading with an ultra-high speed SSD, deeper immersion with haptic feedback.",
        price: 499,
        category: "Gaming",
        image: "https://images.pexels.com/photos/5961216/pexels-photo-5961216.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 20
    },
    {
        name: "Nintendo Switch – OLED Model",
        description: "7-inch OLED screen, Wide adjustable stand, Wired LAN port, 64 GB internal storage.",
        price: 349,
        category: "Gaming",
        image: "https://images.pexels.com/photos/371924/pexels-photo-371924.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 40
    },
    {
        name: "Apple Watch Series 8",
        description: "Advanced health sensors and apps, crash detection, sleep stages, workout app.",
        price: 399,
        category: "Wearables",
        image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 60
    },
    {
        name: "Echo Dot (5th Gen, 2022 release)",
        description: "With bigger vibrant sound, helpful routines and Alexa.",
        price: 49,
        category: "Smart Home",
        image: "https://images.pexels.com/photos/1072850/pexels-photo-1072850.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 200
    },
    {
        name: "Dell XPS 13 Plus",
        description: "13.4 FHD+ Touch, Intel Core i7, 16GB RAM, 512GB SSD, Intel Iris Xe Graphics.",
        price: 1399,
        category: "Computers",
        image: "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
        stock: 25
    },
    {
        name: "Canon EOS R6 Mark II",
        description: "Full-frame mirrorless camera, 24.2 MP, 4K video, subject detection.",
        price: 2499,
        category: "Cameras",
        image: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 15
    },
    {
        name: "Fitbit Charge 5",
        description: "Advanced health & fitness tracker with built-in GPS, stress management tools.",
        price: 149,
        category: "Wearables",
        image: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=600",
        stock: 90
    }
];

const seedDB = async () => {
    try {
        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log("Database seeded successfully!");
        process.exit(0);
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
};

seedDB();
