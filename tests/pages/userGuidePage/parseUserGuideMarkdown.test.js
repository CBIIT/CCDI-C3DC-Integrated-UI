import React from 'react';
import { fireEvent, render, within } from '@testing-library/react';
import UserGuidePageView from '../../../src/pages/userGuidePage/userGuidePageView';

jest.mock('../../../src/utils/env', () => ({ REACT_APP_STATIC_CONTENT_URL: 'https://example.test/static' }));
jest.mock('@material-ui/core/Popper', () => {
  const { createElement } = require('react');
  return ({ open, className, children }) => (open ? createElement('div', { className }, children) : null);
});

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

  #### List item heading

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

  it('returns subtopic bodies separately and preserves Markdown formatting', () => {
    const { sections } = parseUserGuideMarkdown(markdown);
    const overview = document.createElement('div');
    const finding = document.createElement('div');
    const customizable = document.createElement('div');
    const [subtopic] = sections[1].subtopics;
    overview.innerHTML = sections[0].html;
    finding.innerHTML = sections[1].html;
    customizable.innerHTML = subtopic.html;

    expect(sections[1].subtopics).toHaveLength(1);
    expect(subtopic).toMatchObject({
      id: 'customizable-properties',
      title: 'Customizable Properties',
      level: 3,
      subtopics: [],
    });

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
    expect(finding.querySelector('li > h4').textContent).toBe('List item heading');
    expect(finding.querySelector('h3')).toBeNull();
    expect(customizable.querySelectorAll('ol > li')).toHaveLength(2);
    expect(customizable.innerHTML).toContain('&gt; 20');
    expect(customizable.innerHTML).not.toContain('finding-participants');
  });

  it('preserves the starting number of ordered lists', () => {
    const guide = parseUserGuideMarkdown([
      '# User Guide',
      '## Introduction and Overview',
      '1. Start downloading files.',
      '2. Pause downloading files.',
      'A standalone note.',
      '3. Resume downloading files.',
      '4. Finish downloading files.',
      '   - Nested bullet',
      '     5. Nested step',
      '     6. Another nested step',
      'Another standalone note.',
      '0. An initial step.',
    ].join('\n'));
    const content = document.createElement('div');
    content.innerHTML = guide.sections[0].html;

    const lists = content.querySelectorAll('ol');
    expect(Array.from(lists, (list) => list.getAttribute('start'))).toEqual([null, '3', '5', '0']);
    expect(lists[1].children).toHaveLength(2);
    expect(content.querySelector('ul').hasAttribute('start')).toBe(false);
  });

  it('hides the Updated line when Version History has no valid date', () => {
    const guide = parseUserGuideMarkdown([
      '# User Guide',
      '## Version History',
      '| Version | Date | Description |',
      '| --- | --- | --- |',
      '| 2.0.0 | 02/29/2026 | Release |',
      '| 1.0.0 | | Announced 12/10/2026 |',
      '## Introduction and Overview',
      'Guide content.',
    ].join('\n'));

    expect(guide.updatedDate).toBeNull();
    const { container } = render(<UserGuidePageView {...guide} />);
    expect(container.querySelector('.contentUpdated')).toBeNull();
  });

  it('opens top-level sections from the sidebar and toggles nested subtopics independently', () => {
    const updatedGuide = [
      '# Childhood Cancer Clinical Data Commons (C3DC) User Guide',
      '12/10/2026',
      '## Version History',
      '| Version | Description | Date | Author |',
      '| --- | --- | --- | --- |',
      '| 2.1.0 | Release information | 12/10/2026 | C3DC Team |',
      '| 2.0.0 | Earlier release | 2026-08-27 | C3DC Team |',
      '| 2.2.0 | Invalid date | 02/30/2027 | C3DC Team |',
      '## Table of Contents',
      '- [Introduction and Overview](#introduction-and-overview)',
      '- [Appendix C](#appendix-c-the-cancer-genomics-cloud-cgc)',
      '  - [Downloading files from the CGC](#downloading-files-from-the-cgc)',
      '    - [1. Download Files Using the CGC Web Interface](#1-download-files-using-the-cgc-web-interface)',
      '## Introduction and Overview',
      'See the [CGC download methods](#downloading-files-from-the-cgc).',
      '## Appendix C: The Cancer Genomics Cloud (CGC)',
      '### Downloading **files** from the CGC',
      '#### 1. Download Files Using the CGC Web Interface',
      '```sh',
      'example <filename>',
      '### This line is part of the example',
      '```',
      '### Other download options',
    ].join('\n');

    const guide = parseUserGuideMarkdown(updatedGuide);
    const [downloadOptions, otherOptions] = guide.sections[1].subtopics;
    expect(downloadOptions.subtopics.map(({ level }) => level)).toEqual([4]);
    expect(otherOptions.title).toBe('Other download options');
    const { container, getByRole, getByText } = render(<UserGuidePageView {...guide} />);
    const navigation = getByRole('navigation', { name: 'User guide topics' });
    const appendixButton = within(navigation).getByRole('button', { name: 'Appendix C' });
    const content = container.querySelector('#UserGuideContentSection');
    const introductionToggle = within(content).getByRole('button', { name: 'Introduction and Overview' });
    const appendix = getByRole('heading', { name: 'Appendix C: The Cancer Genomics Cloud (CGC)' });
    const appendixToggle = within(appendix).getByRole('button');

    expect(Array.from(navigation.querySelectorAll('.desktopTopics button'), (button) => button.textContent)).toEqual([
      'Introduction and Overview',
      'Appendix C',
    ]);
    expect(getByText('December 10, 2026').getAttribute('datetime')).toBe('2026-12-10');
    expect(content.textContent).not.toMatch(/Version History|Release information|Table of Contents|12\/10\/2026/);
    expect(content.querySelector('a').getAttribute('href')).toBe('#downloading-files-from-the-cgc');
    const viewPdf = getByRole('button', { name: /view pdf/i });
    expect(navigation.nextElementSibling.contains(viewPdf)).toBe(true);
    expect(introductionToggle.getAttribute('aria-expanded')).toBe('true');
    expect(appendixToggle.getAttribute('aria-expanded')).toBe('false');

    appendix.scrollIntoView = jest.fn(() => {
      expect(appendixToggle.getAttribute('aria-expanded')).toBe('true');
    });
    fireEvent.click(appendixButton);
    expect(appendix.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(appendixButton.getAttribute('aria-current')).toBe('location');
    expect(introductionToggle.getAttribute('aria-expanded')).toBe('true');

    const topicPicker = within(navigation).getByLabelText('All sections');
    fireEvent.keyDown(topicPicker, { key: 'ArrowDown' });
    const menu = within(navigation).getByRole('menu', { hidden: true });
    const items = within(menu).getAllByRole('menuitem', { hidden: true });
    expect(items.map((item) => item.textContent)).toEqual([
      'Introduction and Overview',
      'Appendix C',
    ]);
    expect(items[1].getAttribute('aria-current')).toBe('location');
    fireEvent.keyDown(items[1], { key: 'Escape' });
    expect(topicPicker.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(topicPicker);

    fireEvent.click(appendixToggle);
    appendix.scrollIntoView.mockClear();
    fireEvent.click(topicPicker);
    fireEvent.click(within(navigation).getAllByRole('menuitem', { hidden: true })[1]);
    expect(appendix.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(document.activeElement).toBe(appendixToggle);
    expect(topicPicker.getAttribute('aria-expanded')).toBe('false');

    const downloads = getByRole('button', { name: 'Downloading files from the CGC' });
    expect(downloads.getAttribute('aria-expanded')).toBe('false');
    expect(downloads.querySelector('strong').textContent).toBe('files');
    fireEvent.click(downloads);
    const webInterface = getByRole('heading', { level: 4 });
    expect(webInterface.id).toBe('1-download-files-using-the-cgc-web-interface');
    const webInterfaceToggle = within(webInterface).getByRole('button');
    fireEvent.click(webInterfaceToggle);
    const instructions = content.querySelector('pre > code');
    expect(instructions.textContent).toBe('example <filename>\n### This line is part of the example');
    expect(instructions.closest('[hidden]')).toBeNull();

    fireEvent.click(appendixToggle);
    expect(instructions.closest('[hidden]')).not.toBeNull();
    webInterface.scrollIntoView = jest.fn();
    const previousUrl = window.location.href;
    try {
      window.history.replaceState(null, '', `#${webInterface.id}`);
      fireEvent(window, new window.Event('hashchange'));
      expect(appendixToggle.getAttribute('aria-expanded')).toBe('true');
      expect(instructions.closest('[hidden]')).toBeNull();
      expect(webInterface.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    } finally {
      window.history.replaceState(null, '', previousUrl);
    }
  });
});
