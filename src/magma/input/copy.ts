import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A text field with optional label, description, icons, clear button and counter. Calm: 150ms transitions and a 240ms floating label.',
    seoTitle: 'Magma Input — text field configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Text Input: sizes, states, icons, clear button and character counter.',
    label: 'Email address', placeholder: 'you@example.com', hint: 'Enter your preferred email address.', invalid: 'Enter a valid email address.', verified: 'Email address verified.',
    clear: 'Clear text', copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    sections: { appearance: 'Appearance' },
    fields: { size: 'Size', state: 'State', label: 'Label', labelMode: 'Label position', description: 'Description', leading: 'Leading icon', trailing: 'Trailing icon', clearable: 'Clear button', counter: 'Character counter', disabled: 'Disabled', readOnly: 'Read only', accent: 'Magma accent' },
    labelModeNames: { static: 'Static', floating: 'Floating' },
    stateNames: { default: 'Default', error: 'Error', success: 'Success' },
    states: {
      title: 'States', desc: 'Every state, live: type in them, hover them, tab through them.',
      items: {
        default: ['Default', 'Enter text...'], filled: ['Filled', 'Alex Salmerón'], error: ['Error', 'Invalid email address.'], success: ['Success', 'Email verified.'],
        disabled: ['Disabled', 'Unavailable'], readOnly: ['Read only', 'Alex Salmerón'],
      },
    },
    form: {
      title: 'Personal information', name: 'Full name', namePh: 'Enter your name', email: 'Email address', emailPh: 'you@example.com',
      username: 'Username', usernamePh: 'Choose a username', usernameHelp: 'This will appear on your public profile.',
    },
  },
  es: {
    lede: 'Un campo de texto con label, descripción, iconos, botón de borrar y contador opcionales. Sereno: transiciones de 150ms y label flotante de 240ms.',
    seoTitle: 'Magma Input — configurador de campo de texto · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Text Input de Magma: tamaños, estados, iconos, botón de borrar y contador de caracteres.',
    label: 'Correo electrónico', placeholder: 'tu@ejemplo.com', hint: 'Escribe tu correo electrónico preferido.', invalid: 'Escribe un correo electrónico válido.', verified: 'Correo electrónico verificado.',
    clear: 'Borrar texto', copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    sections: { appearance: 'Apariencia' },
    fields: { size: 'Tamaño', state: 'Estado', label: 'Label', labelMode: 'Posición del label', description: 'Descripción', leading: 'Icono inicial', trailing: 'Icono final', clearable: 'Botón de borrar', counter: 'Contador de caracteres', disabled: 'Deshabilitado', readOnly: 'Solo lectura', accent: 'Acento Magma' },
    labelModeNames: { static: 'Fijo', floating: 'Flotante' },
    stateNames: { default: 'Por defecto', error: 'Error', success: 'Éxito' },
    states: {
      title: 'Estados', desc: 'Todos los estados, en vivo: escribe, pasa el cursor, navega con el tabulador.',
      items: {
        default: ['Por defecto', 'Escribe algo...'], filled: ['Relleno', 'Alex Salmerón'], error: ['Error', 'Correo electrónico no válido.'], success: ['Éxito', 'Correo verificado.'],
        disabled: ['Deshabilitado', 'No disponible'], readOnly: ['Solo lectura', 'Alex Salmerón'],
      },
    },
    form: {
      title: 'Información personal', name: 'Nombre completo', namePh: 'Escribe tu nombre', email: 'Correo electrónico', emailPh: 'tu@ejemplo.com',
      username: 'Nombre de usuario', usernamePh: 'Elige un nombre de usuario', usernameHelp: 'Aparecerá en tu perfil público.',
    },
  },
} as const

export const inputText = (language: Language) => copy[language]
