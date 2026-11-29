import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { themes, defaultTheme } from '@config';

// The chosen colour version is stored here and re-applied before first paint by gatsby-ssr.js.
export const THEME_STORAGE_KEY = 'theme';
const THEME_EVENT = 'themechange';

const StyledSwitcher = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;

  button {
    width: 15px;
    height: 15px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background-color: var(--swatch);
    cursor: pointer;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      outline: 0;
      transform: scale(1.25);
    }

    &[aria-pressed='true'] {
      box-shadow: 0 0 0 2px var(--navy), 0 0 0 4px var(--swatch);
    }
  }
`;

const readTheme = () =>
  (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) ||
  defaultTheme;

const ThemeSwitcher = () => {
  const [active, setActive] = useState(defaultTheme);

  useEffect(() => {
    setActive(readTheme());

    // The switcher is rendered twice (top bar and mobile menu), so keep both in step.
    const onChange = () => setActive(readTheme());
    window.addEventListener(THEME_EVENT, onChange);
    return () => window.removeEventListener(THEME_EVENT, onChange);
  }, []);

  const choose = id => {
    document.documentElement.setAttribute('data-theme', id);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch (e) {
      // Private browsing can block storage; the choice then lasts for this visit only.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <StyledSwitcher role="group" aria-label="Colour theme">
      {themes.map(({ id, label, swatch }) => (
        <button
          key={id}
          type="button"
          title={label}
          aria-label={`${label} colours`}
          aria-pressed={active === id}
          style={{ '--swatch': swatch }}
          onClick={() => choose(id)}
        />
      ))}
    </StyledSwitcher>
  );
};

export default ThemeSwitcher;
