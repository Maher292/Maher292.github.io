import { css } from 'styled-components';

// Every colour on the site comes from these variables, so a colour version is just
// another set of values. The names keep the original template's vocabulary
// (navy = background, slate = text, green = accent) even when the hue changes.
// The values on plain :root are the main (red) version; the others apply through data-theme.
const variables = css`
  :root {
    /* Main colours: warm near-black with a red accent */
    --dark-navy: #0a0606;
    --navy: #130b0c;
    --light-navy: #1f1315;
    --lightest-navy: #342124;
    --navy-shadow: rgba(6, 2, 3, 0.7);
    --nav-bg: rgba(19, 11, 12, 0.85);
    --dark-slate: #6a5558;
    --slate: #a8959a;
    --light-slate: #c7b6ba;
    --lightest-slate: #ead9dc;
    --white: #fff1f2;
    --green: #ff4d5a;
    --green-tint: rgba(255, 77, 90, 0.1);
    --pink: #f57dff;
    --blue: #57cbff;

    --font-sans: 'Inter', 'San Francisco', 'SF Pro Text', -apple-system, system-ui, 'Segoe UI',
      sans-serif;
    --font-mono: 'Fira Code', 'Fira Mono', 'Roboto Mono', Consolas, monospace;

    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 16px;
    --fz-lg: 18px;
    --fz-xl: 20px;
    --fz-xxl: 22px;
    --fz-heading: 32px;

    --border-radius: 4px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }

  /* Navy: the template's original navy with a mint accent */
  :root[data-theme='navy'] {
    --dark-navy: #020c1b;
    --navy: #0a192f;
    --light-navy: #112240;
    --lightest-navy: #233554;
    --navy-shadow: rgba(2, 12, 27, 0.7);
    --nav-bg: rgba(10, 25, 47, 0.85);
    --dark-slate: #495670;
    --slate: #8892b0;
    --light-slate: #a8b2d1;
    --lightest-slate: #ccd6f6;
    --white: #e6f1ff;
    --green: #64ffda;
    --green-tint: rgba(100, 255, 218, 0.1);
  }

  /* Midnight: near-black with a sky-blue accent */
  :root[data-theme='midnight'] {
    --dark-navy: #05070b;
    --navy: #0b0e14;
    --light-navy: #151a24;
    --lightest-navy: #232b3a;
    --navy-shadow: rgba(0, 0, 0, 0.7);
    --nav-bg: rgba(11, 14, 20, 0.85);
    --dark-slate: #4b5565;
    --slate: #8b95a7;
    --light-slate: #aeb7c7;
    --lightest-slate: #d5dbe7;
    --white: #eef2f8;
    --green: #57cbff;
    --green-tint: rgba(87, 203, 255, 0.1);
  }

  /* Plum: deep purple with a pink accent */
  :root[data-theme='plum'] {
    --dark-navy: #0d0714;
    --navy: #160d22;
    --light-navy: #221533;
    --lightest-navy: #35224d;
    --navy-shadow: rgba(8, 3, 14, 0.7);
    --nav-bg: rgba(22, 13, 34, 0.85);
    --dark-slate: #5b4d70;
    --slate: #9d8fb5;
    --light-slate: #bdb1d1;
    --lightest-slate: #ddd4ee;
    --white: #f4eeff;
    --green: #f57dff;
    --green-tint: rgba(245, 125, 255, 0.1);
  }

  /* Forest: dark green-charcoal with an amber accent */
  :root[data-theme='forest'] {
    --dark-navy: #060d0a;
    --navy: #0c1713;
    --light-navy: #14241e;
    --lightest-navy: #213a30;
    --navy-shadow: rgba(3, 9, 6, 0.7);
    --nav-bg: rgba(12, 23, 19, 0.85);
    --dark-slate: #4c6157;
    --slate: #8aa397;
    --light-slate: #adc2b8;
    --lightest-slate: #d3e3db;
    --white: #eefaf4;
    --green: #ffc857;
    --green-tint: rgba(255, 200, 87, 0.1);
  }

  /* Light: off-white page, dark text, indigo accent */
  :root[data-theme='light'] {
    --dark-navy: #e3e7ef;
    --navy: #f7f8fb;
    --light-navy: #ffffff;
    --lightest-navy: #d5dbe6;
    --navy-shadow: rgba(60, 72, 100, 0.25);
    --nav-bg: rgba(247, 248, 251, 0.85);
    --dark-slate: #a3adbd;
    --slate: #55607a;
    --light-slate: #3c465c;
    --lightest-slate: #1c2333;
    --white: #0f1522;
    --green: #3b5bdb;
    --green-tint: rgba(59, 91, 219, 0.1);
  }
`;

export default variables;
