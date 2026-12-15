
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
                    title: "My Butterfly Collection",
                    emoji: "🦋",
                    category: "Butterflies",
                    description: "A little appreciation for my favorite specimens!",
                    src: "introduction/Image%20(11).jpeg"
                },
                {
                    title: "My Friend Liz",
                    emoji: "🌸",
                    category: "People",
                    description: "A picture with my friend Liz!",
                    src: "introduction/Image%20(10).jpeg"
                },
                {
                    title: "Reze",
                    emoji: "💗",
                    category: "Cosplay",
                    description: "Reze from Chainsaw Man.",
                    src: "introduction/Image%20(9).jpeg"
                },
                {
                    title: "My Kitten Vani",
                    emoji: "🐱",
                    category: "Cats",
                    description: "Meet Vani!",
                    src: "introduction/Image%20(8).jpeg"
                },
                {
                    title: "Fem Draco Cosplay",
                    emoji: "🎀",
                    category: "Cosplay",
                    description: "My Fem Draco cosplay!",
                    src: "introduction/Image%20(7).jpeg"
                },
                {
                    title: "My Cat Patches",
                    emoji: "🐾",
                    category: "Cats",
                    description: "A little picture of Patches.",
                    src: "introduction/Image%20(6).jpeg"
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
            if (!this.guestName || !this.guestMessage) {
                return;
            }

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
                        animationDelay: Math.random() * 8 + "s",
                        animationDuration: 6 + Math.random() * 5 + "s"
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
