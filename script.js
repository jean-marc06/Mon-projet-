// ===============================
// Récupération des éléments HTML
// ===============================

const imageInput = document.getElementById("imageInput");

const topText = document.getElementById("topText");

const bottomText = document.getElementById("bottomText");

const canvas = document.getElementById("memeCanvas");

const ctx = canvas.getContext("2d");

const downloadBtn = document.getElementById("downloadBtn");

const gallery = document.getElementById("gallery");

// Boutons réseaux sociaux

const facebookBtn = document.getElementById("facebookBtn");

const twitterBtn = document.getElementById("twitterBtn");

const whatsappBtn = document.getElementById("whatsappBtn");

const telegramBtn = document.getElementById("telegramBtn");

// ===============================
// Création image
// ===============================

const image = new Image();

// ===============================
// Upload image
// ===============================

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) return;

    // Conversion fichier -> URL

    const imageURL = URL.createObjectURL(file);

    image.src = imageURL;
});

// ===============================
// Quand image chargée
// ===============================

image.onload = function () {

    // Taille du canvas

    canvas.width = image.width;

    canvas.height = image.height;

    drawMeme();
};

// ===============================
// Mise à jour texte en temps réel
// ===============================

topText.addEventListener("input", drawMeme);

bottomText.addEventListener("input", drawMeme);

// ===============================
// Fonction principale
// ===============================

function drawMeme() {

    // Effacer canvas

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dessiner image

    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    // Style texte

    ctx.fillStyle = "white";

    ctx.strokeStyle = "black";

    ctx.lineWidth = 3;

    ctx.font = "40px Arial";

    ctx.textAlign = "center";

    // Texte haut

    ctx.fillText(
        topText.value,
        canvas.width / 2,
        50
    );

    ctx.strokeText(
        topText.value,
        canvas.width / 2,
        50
    );

    // Texte bas

    ctx.fillText(
        bottomText.value,
        canvas.width / 2,
        canvas.height - 20
    );

    ctx.strokeText(
        bottomText.value,
        canvas.width / 2,
        canvas.height - 20
    );
}

// ===============================
// Télécharger le mème
// ===============================

downloadBtn.addEventListener("click", function () {

    const link = document.createElement("a");

    link.download = "mon-meme.png";

    link.href = canvas.toDataURL();

    link.click();

    // Ajouter galerie

    saveToGallery();
});

// ===============================
// Galerie
// ===============================

function saveToGallery() {

    const memeImage = document.createElement("img");

    memeImage.src = canvas.toDataURL();

    gallery.prepend(memeImage);
}

// ===============================
// Téléchargement auto avant partage
// ===============================

function downloadMeme() {

    const link = document.createElement("a");

    link.download = "mon-meme.png";

    link.href = canvas.toDataURL();

    link.click();
}

// ===============================
// Facebook
// ===============================

facebookBtn.addEventListener("click", function () {

    downloadMeme();

    window.open(
        "https://www.facebook.com/sharer/sharer.php?u=https://example.com",
        "_blank"
    );
});

// ===============================
// Twitter / X
// ===============================

twitterBtn.addEventListener("click", function () {

    downloadMeme();

    window.open(
        "https://twitter.com/intent/tweet?text=Regarde mon mème !",
        "_blank"
    );
});

// ===============================
// WhatsApp
// ===============================

whatsappBtn.addEventListener("click", function () {

    downloadMeme();

    window.open(
        "https://wa.me/?text=Regarde le mème que j’ai créé !",
        "_blank"
    );
});

// ===============================
// Telegram
// ===============================

telegramBtn.addEventListener("click", function () {

    downloadMeme();

    window.open(
        "https://t.me/share/url?url=https://example.com&text=Mon%20mème",
        "_blank"
    );
});