import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { navbarSublists } from '../src/bento/globalHeaderData';
import Layout from '../src/components/Layout/LayoutView';

jest.mock('../src/components/ResponsiveFooter/', () => () => <div>Footer</div>);
jest.mock('../src/components/ResponsiveHeader/', () => () => <div>Header</div>);
jest.mock('../src/components/OverlayWindow/OverlayWindow', () => () => <div>Overlay</div>);
jest.mock('../src/components/ScrollButton/ScrollButtonView', () => () => <div>Scroll</div>);
jest.mock('../src/pages/landing/landingController', () => () => <div>Home Page</div>);
jest.mock('../src/pages/about/AboutView', () => () => <div>About Page</div>);
jest.mock('../src/pages/pdfReader/pdfReader', () => () => <div>PDF Reader Page</div>);
jest.mock('../src/pages/dmn/DataModelNavigator', () => () => <div>Data Model Page</div>);
jest.mock('../src/pages/error/Error', () => () => <div>Error Page</div>);
jest.mock('../src/pages/globalSearch/searchController', () => () => <div>Search Page</div>);
jest.mock('../src/pages/inventory/inventoryController', () => () => <div>Inventory Page</div>);
jest.mock('../src/pages/cart/cartController', () => () => <div>Cart Page</div>);
jest.mock('../src/pages/studies/studiesView', () => () => <div>Studies Page</div>);
jest.mock('../src/pages/studyDetail/studyDetailController', () => () => <div>Study Detail Page</div>);
jest.mock('../src/pages/CohortAnalyzer/controllers/CohortAnalyzerController', () => () => <div>Cohort Analyzer Page</div>);
jest.mock('../src/pages/userGuidePage/userGuidePageController', () => () => <div>User Guide Page</div>);

describe('About menu and announcements route', () => {
  it('keeps only About, Release Notes, and User Guide in About submenu', () => {
    const aboutSubmenu = navbarSublists.About;
    expect(aboutSubmenu.map((item) => item.name)).toEqual([
      'About',
      "CCDI FAQs",
      'Release Notes',
      'User Guide',
    ]);
    expect(aboutSubmenu.some((item) => item.link === '/announcements')).toBe(false);
  });

  it('routes /announcements to error page', () => {
    render(
      <MemoryRouter initialEntries={['/announcements']}>
        <Layout />
      </MemoryRouter>,
    );
    expect(screen.getByText('Error Page')).toBeInTheDocument();
  });

  it('keeps /about accessible', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <Layout />
      </MemoryRouter>,
    );
    expect(screen.getByText('About Page')).toBeInTheDocument();
  });

  it('keeps /release-notes-pdf accessible', () => {
    render(
      <MemoryRouter initialEntries={['/release-notes-pdf']}>
        <Layout />
      </MemoryRouter>,
    );
    expect(screen.getByText('PDF Reader Page')).toBeInTheDocument();
  });

  it('keeps /user-guide accessible', () => {
    render(
      <MemoryRouter initialEntries={['/user-guide']}>
        <Layout />
      </MemoryRouter>,
    );
    expect(screen.getByText('User Guide Page')).toBeInTheDocument();
  });

  it('keeps /user-guide-pdf accessible', () => {
    render(
      <MemoryRouter initialEntries={['/user-guide-pdf']}>
        <Layout />
      </MemoryRouter>,
    );
    expect(screen.getByText('PDF Reader Page')).toBeInTheDocument();
  });
});
