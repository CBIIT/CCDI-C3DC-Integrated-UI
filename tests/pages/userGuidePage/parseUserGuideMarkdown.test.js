import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import UserGuidePageView from '../../../src/pages/userGuidePage/userGuidePageView';

jest.mock('../../../src/utils/env', () => ({ REACT_APP_STATIC_CONTENT_URL: 'https://example.test/static' }));

const { parseUserGuideMarkdown, USER_GUIDE_MD_URL } = require('../../../src/pages/userGuidePage/parseUserGuideMarkdown');

const markdown = `# Childhood Cancer Clinical Data Commons

## Overview

Intro with a [C3DC Data Model](https://github.com/CBIIT/c3dc-model) and **bold** text.

![C3DC Explore Dashboard features labeled A through D](https://raw.githubusercontent.com/CBIIT/C3DC_Assets/main/Image/UserGuide/Figure1.webp)

**Figure 1:** C3DC Explore Dashboard Features

| Property | Value |
| --- | --- |
| id | overview |
| title | Overview |

## Finding Participants, Studies, Samples, and Files

- Parent item with a nested list:
  1. First step with [CPI](https://ccdi.cancer.gov/ccdi-participant-index)
  2. Second step

  ![Facets](https://raw.githubusercontent.com/CBIIT/C3DC_Assets/main/Image/UserGuide/Figure2.webp)

  **Figure 2:** Facet list

- Another item

### Customizable Properties

Comparison details with > 20 values.

1. Open the study filters.
2. Download the manifest.

| Property | Value |
| --- | --- |
| id | finding-participants-studies-samples-and-files |
| title | Finding Participants, Studies, Samples, and Files |
`;

describe('parseUserGuideMarkdown', () => {
  it('reads the page title and section ids from the markdown', () => {
    const { pageTitle, sections } = parseUserGuideMarkdown(markdown);

    expect(USER_GUIDE_MD_URL).toBe('https://example.test/static/userGuideData.md');
    expect(pageTitle).toBe('Childhood Cancer Clinical Data Commons');
    expect(sections.map(({ id, title }) => ({ id, title }))).toEqual([
      { id: 'overview', title: 'Overview' },
      {
        id: 'finding-participants-studies-samples-and-files',
        title: 'Finding Participants, Studies, Samples, and Files',
      },
    ]);
  });

  it('renders links, figures, lists, and subheadings without the property table', () => {
    const { sections } = parseUserGuideMarkdown(markdown);
    const overview = document.createElement('div');
    const finding = document.createElement('div');
    overview.innerHTML = sections[0].html;
    finding.innerHTML = sections[1].html;

    const modelLink = overview.querySelector('a');
    expect(modelLink.textContent).toBe('C3DC Data Model');
    expect(modelLink.getAttribute('href')).toBe('https://github.com/CBIIT/c3dc-model');
    expect(overview.querySelector('strong').textContent).toBe('bold');
    expect(overview.querySelector('img').getAttribute('src')).toBe('https://raw.githubusercontent.com/CBIIT/C3DC_Assets/main/Image/UserGuide/Figure1.webp');
    expect(overview.querySelector('img').getAttribute('alt')).toBe('C3DC Explore Dashboard features labeled A through D');
    expect(overview.querySelector('.figureText').textContent).toBe('Figure 1: C3DC Explore Dashboard Features');
    expect(overview.innerHTML).not.toContain('Property');
    expect(overview.innerHTML).not.toContain('| id |');

    expect(finding.querySelectorAll('ul > li')).toHaveLength(2);
    expect(finding.querySelectorAll('ul > li > ol > li')).toHaveLength(2);
    expect(finding.querySelector('ul > li img').getAttribute('src')).toBe('https://raw.githubusercontent.com/CBIIT/C3DC_Assets/main/Image/UserGuide/Figure2.webp');
    expect(finding.querySelector('h3').textContent).toBe('Customizable Properties');
    expect(finding.querySelectorAll('ol > li')).toHaveLength(4);
    expect(finding.innerHTML).toContain('&gt; 20');
    expect(finding.innerHTML).not.toContain('finding-participants');
  });

  it('uses three levels of Markdown topics to navigate the guide starting at the introduction', () => {
    const updatedGuide = [
      '# Childhood Cancer Clinical Data Commons (C3DC) User Guide',
      '12/10/2026',
      '## Version History',
      'Release information',
      '## Table of Contents',
      '- [Introduction and Overview](#introduction-and-overview)',
      '- [Appendix C](#appendix-c-the-cancer-genomics-cloud-cgc)',
      '  - [Downloading files from the CGC](#downloading-files-from-the-cgc)',
      '    - [1. Download Files Using the CGC Web Interface](#1-download-files-using-the-cgc-web-interface)',
      '## Introduction and Overview',
      'See the [CGC download methods](#downloading-files-from-the-cgc).',
      '## Appendix C: The Cancer Genomics Cloud (CGC)',
      '### Downloading files from the CGC',
      '#### 1. Download Files Using the CGC Web Interface',
      '```sh',
      'example <filename>',
      '```',
    ].join('\n');

    const { container, getByRole } = render(<UserGuidePageView {...parseUserGuideMarkdown(updatedGuide)} />);
    const navigation = getByRole('navigation', { name: 'User guide topics' });
    const nestedButton = navigation.querySelector('ul > li > ul > li > ul > li > button');
    const content = container.querySelector('#UserGuideContentSection');
    const target = getByRole('heading', { level: 4 });

    expect(Array.from(navigation.querySelectorAll('button'), (button) => button.textContent)).toEqual([
      'Introduction and Overview',
      'Appendix C',
      'Downloading files from the CGC',
      '1. Download Files Using the CGC Web Interface',
    ]);
    expect(getByRole('heading', { level: 1 }).textContent).toBe('Childhood Cancer Clinical Data Commons (C3DC) User Guide');
    expect(content.querySelector('h2').textContent).toBe('Introduction and Overview');
    expect(content.textContent).not.toMatch(/Version History|Release information|Table of Contents|12\/10\/2026/);
    expect(content.querySelector('a').getAttribute('href')).toBe('#downloading-files-from-the-cgc');
    expect(target.id).toBe('1-download-files-using-the-cgc-web-interface');
    expect(content.querySelector('pre > code').textContent).toBe('example <filename>');

    target.scrollIntoView = jest.fn();
    fireEvent.click(nestedButton);
    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(nestedButton.getAttribute('aria-current')).toBe('location');
  });
});
