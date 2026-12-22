jest.mock('../../../src/utils/env', () => ({ REACT_APP_STATIC_CONTENT_URL: '' }));

const { parseReleaseNotesMarkdown } = require('../../../src/pages/releaseNotePage/parseReleaseNotesMarkdown');

const release = (id, metadata = '', body = 'Release details.') => `# Release ${id}

### December 2, 2026 | Release Notes

${body}

| Property | Value |
| --- | --- |
| id | ${id} |
| version | v1.0.0 |
${metadata}`;

describe('release type metadata', () => {
  it('preserves the release type for each release in a mixed list', () => {
    const markdown = [
      release('combined', '| releaseType | App & Data |'),
      release('app', '| releaseType | APP   ONLY |'),
      release('data', '| releaseType | data only |'),
    ].join('\n\n');

    const { releaseNotesList } = parseReleaseNotesMarkdown(markdown);

    expect(releaseNotesList.map(({ id, releaseType }) => ({ id, releaseType }))).toEqual([
      { id: 'combined', releaseType: 'app & data' },
      { id: 'app', releaseType: 'app only' },
      { id: 'data', releaseType: 'data only' },
    ]);
  });

  it('keeps older and unrecognized releases available with a neutral type', () => {
    const { releaseNotesList } = parseReleaseNotesMarkdown([
      release('older'),
      release('unknown', '| releaseType | other |'),
    ].join('\n\n'));

    expect(releaseNotesList.map(({ id, releaseType }) => ({ id, releaseType }))).toEqual([
      { id: 'older', releaseType: '' },
      { id: 'unknown', releaseType: '' },
    ]);
  });
});

describe('release card content', () => {
  it('preserves section hierarchy, nested bullets, and links without adding an overview heading', () => {
    const { releaseNotesList } = parseReleaseNotesMarkdown(release('structured', '', `Introduction.

### Data Updates

#### New Datasets

New datasets are listed below.

- Parent group:
  - First child with [study](https://example.org/study)

  - Second child
- Another dataset

Additional dataset information.

#### Updated Datasets

Updates to existing datasets.

### Application Updates

Application details.

#### Explore Page

Explore Page details.`));
    const content = document.createElement('div');
    content.innerHTML = releaseNotesList[0].fullText;

    expect([...content.querySelectorAll('h2')].map((heading) => heading.textContent)).toEqual([
      'Data Updates', 'Application Updates',
    ]);
    expect(content.firstElementChild.textContent).toBe('Introduction.');
    expect([...content.querySelectorAll('h3')].map((heading) => heading.textContent)).toEqual([
      'New Datasets', 'Updated Datasets', 'Explore Page',
    ]);
    const subsections = [...content.querySelectorAll('h3 + .releaseSubsection')];
    expect(subsections.map((subsection) => [...subsection.querySelectorAll('p')].map((p) => p.textContent))).toEqual([
      ['New datasets are listed below.', 'Additional dataset information.'],
      ['Updates to existing datasets.'],
      ['Explore Page details.'],
    ]);
    expect(content.querySelector('h2 + p').textContent).toBe('Application details.');
    expect(content.querySelectorAll('ul ul > li')).toHaveLength(2);
    expect(content.querySelector('ul').lastElementChild.textContent).toBe('Another dataset');
    expect(content.querySelector('ul ul a').getAttribute('href')).toBe('https://example.org/study');
    expect(content.querySelector('h2').getAttribute('style')).toBeNull();
  });
});
