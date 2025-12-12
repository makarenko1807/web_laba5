const btn = document.getElementById("loadBtn");
const gallery = document.getElementById("gallery");
const loading = document.getElementById("loading");

async function loadDogs() {
    loading.style.display = "block";
    btn.disabled = true;
    gallery.innerHTML = "";

    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random/6");

        if (!response.ok) {
            throw new Error("Помилка сервера: " + response.status);
        }

        const data = await response.json();
        const images = data.message;

        images.forEach(url => {
            const img = document.createElement("img");
            img.src = url;
            gallery.appendChild(img);
        });

    } catch (error) {
        gallery.innerHTML = `<p style="color: red;">Помилка: ${error.message}</p>`;
    } finally {
        loading.style.display = "none";
        btn.disabled = false;
    }
}

btn.addEventListener("click", loadDogs);

// автоматичне завантаження при відкритті сторінки
loadDogs();
