import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A text field with optional label, description, icons, clear button and counter. Calm: only 150ms transitions.',
    seoTitle: 'Magma Input — text field configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Text Input: sizes, states, icons, clear button and character counter.',
    label: 'Email address', placeholder: 'you@example.com', hint: 'Enter your preferred email address.', invalid: 'Enter a valid email address.', verified: 'Email address verified.',
    clear: 'Clear text', copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    sections: { appearance: 'Appearance' },
    fields: { size: 'Size', state: 'State', label: 'Label', description: 'Description', leading: 'Leading icon', trailing: 'Trailing icon', clearable: 'Clear button', counter: 'Character counter', disabled: 'Disabled', readOnly: 'Read only', accent: 'Magma accent' },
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
} as const

export const inputText = (language: Language) => copy[language]
