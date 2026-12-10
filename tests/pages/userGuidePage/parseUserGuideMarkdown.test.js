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
});
