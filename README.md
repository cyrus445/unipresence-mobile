```markdown
# 📱 UniPrésence — Mobile (Espace Étudiant)

Institut Supérieur Saint Paul de Tarse (ISSPT) — Application de gestion de présence biométrique.

---

## 🗺️ Endpoints API utilisés

**Base URL :** `http://10.0.2.2:5000/api/v1`

| Écran | Méthode | Endpoint | Description |
|---|---|---|---|
| Login | `POST` | `/auth/login` | Connexion avec matricule + mot de passe |
| Login | `POST` | `/auth/logout` | Déconnexion de l'étudiant |
| Schedule | `GET` | `/schedule/weekly?filiere=&annee=` | Chargement des cours de la semaine |
| FaceRecognition | `POST` | `/presence/face-verify` | Vérification faciale (arrivée ou départ) |
| Fingerprint | `POST` | `/presence/fingerprint-verify` | Vérification empreinte + validation finale |
| *(interne)* | `POST` | `/presence/confirm-arrival` | Confirmation complète d'arrivée (atomique) |
| *(interne)* | `POST` | `/presence/confirm-departure` | Confirmation complète de départ (atomique) |

---

## 📁 Structure du projet

```
unipresence-mobile/
├── assets/
│   └── logo.png
├── config/
│   ├── api.config.js       # Base URL et headers globaux
│   └── colors.js           # Charte graphique ISSPT
├── services/
│   ├── authService.js      # Appels API authentification
│   ├── scheduleService.js  # Appels API planning
│   └── presenceService.js  # Appels API présence biométrique
├── store/
│   ├── authStore.js        # État auth (token, student) — Zustand + AsyncStorage
│   ├── scheduleStore.js    # État planning hebdomadaire
│   └── presenceStore.js    # État session de confirmation de présence
├── screens/
│   ├── LoginScreen.js          # Écran 1 — Connexion (matricule + mot de passe)
│   ├── ScheduleScreen.js       # Écran 2 — Planning semaine + boutons confirmation
│   ├── FaceRecognitionScreen.js # Écran 3 — Reconnaissance faciale
│   └── FingerprintScreen.js    # Écran 4 — Empreinte digitale
└── navigation/
    └── AppNavigator.js     # Stack Navigator (Login → Schedule → Face → Fingerprint)
```

---

## 📲 Flux de navigation

```
LoginScreen
    └──▶ ScheduleScreen
              ├──▶ [Bouton "Confirmer mon arrivée"]  ──▶ FaceRecognitionScreen ──▶ FingerprintScreen ──▶ ScheduleScreen
              └──▶ [Bouton "Confirmer mon départ"]   ──▶ FaceRecognitionScreen ──▶ FingerprintScreen ──▶ ScheduleScreen
```

---

## ⚙️ Installation

```bash
# 1. Installer toutes les dépendances
npm install @react-navigation/native @react-navigation/native-stack \
  react-native-screens react-native-safe-area-context \
  zustand @react-native-async-storage/async-storage \
  react-native-vision-camera \
  react-native-fs \
  react-native-biometrics

# 2. Lancer sur Android (émulateur)
npx react-native run-android
```

---

## 📦 Dépendances principales

| Package | Usage |
|---|---|
| `@react-navigation/native` | Navigation entre écrans |
| `zustand` | Gestion d'état global |
| `@react-native-async-storage/async-storage` | Persistance du token |
| `react-native-vision-camera` | Caméra frontale (reconnaissance faciale) |
| `react-native-fs` | Lecture photo en base64 |
| `react-native-biometrics` | Capteur d'empreinte digitale |

---

## 🎨 Charte graphique

| Rôle | Couleur | Hex |
|---|---|---|
| Fond principal | Bleu marine | `#0A1628` |
| Accent / boutons | Or ISSPT | `#C9960C` |
| Texte principal | Blanc | `#FFFFFF` |
| Succès | Vert | `#2ECC71` |
| Erreur | Rouge | `#E74C3C` |

---

## 🔐 Authentification

- Le token JWT reçu à la connexion est stocké dans `AsyncStorage` via `authStore`.
- Il est injecté automatiquement dans le header `Authorization: Bearer <token>` de chaque requête API.
- La déconnexion supprime le token et redirige vers `LoginScreen`.

---

## ✅ Logique de confirmation de présence

1. L'étudiant voit son planning hebdomadaire groupé par jour.
2. **Bouton "Confirmer mon arrivée"** : visible uniquement si le cours est en cours ET que le statut est vide.
3. **Bouton "Confirmer mon départ"** : visible uniquement si le cours est terminé ET que le statut est `au_cours`.
4. Chaque bouton disparaît automatiquement après usage (statut mis à jour dans le store).
5. La confirmation se fait en **2 étapes biométriques** :
   - Étape 1 — Reconnaissance faciale (`FaceRecognitionScreen`)
   - Étape 2 — Empreinte digitale (`FingerprintScreen`)

---

*© ISSPT — UniPrésence v1.0*
```