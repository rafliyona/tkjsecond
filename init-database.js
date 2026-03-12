// ============================================
// TKJ Second Store - Database Initialization
// ============================================
// Script ini akan mengisi localStorage dengan data dummy
// untuk memudahkan testing tanpa perlu registrasi manual

(function initializeDatabase() {
    console.log('🚀 Initializing TKJ Second Store Database...');

    // ========================
    // DUMMY USERS
    // ========================
    const dummyUsers = [
        {
            id: 1708000001,
            name: "Admin TKJ",
            email: "admin@tkjsecond.com",
            password: "admin123",
            createdAt: "2026-02-01T08:00:00.000Z"
        },
        {
            id: 1708000002,
            name: "Budi Santoso",
            email: "budi@gmail.com",
            password: "123456",
            createdAt: "2026-02-05T10:30:00.000Z"
        },
        {
            id: 1708000003,
            name: "Siti Nurhaliza",
            email: "siti@gmail.com",
            password: "123456",
            createdAt: "2026-02-08T14:20:00.000Z"
        },
        {
            id: 1708000004,
            name: "Andi Wijaya",
            email: "andi@gmail.com",
            password: "123456",
            createdAt: "2026-02-10T09:15:00.000Z"
        },
        {
            id: 1708000005,
            name: "Dewi Lestari",
            email: "dewi@gmail.com",
            password: "123456",
            createdAt: "2026-02-11T16:45:00.000Z"
        }
    ];

    // ========================
    // DUMMY ORDERS
    // ========================
    const dummyOrders = [
        {
            id: 1708100001,
            userId: 1708000002,
            items: [
                { id: 1, title: "Cisco Router 2901", price: 2500000, quantity: 1 },
                { id: 10, title: "Crimping Tool Kit", price: 250000, quantity: 2 }
            ],
            customerInfo: {
                name: "Budi Santoso",
                phone: "081234567890",
                email: "budi@gmail.com",
                address: "Jl. Teknik No. 45, RT 05/RW 03, Kelurahan Sudimara",
                city: "Jakarta Selatan",
                postal: "12240"
            },
            payment: "transfer",
            total: 3000000,
            status: "completed",
            createdAt: "2026-02-06T11:30:00.000Z"
        },
        {
            id: 1708100002,
            userId: 1708000003,
            items: [
                { id: 4, title: "Lenovo ThinkPad T440", price: 3500000, quantity: 1 }
            ],
            customerInfo: {
                name: "Siti Nurhaliza",
                phone: "082345678901",
                email: "siti@gmail.com",
                address: "Jl. Mawar Merah No. 12, RT 02/RW 05",
                city: "Bandung",
                postal: "40123"
            },
            payment: "ewallet",
            total: 3500000,
            status: "pending",
            createdAt: "2026-02-09T15:20:00.000Z"
        },
        {
            id: 1708100003,
            userId: 1708000002,
            items: [
                { id: 9, title: "Cisco Switch 2960", price: 1800000, quantity: 1 },
                { id: 11, title: "UTP Cable Cat6 100m", price: 450000, quantity: 3 }
            ],
            customerInfo: {
                name: "Budi Santoso",
                phone: "081234567890",
                email: "budi@gmail.com",
                address: "Jl. Teknik No. 45, RT 05/RW 03, Kelurahan Sudimara",
                city: "Jakarta Selatan",
                postal: "12240"
            },
            payment: "cod",
            total: 3150000,
            status: "pending",
            createdAt: "2026-02-12T09:45:00.000Z"
        },
        {
            id: 1708100004,
            userId: 1708000004,
            items: [
                { id: 7, title: "PC Rakitan Core i5", price: 5500000, quantity: 1 },
                { id: 12, title: "Patch Panel 24 Port", price: 350000, quantity: 1 }
            ],
            customerInfo: {
                name: "Andi Wijaya",
                phone: "083456789012",
                email: "andi@gmail.com",
                address: "Jl. Veteran No. 88, RT 01/RW 02",
                city: "Surabaya",
                postal: "60175"
            },
            payment: "transfer",
            total: 5850000,
            status: "completed",
            createdAt: "2026-02-11T13:00:00.000Z"
        }
    ];

    // ========================
    // SAVE TO LOCALSTORAGE
    // ========================

    // Save users
    localStorage.setItem('tkj_users', JSON.stringify(dummyUsers));
    console.log('✅ Users data initialized:', dummyUsers.length, 'users');

    // Save orders
    localStorage.setItem('tkj_orders', JSON.stringify(dummyOrders));
    console.log('✅ Orders data initialized:', dummyOrders.length, 'orders');

    // Don't auto-login, let user choose
    localStorage.removeItem('tkj_current_user');
    console.log('✅ No auto-login set');

    console.log('\n🎉 Database initialization complete!');
    console.log('\n📋 Available Login Credentials:');
    console.log('================================');
    dummyUsers.forEach((user, index) => {
        console.log(`${index + 1}. Email: ${user.email}`);
        console.log(`   Password: ${user.password}`);
        console.log(`   Name: ${user.name}`);
        console.log('');
    });
    console.log('================================');
    console.log('\n💡 Tip: Gunakan salah satu kredensial di atas untuk login!');
    console.log('💡 Refresh halaman untuk mulai menggunakan database baru.\n');

    // Display alert to user
    alert('Database berhasil diinisialisasi!\n\nSilakan refresh halaman dan login dengan salah satu akun:\n\n1. admin@tkjsecond.com / admin123\n2. budi@gmail.com / 123456\n3. siti@gmail.com / 123456\n4. andi@gmail.com / 123456\n5. dewi@gmail.com / 123456');
})();
