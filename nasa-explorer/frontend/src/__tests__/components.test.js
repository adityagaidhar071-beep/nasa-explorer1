import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LoadingState, ErrorState, EmptyState } from '../components/StateComponents';
import Navbar from '../components/Navbar';

describe('StateComponents', () => {
  it('renders LoadingState with default message', () => {
    render(<LoadingState />);
    expect(screen.getByText(/Loading data from NASA/i)).toBeInTheDocument();
  });

  it('renders LoadingState with custom message', () => {
    render(<LoadingState message="Fetching Mars photos..." />);
    expect(screen.getByText('Fetching Mars photos...')).toBeInTheDocument();
  });

  it('renders ErrorState with message', () => {
    render(<ErrorState message="Something went wrong" />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders ErrorState with retry button', () => {
    const onRetry = jest.fn();
    render(<ErrorState message="Error" onRetry={onRetry} />);
    const btn = screen.getByText(/Try Again/i);
    expect(btn).toBeInTheDocument();
    btn.click();
    expect(onRetry).toHaveBeenCalled();
  });

  it('renders EmptyState with default message', () => {
    render(<EmptyState />);
    expect(screen.getByText(/No data found/i)).toBeInTheDocument();
  });

  it('renders EmptyState with custom message and icon', () => {
    render(<EmptyState message="No asteroids found" icon="☄️" />);
    expect(screen.getByText('No asteroids found')).toBeInTheDocument();
  });
});

describe('Navbar', () => {
  it('renders CosmosX logo', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText(/COSMOS/i)).toBeInTheDocument();
  });

  it('renders nav links', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText('APOD')).toBeInTheDocument();
    expect(screen.getByText('Mars')).toBeInTheDocument();
    expect(screen.getByText('Asteroids')).toBeInTheDocument();
    expect(screen.getByText('Earth')).toBeInTheDocument();
  });
});
