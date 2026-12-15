
const { createApp } = Vue;

createApp({
    data() {
        return {
            darkMode: localStorage.getItem("clem-theme") === "dark",
            visitorCount: 0,
            activeFilter: "All",
            selectedPhoto: null,
            guestName: "",
            guestMessage: "",
            guestbook: [],
            year: new Date().getFullYear(),

            filters: [
                "All",
                "Butterflies",
                "People",
                "Cosplay",
                "Cats"
            ],

            sparkles: [],

            photos: [
                {
                    title: "Butterflies",
                    emoji: "🦋",
                    category: "Butterflies",
                    src: "image (11).jpeg"                
                },
                {
                    title: "My BFF Liz",
                    emoji: "🌸",
                    category: "People",
                    src: "liz.jpeg"
                },
                {
                    title: "Reze Arc",
                    emoji: "💻",
                    category: "Cosplay",
                    src: "image (9).jpeg"
                },
                {
                    title: "My kitten Vani",
                    emoji: "🐱",
                    category: "Cats",
                    src: "vani.jpeg"
                },
                {
                    title: "Fem Draco cosplay",
                    emoji: "🎮",
                    category: "Cosplay",
                    src: "draco.jpeg"
                },
                {
                    title: "My cat Patches",
                    emoji: "🐾",
                    category: "Cats",
                    src: "image (6).jpeg"
                }
            ]
        };
    },

    computed: {
        filteredPhotos() {
            if (this.activeFilter === "All") {
                return this.photos;
            }

            return this.photos.filter(photo =>
                photo.category === this.activeFilter
            );
        }
    },

    methods: {
        toggleTheme() {
            this.darkMode = !this.darkMode;

            document.body.classList.toggle(
                "dark",
                this.darkMode
            );

            localStorage.setItem(
                "clem-theme",
                this.darkMode ? "dark" : "light"
            );
        },

        addGuest() {
            const entry = {
                id: Date.now(),
                name: this.guestName,
                message: this.guestMessage,
                date: new Date().toLocaleDateString()
            };

            this.guestbook.unshift(entry);

            localStorage.setItem(
                "clem-guestbook",
                JSON.stringify(this.guestbook)
            );

            this.guestName = "";
            this.guestMessage = "";
        },

        makeSparkles() {
            const symbols = ["✧", "♡", "✿", "⋆"];

            this.sparkles = Array.from(
                { length: 12 },
                (_, index) => ({
                    id: index,
                    symbol: symbols[index % symbols.length],
                    style: {
                        left: Math.random() * 100 + "%",
                        bottom: "-30px",
                        fontSize: 12 + Math.random() * 13 + "px",
                        animationDelay: Math.random() * 7 + "s",
                        animationDuration: 5 + Math.random() * 5 + "s"
                    }
                })
            );
        }
    },

    mounted() {
        document.body.classList.toggle(
            "dark",
            this.darkMode
        );

        this.visitorCount =
            Number(localStorage.getItem("clem-visits") || 0) + 1;

        localStorage.setItem(
            "clem-visits",
            this.visitorCount
        );

        try {
            this.guestbook = JSON.parse(
                localStorage.getItem("clem-guestbook") || "[]"
            );
        } catch {
            this.guestbook = [];
        }

        this.makeSparkles();
    }
}).mount("#app");
