/**
 * Parses userGuideData.md into the page title, nested guide sections, and topic navigation.
 */

import axios from 'axios';
import env from '../../utils/env';

export const USER_GUIDE_MD_URL = `${env.REACT_APP_STATIC_CONTENT_URL}/userGuideData.md`;

const SECTION_HEADING = /^##\s+(.+)$/;
const CODE_FENCE = /^(\s*)(`{3,})(.*)$/;
const LIST_ITEM = /^(\s*)([-*]|\d+\.)\s+(.+)$/;
const TOPIC_LINK = /^\s*[-*+]\s+\[([^\]]+)\]\(#([^\s)]+)\)\s*$/;
const IMAGE = /^!\[([^\]]*)\]\(([^)]+)\)$/;
const CAPTION = /^\*\*(Figure\s+[A-Z]?\d+:)\*\*(?:\s+(.*))?$/;
const SUBHEADING = /^(#{3,6})\s+(.+)$/;

const CONTENT_START = 'Introduction and Overview';
const SKIP_SECTIONS = new Set(['Version History', 'Table of Contents']);
const EMPTY_GUIDE = { pageTitle: '', sections: [], topics: [], updatedDate: null };

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkHtml(label, href) {
  try {
    const { protocol } = new URL(href, 'https://guide.invalid/');
    if (!['http:', 'https:', 'mailto:'].includes(protocol)) {
      return formatInline(label);
    }
  } catch {
    return formatInline(label);
  }
  const attrs = /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a href="${escapeHtml(href)}"${attrs}>${formatInline(label)}</a>`;
}

function formatInline(text) {
  const input = String(text);
  const token = /\\([_*>[\]])|\[([^\]]+)\]\(([^)]+)\)|\*\*[^*]+\*\*|\*[^*]+\*/g;
  const parts = [];
  let last = 0;
  let match = token.exec(input);

  while (match) {
    const [found, escaped, label, href] = match;
    parts.push(escapeHtml(input.slice(last, match.index)));
    if (escaped) {
      parts.push(escapeHtml(escaped));
    } else if (href) {
      parts.push(linkHtml(label, href));
    } else if (found.startsWith('**')) {
      parts.push(`<strong>${escapeHtml(found.slice(2, -2))}</strong>`);
    } else {
      parts.push(`<i>${escapeHtml(found.slice(1, -1))}</i>`);
    }
    last = match.index + found.length;
    match = token.exec(input);
  }

  parts.push(escapeHtml(input.slice(last)));
  return parts.join('');
}

function imageHtml(alt, src) {
  return `<div class="figureContainer"><img class="figureImage" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" /></div>`;
}

function parseBodyBlock(trimmed, headingIds) {
  const image = trimmed.match(IMAGE);
  if (image) {
    return { html: imageHtml(image[1], image[2]) };
  }

  const caption = trimmed.match(CAPTION);
  if (caption) {
    const rest = caption[2] ? ` ${formatInline(caption[2])}` : '';
    return { html: `<div class="figureText"><strong>${caption[1]}</strong>${rest}</div>` };
  }

  const heading = trimmed.match(SUBHEADING);
  if (heading) {
    const [, marker, title] = heading;
    const id = slugify(title);
    const level = marker.length;
    const titleHtml = formatInline(title);
    headingIds.add(id);
    return {
      html: `<h${level} id="${id}" class="sectionSubTitle">${titleHtml}</h${level}>`,
      subtopic: { id, title, titleHtml, level, html: '', subtopics: [] },
    };
  }

  return { html: `<p>${formatInline(trimmed)}</p>` };
}

function leadingIndent(rawLine) {
  const match = rawLine.match(/^(\s*)/);
  return match[1].replace(/\t/g, '  ').length;
}

function renderItems(items) {
  if (!items.length) {
    return '';
  }
  const tag = items[0].type;
  const start = tag === 'ol' && items[0].start !== '1' ? ` start="${items[0].start}"` : '';
  const body = items.map((item) => {
    const inner = item.blocks.map((block) => (
      block.kind === 'list' ? renderItems(block.items) : block.html
    )).join('');
    return `<li>${item.text}${inner}</li>`;
  }).join('');
  return `<${tag}${start}>${body}</${tag}>`;
}

function flushList(state) {
  if (state.listItems.length) {
    state.panels[state.panels.length - 1].html += renderItems(state.listItems);
  }
  state.listItems = [];
  state.listStack = [];
}

function placeBlock(state, rawLine, { html, subtopic }) {
  const indent = leadingIndent(rawLine);
  if (state.listItems.length) {
    while (state.listStack.length && state.listStack[state.listStack.length - 1].indent >= indent) {
      state.listStack.pop();
    }
    if (state.listStack.length) {
      state.listStack[state.listStack.length - 1].item.blocks.push({ kind: 'html', html });
      return;
    }
    flushList(state);
  }
  const { panels } = state;
  if (subtopic) {
    while (panels[panels.length - 1].level >= subtopic.level) {
      panels.pop();
    }
    panels[panels.length - 1].subtopics.push(subtopic);
    panels.push(subtopic);
  } else {
    panels[panels.length - 1].html += html;
  }
}

function addListItem(state, match) {
  const indent = match[1].replace(/\t/g, '  ').length;
  const marker = match[2];
  const item = {
    type: marker === '-' || marker === '*' ? 'ul' : 'ol',
    start: marker.slice(0, -1),
    text: formatInline(match[3]),
    blocks: [],
  };

  while (state.listStack.length && state.listStack[state.listStack.length - 1].indent >= indent) {
    state.listStack.pop();
  }
  if (!state.listStack.length && state.listItems.length && state.listItems[0].type !== item.type) {
    flushList(state);
  }

  const parent = state.listStack[state.listStack.length - 1];
  if (parent) {
    const { blocks } = parent.item;
    const last = blocks[blocks.length - 1];
    if (last && last.kind === 'list' && last.items[0].type === item.type) {
      last.items.push(item);
    } else {
      blocks.push({ kind: 'list', items: [item] });
    }
  } else {
    state.listItems.push(item);
  }
  state.listStack.push({ indent, item });
}

function readFence(line) {
  const match = line.match(CODE_FENCE);
  if (!match) {
    return null;
  }
  const [, indent, marker, info] = match;
  return { indent, marker, info };
}

function closesFence(fence, openMarker) {
  return fence && fence.marker.startsWith(openMarker) && !fence.info.trim();
}

function flushCode(state) {
  const html = `<pre><code>${escapeHtml(state.code.lines.join('\n'))}</code></pre>`;
  placeBlock(state, state.code.firstLine, { html });
  state.code = null;
}

function openCode(state, rawLine, fence) {
  state.code = {
    marker: fence.marker,
    indent: new RegExp(`^[ \\t]{0,${fence.indent.length}}`),
    firstLine: rawLine,
    lines: [],
  };
}

function appendCodeLine(state, rawLine, fence) {
  if (closesFence(fence, state.code.marker)) {
    flushCode(state);
    return;
  }
  state.code.lines.push(rawLine.replace(state.code.indent, ''));
}

function parseSectionBody(section, lines, headingIds) {
  const state = {
    panels: [section],
    listItems: [],
    listStack: [],
    code: null,
  };

  lines.forEach((rawLine) => {
    const fence = readFence(rawLine);
    if (state.code) {
      appendCodeLine(state, rawLine, fence);
      return;
    }
    if (fence) {
      openCode(state, rawLine, fence);
      return;
    }

    const trimmed = rawLine.trim();
    if (!trimmed) {
      return;
    }
    if (trimmed.startsWith('|')) {
      flushList(state);
      return;
    }

    const listMatch = rawLine.match(LIST_ITEM);
    if (listMatch) {
      addListItem(state, listMatch);
      return;
    }
    placeBlock(state, rawLine, parseBodyBlock(trimmed, headingIds));
  });

  if (state.code) {
    flushCode(state);
  }
  flushList(state);
  return section;
}

function parseMarkdownTable(tableLines) {
  const meta = {};
  tableLines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|') || trimmed.includes('---')) {
      return;
    }
    const cells = trimmed.split('|').map((cell) => cell.trim()).filter(Boolean);
    if (cells.length >= 2 && cells[0].toLowerCase() !== 'property') {
      meta[cells[0].toLowerCase()] = cells.slice(1).join(' | ').trim();
    }
  });
  return meta;
}

function normalizeHistoryDate(value) {
  const usDate = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
  const iso = usDate
    ? `${usDate[3]}-${usDate[1].padStart(2, '0')}-${usDate[2].padStart(2, '0')}`
    : value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso.startsWith('0000-')) {
    return null;
  }

  const date = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso ? null : iso;
}

function latestHistoryDate(lines) {
  const rows = lines.map((line) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim()));
  const headerIndex = rows.findIndex((cells, index) => {
    const divider = rows[index + 1];
    return cells.length > 1 && cells.some((cell) => cell.toLowerCase() === 'date')
      && divider && divider.length === cells.length && divider.every((cell) => /^:?-{3,}:?$/.test(cell));
  });
  if (headerIndex === -1) {
    return null;
  }

  const dateColumn = rows[headerIndex].findIndex((cell) => cell.toLowerCase() === 'date');
  let latestDate = null;
  for (let i = headerIndex + 2; i < rows.length && rows[i].length > 1; i += 1) {
    const date = normalizeHistoryDate(rows[i][dateColumn] || '');
    if (date && (!latestDate || date > latestDate)) {
      latestDate = date;
    }
  }
  return latestDate;
}

function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function parseSection({ title: headingTitle, lines }, headingIds) {
  const tableStart = lines.findIndex((line) => line.trim().startsWith('| Property'));
  const bodyLines = tableStart === -1 ? lines : lines.slice(0, tableStart);
  const meta = tableStart === -1 ? {} : parseMarkdownTable(lines.slice(tableStart));
  const title = meta.title || headingTitle;
  const id = (meta.id || slugify(title)).trim();
  const section = { id, title, level: 2, html: '', subtopics: [] };
  headingIds.add(id);
  return parseSectionBody(section, bodyLines, headingIds);
}

function getSectionBlocks(lines) {
  const blocks = [];
  let current;
  let openMarker;

  lines.forEach((line) => {
    const fence = readFence(line);
    if (openMarker) {
      if (closesFence(fence, openMarker)) {
        openMarker = null;
      }
    } else if (fence) {
      openMarker = fence.marker;
    } else {
      const heading = line.match(SECTION_HEADING);
      if (heading) {
        current = { title: heading[1].trim(), lines: [] };
        blocks.push(current);
        return;
      }
    }

    if (current) {
      current.lines.push(line);
    }
  });

  return blocks;
}

function parseTopics(lines, headingIds) {
  const topics = [];
  const parents = [];

  lines.forEach((line) => {
    const match = line.match(TOPIC_LINK);
    if (!match) {
      return;
    }

    const indent = leadingIndent(line);
    while (parents.length && parents[parents.length - 1].indent >= indent) {
      parents.pop();
    }
    const [, title, id] = match;
    if (headingIds.has(id)) {
      const topic = { id, title, children: [] };
      const siblings = parents.length ? parents[parents.length - 1].topic.children : topics;
      siblings.push(topic);
      parents.push({ indent, topic });
    }
  });

  return topics;
}

export function parseUserGuideMarkdown(markdown) {
  const lines = String(markdown || '')
    .replace(/^\uFEFF/, '')
    .split('\n')
    .map((line) => line.replace(/\r$/, ''));
  const start = lines.findIndex((line) => line.trim().startsWith('# '));
  if (start === -1) {
    return EMPTY_GUIDE;
  }

  const pageTitle = lines[start].trim().replace(/^#\s+/, '').trim();
  const blocks = getSectionBlocks(lines.slice(start + 1));
  const introduction = blocks.findIndex(({ title }) => title === CONTENT_START);
  const versionHistory = blocks.find(({ title }) => title === 'Version History');
  const updatedDate = versionHistory ? latestHistoryDate(versionHistory.lines) : null;
  const tableOfContents = blocks.find(({ title }) => title === 'Table of Contents');
  const headingIds = new Set();
  const sections = blocks.slice(Math.max(introduction, 0))
    .filter(({ title }) => !SKIP_SECTIONS.has(title))
    .map((block) => parseSection(block, headingIds));
  const topics = tableOfContents
    ? parseTopics(tableOfContents.lines, headingIds)
    : sections.map(({ id, title }) => ({ id, title, children: [] }));

  return { pageTitle, sections, topics, updatedDate };
}

export async function fetchUserGuideData() {
  const response = await axios.get(`${USER_GUIDE_MD_URL}?ts=${Date.now()}`);
  return parseUserGuideMarkdown(response.data);
}
