// One dictionary per locale; nested keys are read with a dot path: t('actions.save').
// {name} placeholders are filled in only when t() / mT get values.
export const locales = {
    en: {
        greeting: 'Hello',
        welcome: 'Welcome, {name}! You have {count} new messages.',
        actions: {save: 'Save', cancel: 'Cancel'},
    },
    pl: {
        greeting: 'Cześć',
        welcome: 'Witaj, {name}! Masz {count} nowe wiadomości.',
        actions: {save: 'Zapisz', cancel: 'Anuluj'},
    },
    es: {
        greeting: 'Hola',
        welcome: '¡Bienvenido, {name}! Tienes {count} mensajes nuevos.',
        actions: {save: 'Guardar', cancel: 'Cancelar'},
    },
}
