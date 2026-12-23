# ORQ SOLUTIONS

Site vitrine en français, anglais et arabe, développé avec Next.js et TypeScript.

## Développement

Avec Node.js 22 et npm, exécutez les commandes suivantes depuis la racine du dépôt.

```sh
npm ci
npm run dev
```

Ouvrez [le site local](http://localhost:3000).

## Export statique

```sh
npm run build
```

Le dossier généré `out/` contient le site à déployer. L’hébergeur doit prendre en charge les URL sans extension HTML.

## Contenu

- Les quatre domaines d’activité sont définis dans `app/services.ts`.
- Les coordonnées sont regroupées dans `app/emails.ts`.
- Le formulaire prépare un courriel dans la messagerie du visiteur. Celui-ci doit confirmer l’envoi dans sa messagerie.
