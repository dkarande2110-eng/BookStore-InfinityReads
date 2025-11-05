document.addEventListener("DOMContentLoaded", function () {

    // ===== Book Class =====
    class Book {
        constructor(title, price, imgSrc, genre) {
            this.title = title;
            this.price = price;
            this.imgSrc = imgSrc;
            this.genre = genre;
        }
    }

    // ===== Library =====
    const library = [
        new Book("1984", 9.99, "fiction1.jpg", "Fiction"),
        new Book("To Kill a Mockingbird", 12.99, "fiction2.jpg", "Fiction"),
        new Book("The Great Gatsby", 14.99, "fiction3.jpg", "Fiction"),
        new Book("Harry Potter and the Sorcerer’s Stone", 19.99, "fiction4.jpg", "Fiction"),

        new Book("The Hound of the Baskervilles", 10.99, "mystery1.jpg", "Mystery"),
        new Book("The Silent Patient", 13.99, "mystery2.jpg", "Mystery"),
        new Book("In the Woods", 8.99, "mystery3.jpg", "Mystery"),
        new Book("And Then There Were None", 11.99, "mystery4.jpg", "Mystery"),

        new Book("Brave New World", 11.99, "scifi1.jpg", "Science Fiction"),
        new Book("The Time Machine", 9.99, "scifi2.jpg", "Science Fiction"),
        new Book("Snow Crash", 14.99, "scifi3.jpg", "Science Fiction"),
        new Book("Ender’s Game", 10.99, "scifi4.jpg", "Science Fiction"),

        new Book("India After Gandhi", 12.99, "history1.jpg", "History"),
        new Book("The Anarchy", 15.99, "history2.jpg", "History"),
        new Book("The Wonder That Was India", 13.49, "history3.jpg", "History"),
        new Book("The Argumentative Indian", 16.99, "history4.jpg", "History"),

        new Book("The Da Vinci Code", 10.99, "thriller1.jpg", "Thriller"),
        new Book("The Silence of the Lambs", 9.99, "thriller2.jpg", "Thriller"),
        new Book("Shutter Island", 12.49, "thriller3.jpg", "Thriller"),
        new Book("The Bourne Identity", 14.49, "thriller4.jpg", "Thriller")
    ];

    // ===== Favorites =====
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    function updateFavorites() {
        localStorage.setItem("favorites", JSON.stringify(favorites));
        localStorage.setItem("cart", JSON.stringify(favorites)); // sync with cart
    }

    // ===== Render Books =====
    function renderBooks(books) {
        const bookList = document.getElementById("book-list");
        bookList.innerHTML = "";

        // Get unique genres
        const genres = [...new Set(books.map(b => b.genre))];

        genres.forEach(genre => {
            const genreDiv = document.createElement("div");
            genreDiv.classList.add("genre");
            genreDiv.innerHTML = `<h3>${genre}</h3>`;

            const sectionDiv = document.createElement("div");
            sectionDiv.classList.add("book-section");

            books.filter(b => b.genre === genre).forEach(book => {
                const bookDiv = document.createElement("div");
                bookDiv.classList.add("book");
                bookDiv.innerHTML = `
                    <img src="${book.imgSrc}" alt="${book.title}">
                    <p><strong>${book.title}</strong><br>Price: $${book.price.toFixed(2)}</p>
                    <button class="favorite-btn">♡</button>
                `;
                sectionDiv.appendChild(bookDiv);

                const favBtn = bookDiv.querySelector(".favorite-btn");
                favBtn.addEventListener("click", () => toggleFavorite(book, favBtn));
                if (favorites.some(f => f.title === book.title)) favBtn.innerHTML = "❤️";
            });

            genreDiv.appendChild(sectionDiv);
            bookList.appendChild(genreDiv);
        });
    }

    // ===== Toggle Favorite =====
    function toggleFavorite(book, button) {
        const index = favorites.findIndex(f => f.title === book.title);
        if (index === -1) {
            favorites.push(book);
            button.innerHTML = "❤️";
        } else {
            favorites.splice(index, 1);
            button.innerHTML = "♡";
        }
        updateFavorites();
        renderCartTotal();
    }

    // ===== Random Book =====
    function showRandomBook() {
        const randomBook = library[Math.floor(Math.random() * library.length)];
        document.getElementById("random-book").textContent = `Book of the Day: ${randomBook.title}`;
    }

    // ===== Search =====
    document.getElementById("search").addEventListener("input", function () {
        const query = this.value.toLowerCase();
        const filtered = library.filter(b => b.title.toLowerCase().includes(query));
        renderBooks(filtered);
    });

    // ===== Genre Filter =====
    document.getElementById("genreSelect").addEventListener("change", function () {
        const genre = this.value;
        const filtered = genre === "All" ? library : library.filter(b => b.genre === genre);
        renderBooks(filtered);
    });

    // ===== Sort by Price =====
    let ascending = true;
    const sortBtn = document.getElementById("sortPriceBtn");
    sortBtn.addEventListener("click", () => {
        const sorted = [...library].sort((a,b)=> ascending ? a.price-b.price : b.price-a.price);
        ascending = !ascending;
        sortBtn.textContent = ascending ? "Sort by Price ↑" : "Sort by Price ↓";
        const currentGenre = document.getElementById("genreSelect").value;
        const filtered = currentGenre === "All" ? sorted : sorted.filter(b => b.genre === currentGenre);
        renderBooks(filtered);
    });

    // ===== Cart Total =====
    function renderCartTotal() {
        const total = favorites.reduce((sum, b) => sum + b.price, 0);
        document.getElementById("totalPrice").textContent = total.toFixed(2);
    }

    document.getElementById("clearCartBtn").addEventListener("click", () => {
        favorites = [];
        updateFavorites();
        renderBooks(library);
        renderCartTotal();
    });

    // ===== Initial Render =====
    renderBooks(library);
    showRandomBook();
    renderCartTotal();

});
