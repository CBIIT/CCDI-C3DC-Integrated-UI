import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { ClickAwayListener, MenuItem, MenuList, Popper } from '@material-ui/core';
import parseHtml from 'html-react-parser';
import GuideIcon from '../../assets/icons/Explore_User_Guide_Icon_White.svg';
import headerImage from '../../assets/userguide/headerImage.webp';

const SECTION_SCROLL_OFFSET_PX = 70;
const updatedDateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

const Page = styled.div`
  margin: 0 16px 48px;

  .titleContainer {
    width: 100%;
    max-width: 1180px;
    margin-left: auto;
    margin-right: auto;
    min-height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #05555C url(${headerImage}) center / cover no-repeat;
    margin-bottom: 40px;
    border-radius: 0 0 20px 20px;
  }

  .titleText {
    margin: 0;
    padding: 0 20px;
    color: #FFFFFF;
    text-align: center;
    font-family: Poppins, sans-serif;
    font-size: 35px;
    font-weight: 600;
    line-height: 35px;
    letter-spacing: 0.7px;
  }

  .guideContext {
    display: flex;
    align-items: flex-start;
    margin: 0 auto;
  }

  @media (min-width: 1420px) {
    width: 1380px;
    margin: 0 auto 48px;

    .guideContext {
      margin: 0 100px;
    }
  }

  @media (max-width: 767px) {
    margin: 0 14px 32px;

    .guideContext {
      display: block;
    }

    .titleContainer {
      margin-bottom: 28px;
    }
  }
`;

const Sidebar = styled.aside`
  flex: 0 0 278px;
  min-width: 0;
  margin-right: 28px;

  @media (max-width: 767px) {
    margin: 0 0 24px;
  }
`;

const Nav = styled.nav`
  .navTitle {
    margin: 0;
    padding: 8px 0 29px;
    color: #536D70;
    font-family: Poppins, sans-serif;
    font-weight: 500;
    font-size: 18px;
    line-height: 22px;
  }

  .desktopTopics {
    list-style: none;
    border-top: 1px solid #D9D9D9;
    margin: 0;
    padding: 0;
  }

  .desktopTopics li {
    border-bottom: 1px solid #D9D9D9;
    padding: 9px 0 10px;
  }

  .desktopTopics li:first-child {
    padding-bottom: 18px;
  }

  .desktopTopics button {
    display: block;
    box-sizing: border-box;
    width: 100%;
    padding: 0 53px 0 5px;
    border: 0;
    background: transparent;
    text-align: left;
    color: #477C90;
    font-family: Poppins, sans-serif;
    font-weight: 400;
    font-size: 18.5px;
    line-height: 20px;
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  .desktopTopics button:hover,
  .desktopTopics button[aria-current='location'] {
    background: #EFF8F6;
  }

  .desktopTopics button[aria-current='location'] {
    font-weight: 600;
  }

  @media (max-width: 767px) {
    .navTitle,
    .desktopTopics {
      display: none;
    }
  }
`;

const MobileTopicPicker = styled.div`
  display: none;

  @media (max-width: 767px) {
    position: relative;
    display: block;

    .topicPickerTrigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      width: 100%;
      min-height: 48px;
      padding: 0 16px 0 12px;
      border: 2px solid #08838D;
      border-radius: 6px;
      background: #EFF8F6;
      color: #0A5E63;
      font: 500 16px / 22px Poppins, sans-serif;
      text-align: left;
      cursor: pointer;
    }

    .topicPickerTrigger:focus-visible {
      outline: 2px solid #0A5E63;
      outline-offset: 2px;
    }

    .topicPickerTrigger::after {
      content: '';
      width: 13px;
      height: 13px;
      border: solid #0A5E63;
      border-width: 0 2px 2px 0;
      transform: translateY(-2px) rotate(45deg);
    }

    .topicPickerTrigger[aria-expanded='true']::after {
      transform: translateY(2px) rotate(225deg);
    }
  }
`;

const MobileTopicMenu = styled(Popper)`
  z-index: 1200;
  width: 100%;
  max-height: min(360px, 50vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid #08838D;
  border-radius: 6px;
  background: #FFFFFF;
  box-shadow: 0 4px 12px rgba(5, 85, 92, 0.15);

  .MuiMenuItem-root {
    min-height: 48px;
    padding: 10px 12px;
    color: #0A5E63;
    font: 400 16px / 22px Inter, sans-serif;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .MuiMenuItem-root + .MuiMenuItem-root {
    border-top: 1px solid #D9D9D9;
  }

  .MuiMenuItem-root:hover,
  .MuiMenuItem-root.Mui-selected {
    background: #EFF8F6;
  }

  .MuiMenuItem-root.Mui-selected {
    font-weight: 600;
  }

  .MuiMenuItem-root.Mui-focusVisible {
    outline: 2px solid #0A5E63;
    outline-offset: -2px;
  }
`;

const mobileMenuModifiers = { offset: { offset: '0, 6' } };

const Content = styled.div`
  flex: 1;
  min-width: 0;
  padding: 0 24px 32px 8px;

  .contentTitle {
    margin: 0 0 8px;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 30px;
    line-height: 38px;
    color: #05555C;
  }

  .contentUpdated {
    margin: 0;
    padding: 8px 0 24px;
    border-bottom: 1px solid #D9D9D9;
    color: #000000;
    font: 400 13px / 20px Inter, sans-serif;
    text-transform: uppercase;
  }

  .guidePanel {
    border-bottom: 1px solid #D9D9D9;
  }

  .sectionTitle,
  .sectionSubTitle {
    margin: 0;
    scroll-margin-top: ${SECTION_SCROLL_OFFSET_PX}px;
  }

  .sectionToggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    padding: 20px 8px 20px 0;
    border: 0;
    background: transparent;
    color: #536D70;
    font: 600 22px / 26px Poppins, sans-serif;
    text-align: left;
    cursor: pointer;
  }

  .sectionToggle:focus-visible {
    outline-offset: -2px;
  }

  .sectionToggle::after {
    content: '';
    width: 0;
    height: 0;
    flex-shrink: 0;
    border: 8px solid transparent;
    border-bottom: 0;
    border-top-color: #477C90;
  }

  .sectionToggle[aria-expanded='true']::after {
    transform: rotate(180deg);
  }

  .guideSubtopics {
    padding-left: 8px;
  }

  .guideSubtopics > .guidePanel {
    border-top: 1px solid #D9D9D9;
    border-bottom: 0;
  }

  .sectionSubTitle > .sectionToggle {
    color: #136071;
    font: 400 18px / 24px Inter, sans-serif;
  }

  .sectionSubTitle > .sectionToggle[aria-expanded='true'] {
    font-weight: 600;
  }

  .sectionSubTitle > .sectionToggle::after {
    width: 10px;
    height: 10px;
    margin-right: 3px;
    border: solid #00838F;
    border-width: 0 3px 3px 0;
    border-radius: 1px;
    transform: translateY(-2px) rotate(45deg);
  }

  .sectionSubTitle > .sectionToggle[aria-expanded='true']::after {
    transform: translateY(2px) rotate(225deg);
  }

  .contentContainer {
    margin: 0 42px 15px 0;
    padding: 12px 16px 15px;
    background: #EFF8F6;
    font-family: Inter, sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: #000000;
  }

  .contentContainer p {
    margin: 0 0 16px;
  }

  .contentContainer > :last-child {
    margin-bottom: 0;
  }

  .contentContainer a {
    color: #455299;
    font-weight: 700;
    text-decoration: underline;
    text-underline-position: under;
  }

  .contentContainer ul,
  .contentContainer ol {
    margin: 0 0 12px;
    padding-left: 24px;
  }

  .contentContainer li {
    margin-bottom: 10px;
  }

  .contentContainer pre {
    overflow-x: auto;
  }

  .contentContainer .figureContainer {
    text-align: center;
    margin-top: 18px;
    margin-bottom: 6px;
  }

  .contentContainer .figureImage {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
    border: 1px solid #91B6AF;
    border-radius: 5px;
  }

  .contentContainer .figureText {
    font-family: Inter, sans-serif;
    font-size: 14px;
    font-style: italic;
    font-weight: 500;
    line-height: 18px;
    font-style: italic;
    text-align: center;
    margin-bottom: 18px;
  }

  @media (max-width: 767px) {
    padding: 0 0 24px;

    .contentTitle {
      font-size: 26px;
      line-height: 31px;
      text-align: center;
    }

    .contentUpdated {
      text-align: center;
    }

    .sectionToggle {
      min-height: 52px;
      padding: 14px 12px 14px 10px;
      overflow-wrap: anywhere;
    }

    .sectionTitle > .sectionToggle {
      color: #136071;
      font: 400 18px / 23px Inter, sans-serif;
    }

    .sectionTitle > .sectionToggle[aria-expanded='true'] {
      font-weight: 600;
    }

    .sectionTitle > .sectionToggle::after {
      width: 13px;
      height: 13px;
      border: solid #136071;
      border-width: 0 2px 2px 0;
      transform: translateY(-2px) rotate(45deg);
    }

    .sectionTitle > .sectionToggle[aria-expanded='true']::after {
      transform: translateY(2px) rotate(225deg);
    }

    .contentContainer {
      margin: 0;
      padding: 14px 12px;
      border-radius: 0 0 5px 5px;
      background: #E2F6F2;
      overflow-wrap: anywhere;
    }
  }
`;

const PdfCard = styled.div`
  margin-top: 80px;
  padding: 30px 12px;
  background: #EAF4F2;
  color: #000000;
  text-align: center;
  font: 400 16px / 22px Inter, sans-serif;

  p {
    margin: 0 0 25px;
  }

  @media (max-width: 767px) {
    margin-top: 40px;
    padding: 0;
    background: transparent;

    p {
      display: none;
    }
  }
`;

const ViewPdf = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 167px;
  height: 41px;
  margin: 0 auto;
  padding: 0 25px 0 39px;
  border: 0;
  background: #05555C;
  color: #FFFFFF;
  font-family: Inter, sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.24px;
  cursor: pointer;

  @media (max-width: 767px) {
    border-radius: 5px;
  }
`;

const TopicList = ({ topics, selectedId, onSelect }) => (
  <ul className="desktopTopics">
    {topics.map(({ id, title }) => (
      <li key={id}>
        <button
          type="button"
          aria-current={selectedId === id ? 'location' : undefined}
          onClick={() => onSelect(id)}
        >
          {title}
        </button>
      </li>
    ))}
  </ul>
);

const MobileTopics = ({ topics, selectedId, onSelect }) => {
  const [anchor, setAnchor] = useState(null);
  const open = Boolean(anchor);
  const closeMenu = () => setAnchor(null);

  const handleBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      closeMenu();
    }
  };

  const handleTriggerKey = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setAnchor(event.currentTarget);
    }
  };

  const handleMenuKey = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      anchor.focus();
      closeMenu();
    }
  };

  return (
    <ClickAwayListener onClickAway={closeMenu}>
      <MobileTopicPicker onBlur={handleBlur}>
        <button
          id="user-guide-topic-trigger"
          type="button"
          className="topicPickerTrigger"
          aria-label="All sections"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? 'user-guide-topic-menu' : undefined}
          disabled={!topics.length}
          onClick={(event) => setAnchor(open ? null : event.currentTarget)}
          onKeyDown={handleTriggerKey}
        >
          All
        </button>
        <MobileTopicMenu
          open={open}
          anchorEl={anchor}
          placement="bottom-start"
          modifiers={mobileMenuModifiers}
          disablePortal
          role={undefined}
        >
          <MenuList
            id="user-guide-topic-menu"
            aria-labelledby="user-guide-topic-trigger"
            autoFocusItem={open}
            disablePadding
            onKeyDown={handleMenuKey}
          >
            {topics.map(({ id, title }) => (
              <MenuItem
                key={id}
                selected={id === selectedId}
                aria-current={id === selectedId ? 'location' : undefined}
                onClick={() => {
                  closeMenu();
                  onSelect(id, true);
                }}
              >
                {title}
              </MenuItem>
            ))}
          </MenuList>
        </MobileTopicMenu>
      </MobileTopicPicker>
    </ClickAwayListener>
  );
};

const GuidePanel = ({ panel, openPanels, onToggle }) => {
  const { id, title, titleHtml, level, html, subtopics } = panel;
  const body = useMemo(() => (html ? parseHtml(html) : null), [html]);
  const Heading = `h${level}`;
  const panelId = `guide-panel-${id}`;
  const isOpen = openPanels.has(id);

  return (
    <div className="guidePanel" data-guide-panel={id}>
      <Heading id={id} className={level === 2 ? 'sectionTitle' : 'sectionSubTitle'}>
        <button
          type="button"
          className="sectionToggle"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(id)}
        >
          {titleHtml ? parseHtml(titleHtml) : title}
        </button>
      </Heading>
      <div id={panelId} hidden={!isOpen}>
        {body && <div className="contentContainer">{body}</div>}
        {subtopics.length > 0 && (
          <div className="guideSubtopics">
            {subtopics.map((subtopic) => (
              <GuidePanel key={subtopic.id} panel={subtopic} openPanels={openPanels} onToggle={onToggle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const UserGuidePageView = ({ pageTitle, sections, topics, updatedDate }) => {
  const firstId = sections.length ? sections[0].id : undefined;
  const [selectedId, setSelectedId] = useState(firstId);
  const [openPanels, setOpenPanels] = useState(() => new Set(firstId ? [firstId] : []));
  const [scrollTarget, setScrollTarget] = useState(null);

  const handleViewPDF = () => {
    window.open('/user-guide.pdf', '_blank');
  };

  const openAndScroll = useCallback((id, moveFocus = false) => {
    const element = document.getElementById(id);
    const panelIds = [];
    for (let panel = element && element.closest('[data-guide-panel]'); panel;
      panel = panel.parentElement.closest('[data-guide-panel]')) {
      panelIds.push(panel.dataset.guidePanel);
    }
    if (panelIds.length) {
      setSelectedId(panelIds[panelIds.length - 1]);
      setOpenPanels((current) => new Set([...current, ...panelIds]));
      setScrollTarget({ element, moveFocus });
    }
  }, []);

  useEffect(() => {
    const followHash = () => openAndScroll(window.location.hash.slice(1));
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [openAndScroll]);

  useEffect(() => {
    if (scrollTarget) {
      const { element, moveFocus } = scrollTarget;
      if (moveFocus) {
        const toggle = element.querySelector('.sectionToggle');
        if (toggle) {
          toggle.focus({ preventScroll: true });
        }
      }
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [scrollTarget]);

  const handleToggle = (id) => {
    setOpenPanels((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleContentClick = (event) => {
    const link = event.target.closest('a[href^="#"]');
    const hash = window.location.hash;
    if (link && link.getAttribute('href') === hash && !event.defaultPrevented
      && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      openAndScroll(hash.slice(1));
    }
  };

  return (
    <Page>
      <div className="titleContainer">
        <h1 className="titleText">C3DC User Guide</h1>
      </div>
      <div className="guideContext">
        <Sidebar>
          <Nav aria-label="User guide topics">
            <div className="navTitle">IN THIS SECTION</div>
            <TopicList topics={topics} selectedId={selectedId} onSelect={openAndScroll} />
            <MobileTopics topics={topics} selectedId={selectedId} onSelect={openAndScroll} />
          </Nav>
          <PdfCard>
            <p>View full User Guide PDF</p>
            <ViewPdf type="button" onClick={handleViewPDF}>
              VIEW PDF
              <img src={GuideIcon} alt="" />
            </ViewPdf>
          </PdfCard>
        </Sidebar>
        <Content id="UserGuideContentSection" onClick={handleContentClick}>
          {/* <h1 className="contentTitle">{pageTitle}</h1> */}
          {updatedDate && (
            <p className="contentUpdated">
              Updated <time dateTime={updatedDate}>
                {updatedDateFormat.format(new Date(`${updatedDate}T00:00:00Z`))}
              </time>
            </p>
          )}
          {sections.map((panel) => (
            <GuidePanel key={panel.id} panel={panel} openPanels={openPanels} onToggle={handleToggle} />
          ))}
        </Content>
      </div>
    </Page>
  );
};

export default UserGuidePageView;
