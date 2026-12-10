/**
 * Parses userGuideData.md into a page title and topic sections for the user guide page.
 */

import axios from 'axios';
import env from '../../utils/env';

export const USER_GUIDE_MD_URL = `${env.REACT_APP_STATIC_CONTENT_URL}/userGuideData.md`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInline(text) {
  const input = String(text);
  const parts = [];
  const token = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match = token.exec(input);
  while (match) {
    parts.push(escapeHtml(input.slice(last, match.index)));
    const found = match[0];
    if (found.startsWith('**')) {
      parts.push(`<strong>${escapeHtml(found.slice(2, -2))}</strong>`);
    } else if (found.startsWith('*')) {
      parts.push(`<i>${escapeHtml(found.slice(1, -1))}</i>`);
    } else {
      const link = found.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const href = link[2];
      const external = /^https?:/i.test(href);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      parts.push(`<a href="${escapeHtml(href)}"${attrs}>${escapeHtml(link[1])}</a>`);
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

function captionHtml(trimmed) {
  const match = trimmed.match(/^\*\*(Figure\s+\d+:)\*\*(?:\s+(.*))?$/);
  if (!match) {
    return '';
  }
  const rest = match[2] ? ` ${formatInline(match[2])}` : '';
  return `<div class="figureText"><strong>${match[1]}</strong>${rest}</div>`;
}

function matchImage(trimmed) {
  const match = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
  if (!match) {
    return null;
  }
  return { alt: match[1], src: match[2] };
}

function blockHtml(trimmed) {
  const image = matchImage(trimmed);
  if (image) {
    return imageHtml(image.alt, image.src);
  }
  const caption = captionHtml(trimmed);
  if (caption) {
    return caption;
  }
  const heading = trimmed.match(/^###\s+(.+)$/);
  if (heading && !trimmed.startsWith('####')) {
    return `<h3 class="sectionSubTitle">${formatInline(heading[1])}</h3>`;
  }
  return `<p>${formatInline(trimmed)}</p>`;
}

function leadingIndent(rawLine) {
  const match = rawLine.match(/^(\s*)/);
  return match[1].replace(/\t/g, '  ').length;
}

function renderItems(items) {
  if (!items.length) {
    return '';
  }
  const tag = items[0].type === 'ol' ? 'ol' : 'ul';
  return `<${tag}>${items.map((item) => {
    const nested = item.children.length ? renderItems(item.children) : '';
    return `<li>${item.text}${nested}${item.extras.join('')}</li>`;
  }).join('')}</${tag}>`;
}

function bodyToHtml(markdown) {
  const lines = String(markdown).split('\n');
  const parts = [];
  let listItems = [];
  let listStack = [];

  const flushList = () => {
    if (listItems.length) {
      parts.push(renderItems(listItems));
    }
    listItems = [];
    listStack = [];
  };

  const placeBlock = (rawLine, html) => {
    const indent = leadingIndent(rawLine);
    if (listItems.length) {
      while (listStack.length && listStack[listStack.length - 1].indent >= indent) {
        listStack.pop();
      }
      if (listStack.length) {
        listStack[listStack.length - 1].item.extras.push(html);
        return;
      }
      flushList();
    }
    parts.push(html);
  };

  lines.forEach((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('|')) {
      if (trimmed.startsWith('|')) {
        flushList();
      }
      return;
    }

    const listMatch = rawLine.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const indent = listMatch[1].replace(/\t/g, '  ').length;
      const marker = listMatch[2];
      const type = marker === '-' || marker === '*' ? 'ul' : 'ol';
      const item = {
        type,
        text: formatInline(listMatch[3]),
        children: [],
        extras: [],
      };

      while (listStack.length && listStack[listStack.length - 1].indent >= indent) {
        listStack.pop();
      }
      if (!listStack.length && listItems.length && listItems[0].type !== type) {
        flushList();
      }
      if (listStack.length) {
        listStack[listStack.length - 1].item.children.push(item);
      } else {
        listItems.push(item);
      }
      listStack.push({ indent, item });
      return;
    }

    placeBlock(rawLine, blockHtml(trimmed));
  });

  flushList();
  return parts.join('');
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

function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function parseSection(block) {
  const lines = block.split('\n');
  const heading = lines[0].trim();
  if (!heading.startsWith('## ')) {
    return null;
  }
  const headingTitle = heading.replace(/^##\s+/, '').trim();

  let tableStart = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim().startsWith('| Property')) {
      tableStart = i;
      break;
    }
  }

  const bodyLines = tableStart === -1 ? lines.slice(1) : lines.slice(1, tableStart);
  const meta = tableStart === -1 ? {} : parseMarkdownTable(lines.slice(tableStart));
  const title = (meta.title || headingTitle).trim();
  const id = (meta.id || slugify(title)).trim();
  if (!title) {
    return null;
  }
  return {
    id,
    title,
    html: bodyToHtml(bodyLines.join('\n')),
  };
}

export function parseUserGuideMarkdown(markdown) {
  const text = String(markdown || '').replace(/^\uFEFF/, '');
  const lines = text.split('\n').map((line) => line.replace(/\r$/, ''));

  let start = 0;
  while (start < lines.length && !lines[start].trim().startsWith('# ')) {
    start += 1;
  }
  if (start >= lines.length) {
    return { pageTitle: '', sections: [] };
  }

  const pageTitle = lines[start].trim().replace(/^#\s+/, '').trim();
  const rest = lines.slice(start + 1).join('\n');
  const sections = rest
    .split(/\n(?=## )/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map(parseSection)
    .filter(Boolean);

  return { pageTitle, sections };
}

export async function fetchUserGuideData() {
  const response = await axios.get(`${USER_GUIDE_MD_URL}?ts=${Date.now()}`);
  return parseUserGuideMarkdown(response.data);
}
