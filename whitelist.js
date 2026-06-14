document.getElementById('whitelistForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    // Récupérer les données du formulaire
    const formData = {
        username: document.getElementById('username').value,
        email: document.getElementById('email').value,
        discord: document.getElementById('discord').value,
        age: document.getElementById('age').value,
        presentation: document.getElementById('presentation').value,
        experience: document.getElementById('experience').value,
        timestamp: new Date().toISOString()
    };

    // Optionnel : Vous pouvez envoyer les données à un serveur backend
    // Pour l'instant, on va simplement afficher le message de succès
    console.log('Formulaire soumis:', formData);

    // Cacher le formulaire et montrer le message de succès
    document.querySelector('.whitelist-form').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';

    // Réinitialiser le formulaire
    this.reset();

    // Optionnel : Afficher une notification
    alert('Merci ! Votre candidature a été reçue. Vous recevrez une réponse sur Discord.');
});

// Validation du pseudo Minecraft (au moins 3 caractères)
document.getElementById('username').addEventListener('blur', function() {
    if (this.value.length < 3) {
        alert('Le pseudo Minecraft doit contenir au moins 3 caractères');
    }
});

// Validation de l'âge
document.getElementById('age').addEventListener('change', function() {
    if (this.value < 13) {
        alert('Vous devez avoir au moins 13 ans pour jouer sur ce serveur');
        this.value = '';
    }
});