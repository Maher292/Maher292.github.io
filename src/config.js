module.exports = {
  email: 'Maher.mohammad2666@gmail.com',

  socialMedia: [
    {
      name: 'GitHub',
      url: 'https://github.com/Maher292',
    },
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/maher-mohamad-2b4039185',
    },
  ],

  navLinks: [
    {
      name: 'About',
      url: '/#about',
    },
    {
      name: 'Experience',
      url: '/#jobs',
    },
    {
      name: 'Work',
      url: '/#projects',
    },
    {
      name: 'Contact',
      url: '/#contact',
    },
  ],

  // Used by the web manifest (browser chrome colours). Page colours live in styles/variables.js.
  colors: {
    green: '#ff4d5a',
    navy: '#130b0c',
    darkNavy: '#0a0606',
  },

  // Colour versions offered by the theme switcher. `swatch` is the dot shown in the picker.
  themes: [
    { id: 'red', label: 'Red', swatch: '#ff4d5a' },
    { id: 'navy', label: 'Navy', swatch: '#64ffda' },
    { id: 'midnight', label: 'Midnight', swatch: '#57cbff' },
    { id: 'plum', label: 'Plum', swatch: '#f57dff' },
    { id: 'forest', label: 'Forest', swatch: '#ffc857' },
    { id: 'light', label: 'Light', swatch: '#3b5bdb' },
  ],
  defaultTheme: 'red',

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
