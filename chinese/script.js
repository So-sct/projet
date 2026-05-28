// Données des lieux (Tu peux ajouter tes propres liens d'images ici)
const placesData = {
    eiffel: {
        title: "La Tour Eiffel",
        photos: ["https://s.francaisfacile.rfi.fr/media/display/b5f7677a-6368-11ee-a106-005056bfb2b6/w:1280/p:1x1/Tour-Eiffel.jpg", "https://upload.wikimedia.org/wikipedia/commons/6/63/La_tour_Eiffel_vue_de_l%27int%C3%A9rieur_-_panoramio.jpg"]
    },
    louvre: {
        title: "Le Musée du Louvre",
        photos: ["https://via.placeholder.com/400x250?text=Louvre+1"]
    }
};

function openModal(placeKey) {
    const data = placesData[placeKey];
    if (!data) return;

    // Remplir le titre
    document.getElementById('modal-title').innerText = data.title;

    // Remplir les photos
    const gallery = document.getElementById('modal-photos');
    gallery.innerHTML = ''; // On vide les anciennes photos
    
    data.photos.forEach(photoUrl => {
        const img = document.createElement('img');
        img.src = photoUrl;
        gallery.appendChild(img);
    });

    // Afficher la modale
    document.getElementById('myModal').style.display = "block";
}

function closeModal() {
    document.getElementById('myModal').style.display = "none";
}

// Fermer si on clique en dehors de la boîte blanche
window.onclick = function(event) {
    const modal = document.getElementById('myModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}