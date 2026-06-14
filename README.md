# 🌠 Meteorite SMP - Website

Site web officiel du serveur Minecraft **Meteorite SMP** - Un serveur Hardcore unique et exigeant.

## 📋 Informations du Serveur

- **Serveur:** Paper
- **Version:** Minecraft 1.21.1
- **Mode:** Hardcore (Une seule vie !)
- **IP:** `node1.free-node.ovh:32579`

## 🌐 Pages du Site

1. **Accueil (index.html)** - Présentation générale du serveur
2. **Règles (regles.html)** - Ensemble des règles à respecter
3. **Whitelist (whitelist.html)** - Formulaire de candidature pour rejoindre le serveur

## 🎨 Caractéristiques

- Design moderne et responsive
- Interface intuitive et facile à naviguer
- Formulaire de whitelist interactif
- Animations fluides
- Compatible mobile/desktop

## 📂 Structure des Fichiers

```
meteorite-smp-website/
├── index.html           # Page d'accueil
├── style.css            # Styles principaux
├── regles.html          # Page des règles
├── regles-style.css     # Styles des règles
├── whitelist.html       # Formulaire de whitelist
├── whitelist-style.css  # Styles du formulaire
├── whitelist.js         # Logique du formulaire
└── README.md            # Ce fichier
```

## 🚀 Déploiement

### Option 1 : GitHub Pages
1. Allez dans les paramètres du repository
2. Section "Pages"
3. Sélectionnez la branche `main` comme source
4. Votre site sera automatiquement déployé sur `https://username.github.io/meteorite-smp-website`

### Option 2 : Vercel
1. Connectez-vous à [Vercel](https://vercel.com)
2. Importez votre repository
3. Déploiement automatique à chaque push

### Option 3 : Autre hébergement
- Uploadez simplement les fichiers sur votre serveur web favori

## 🎨 Personnalisation

### Changer les couleurs
Modifiez les variables CSS dans `style.css` :
```css
:root {
    --primary-color: #1a1a2e;
    --secondary-color: #16213e;
    --accent-color: #0f3460;
    --gold: #e94560;
    /* ... */
}
```

### Modifier les infos du serveur
Éditez les valeurs dans `index.html` section "info-grid"

### Intégrer le formulaire
Pour recevoir les candidatures par email, intégrez un service comme:
- Formspree
- Netlify Forms
- EmailJS
- Votre propre backend

## 👥 Contribution

Si vous souhaitez améliorer le site, n'hésitez pas à proposer des changements !

## 📞 Contact

Pour toute question sur le serveur ou le site, rejoignez notre Discord !

---

**🌠 Bienvenue sur Meteorite SMP ! 🌠**
