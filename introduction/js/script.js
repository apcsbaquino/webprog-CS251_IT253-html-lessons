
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
                    src: "https://as-prod.asyncgw.teams.microsoft.com/v1/objects/0-jhb-d2-ba933b112f1f3ec14c53570f513c2f6f/views/imgpsh_fullsize"
                },
                {
                    title: "My BFF Liz",
                    emoji: "🌸",
                    category: "People",
                    src: "https://as-prod.asyncgw.teams.microsoft.com/v1/objects/0-jhb-d3-f1890f71d88572407fe5c579468cb894/views/imgpsh_fullsize"
                },
                {
                    title: "Reze Arc",
                    emoji: "💻",
                    category: "Cosplay",
                    src: "https://as-prod.asyncgw.teams.microsoft.com/v1/objects/0-jhb-d9-ccc10a20a0c9bf11e874a56263ee9d5c/views/imgpsh_fullsize"
                },
                {
                    title: "My kitten Vani",
                    emoji: "🐱",
                    category: "Cats",
                    src: "https://as-prod.asyncgw.teams.microsoft.com/v1/objects/0-jhb-d9-f7accd7e0baf8d59b27fa91ddb085ed4/views/imgpsh_fullsize"
                },
                {
                    title: "Fem Draco cosplay",
                    emoji: "🎮",
                    category: "Cosplay",
                    src: "https://as-prod.asyncgw.teams.microsoft.com/v1/objects/0-jhb-d12-43f02e4478baa463ca5637ac223a5d71/views/imgpsh_fullsize"
                },
                {
                    title: "My cat Patches",
                    emoji: "🐾",
                    category: "Cats",
                    src: "https://as-prod.asyncgw.teams.microsoft.com/v1/objects/0-jhb-d8-89f7f57625da47cc89d27a4cf01deb9/views/imgpsh_fullsize"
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
