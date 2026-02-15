import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';
import { HeroUIProvider } from '@heroui/react';

describe('App', () => {
  it('renders web admin portal button', () => {
    render(
      <HeroUIProvider>
        <App />
      </HeroUIProvider>
    );
    expect(screen.getByText(/Web Admin Portal/i)).toBeInTheDocument();
  });
});
