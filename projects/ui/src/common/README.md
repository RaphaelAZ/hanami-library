# Dossier `common`

Ce dossier contient les ressources partagées entre tous les composants de la librairie.

## Structure

```
common/
├── types/           # Types et interfaces TypeScript globaux
│   └── index.ts
├── styles/          # Styles SCSS globaux (variables, mixins)
│   ├── _variables.scss
│   ├── _mixins.scss
│   └── index.scss
└── index.ts         # Point d'entrée pour les exports
```

## Utilisation

### Types et interfaces

```typescript
import { Size, Variant, BaseComponentProps } from '@ui-library/common';
```

### Styles

Dans vos fichiers `.scss` de composants :

```scss
@import '../../common/styles';

.my-component {
  color: $primary-color;
  padding: $spacing-md;
  @include button-base();
}
```

## Bonnes pratiques

1. **Types globaux** : Placez ici uniquement les types utilisés par plusieurs composants
2. **Types spécifiques** : Gardez les types spécifiques à un composant dans le fichier du composant
3. **Variables SCSS** : Centralisez toutes les valeurs de design (couleurs, espacements, etc.)
4. **Mixins** : Créez des mixins pour les patterns CSS récurrents

