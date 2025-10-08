# Configuration Google OAuth pour EsayLink

## Étapes de configuration

### 1. Créer un projet Google Cloud

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet ou sélectionnez un projet existant
3. Activez l'API Google+ (ou Google Identity)

### 2. Configurer OAuth 2.0

1. Dans le menu de navigation, allez à **APIs & Services** > **Credentials**
2. Cliquez sur **Create Credentials** > **OAuth 2.0 Client IDs**
3. Configurez l'écran de consentement OAuth si ce n'est pas déjà fait
4. Sélectionnez **Web application** comme type d'application
5. Ajoutez les URIs de redirection autorisées :
   - Pour le développement : `http://localhost:54321/auth/v1/callback`
   - Pour la production : `https://votre-projet.supabase.co/auth/v1/callback`

### 3. Récupérer les identifiants

1. Copiez le **Client ID** et le **Client Secret**
2. Ajoutez-les dans votre fichier `.env.local` :

```env
SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID=votre_client_id_google
SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET=votre_client_secret_google
```

### 4. Configurer Supabase

1. Dans votre tableau de bord Supabase, allez à **Authentication** > **Providers**
2. Activez Google OAuth
3. Entrez votre Client ID et Client Secret
4. Configurez l'URL de redirection si nécessaire

### 5. Tester l'intégration

1. Redémarrez votre serveur de développement
2. Allez sur la page de connexion ou d'inscription
3. Cliquez sur "Continuer avec Google"
4. Vérifiez que la redirection fonctionne correctement

## Notes importantes

- Les utilisateurs qui s'inscrivent via Google seront redirigés vers la page d'onboarding pour compléter leur profil
- Les utilisateurs qui se connectent via Google avec un compte existant seront redirigés vers le tableau de bord
- Assurez-vous que les domaines autorisés sont correctement configurés dans Google Cloud Console

## Dépannage

### Erreur "redirect_uri_mismatch"
- Vérifiez que l'URI de redirection dans Google Cloud Console correspond exactement à celle utilisée par Supabase

### Erreur "invalid_client"
- Vérifiez que le Client ID et Client Secret sont correctement configurés dans Supabase

### L'utilisateur n'est pas redirigé après la connexion
- Vérifiez que les URLs de redirection sont correctement configurées dans le code