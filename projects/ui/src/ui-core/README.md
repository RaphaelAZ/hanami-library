# UI Library – Angular 20

## ButtonComponent

Bouton standalone réutilisable.

### Inputs
- label (string, requis)
- variant: 'primary' | 'secondary'
- disabled: boolean

### Output
- clicked

### Utilisation
```html
<ui-button
  label="Valider"
  variant="primary"
  (clicked)="onSubmit()"
/>
