(function () {
    "use strict";

    var STORAGE_KEY = "tabibiDoctors";
    var VERSION_KEY = "tabibiDoctorsVersion";

    // غيّر الرقم ده كل ما تضيف أو تعدل أطباء في القائمة تحت،
    // وكل متصفح هيضيف الأطباء الجداد تلقائياً أول ما يفتح الموقع.
    var DATA_VERSION = 2;

    var defaultDoctors = [
        {
            id: "ahmed",
            name: "د. أحمد محمد",
            specialty: "أمراض القلب",
            address: "القاهرة - مصر",
            price: 300,
            rating: 4.9,
            time: "من 4 مساءً إلى 10 مساءً",
            avatar: "👨‍⚕️"
        },
        {
            id: "sara",
            name: "د. سارة محمود",
            specialty: "طب الأسنان",
            address: "القاهرة - مصر",
            price: 250,
            rating: 4.8,
            time: "من 3 مساءً إلى 9 مساءً",
            avatar: "👩‍⚕️"
        },
        {
            id: "mohamed",
            name: "د. محمد علي",
            specialty: "العظام",
            address: "القاهرة - مصر",
            price: 200,
            rating: 4.7,
            time: "من 5 مساءً إلى 11 مساءً",
            avatar: "👨‍⚕️"
        },
        {
            id: "nora",
            name: "د. نورا حسن",
            specialty: "الجلدية والتجميل",
            address: "الجيزة - مصر",
            price: 280,
            rating: 4.8,
            time: "من 2 مساءً إلى 8 مساءً",
            avatar: "👩‍⚕️"
        },
        {
            id: "youssef",
            name: "د. يوسف إبراهيم",
            specialty: "طب الأطفال",
            address: "الإسكندرية - مصر",
            price: 220,
            rating: 4.9,
            time: "من 10 صباحاً إلى 4 مساءً",
            avatar: "👨‍⚕️"
        },
        {
            id: "mona",
            name: "د. منى خالد",
            specialty: "طب العيون",
            address: "القاهرة - مصر",
            price: 260,
            rating: 4.7,
            time: "من 4 مساءً إلى 9 مساءً",
            avatar: "👩‍⚕️"
        }
    ];

    function isValidDoctor(item) {
        return item && typeof item === "object" && item.id && item.name;
    }

    function readStored() {
        try {
            var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return Array.isArray(data) ? data.filter(isValidDoctor) : [];
        } catch (error) {
            return [];
        }
    }

    function readVersion() {
        try {
            return Number(localStorage.getItem(VERSION_KEY)) || 0;
        } catch (error) {
            return 0;
        }
    }

    function seedDoctors() {
        var stored = readStored();

        // البيانات سليمة ومحدثة، مفيش داعي نعمل حاجة
        if (stored.length > 0 && readVersion() >= DATA_VERSION) return;

        // ندمج: نحتفظ بالأطباء الموجودين (وأي أطباء أضافهم الأدمن)
        // ونضيف الأطباء الافتراضيين اللي مش موجودين بنفس الـ id
        var existingIds = {};
        stored.forEach(function (d) { existingIds[String(d.id)] = true; });

        var merged = stored.slice();
        defaultDoctors.forEach(function (d) {
            if (!existingIds[String(d.id)]) merged.push(d);
        });

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            localStorage.setItem(VERSION_KEY, String(DATA_VERSION));
        } catch (error) {
            console.warn("تعذر حفظ بيانات الأطباء في المتصفح:", error);
        }
    }

    seedDoctors();
})();
