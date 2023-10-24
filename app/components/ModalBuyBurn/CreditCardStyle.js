export default {
  '.input-container': {
    borderColor: 'rgb(var(--pnft-dropdown-background))',
    borderRadius: '6px',
  },
  '.input-container.is-focus': {
    borderColor: 'rgb(var(--pnft-highlight))',
  },
  '.input-container.is-error': {
    borderColor: '#ff1600',
  },
  '.message-text': {
    color: 'rgba(var(--pnft-text), 0.5)',
  },
  '.message-icon': {
    color: 'rgba(var(--pnft-text), 0.5)',
  },
  '.message-text.is-error': {
    color: '#ff1600',
  },
  '.message-icon.is-error': {
    color: '#ff1600',
  },
  input: {
    backgroundColor: 'rgb(var(--pnft-dropdown-background))',
    color: 'rgb(var(--pnft-background))',
    fontFamily: 'helvetica neue, sans-serif',
  },
  'input::placeholder': {
    color: 'rgba(var(--pnft-text), 0.5)',
  },
  'input.is-error': {
    color: '#ff1600',
  },
};
