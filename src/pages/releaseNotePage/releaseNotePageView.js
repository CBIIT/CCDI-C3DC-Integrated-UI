import React, { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';
import { withStyles, Collapse, Tooltip, ClickAwayListener } from '@material-ui/core';
import ReactHtmlParser from "html-react-parser";
// import { releaseNotesList } from '../../bento/newsData';
import ArrowDownIcon from '../../assets/about/Arrow_Down_Black_Icon.svg';
import versionHistoryChevron from '../../assets/releaseNotes/versionHistoryChevron.svg';
import PDFIcon from '../../assets/icons/pdf_icon.svg'; 
import PDFIconMobile from '../../assets/icons/pdf_icon_mobile.svg';
import ClinicalTrialsIcon from '../../assets/about/Release_Clinical_Icon.svg';
import GenomicsIcon from '../../assets/about/Release_Genomics_Icon.svg';
import ImagingIcon from '../../assets/about/Release_Imaging_Icon.svg';
import XenograftIcon from '../../assets/about/Release_Xenograft_Icon.svg';
import EpidemiologicIcon from '../../assets/about/Release_Epidemiologic_Icon.svg';
import CellLinesIcon from '../../assets/about/Release_CellLines_Icon.svg';
import headerImage from '../../assets/releaseNotes/headerImage.webp';

const SiteUpdateResultContainer = styled.div`
    margin: 0 16px;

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
        margin-bottom: 60px;
        border-radius: 0 0 20px 20px;
    }

    .titleText {
      padding: 0 20px;
      color: #FFFFFF;
      text-align: center;
      font-family: Poppins;
      font-size: 35px;
      font-style: normal;
      font-weight: 600;
      line-height: 35px; /* 100% */
      letter-spacing: 0.7px;
    }

    .siteUpdateContext {
      display: flex;
      margin: 0 calc(50% - 590px);
    }

    @media (min-width: 1420px) {
      width: 1380px;
      margin: 0 auto;

      .siteUpdateContext {
        display: flex;
        margin: 0 100px;
      }
    }

    @media (max-width: 1230px) {
      .titleContainer {
        max-width: none;
      }

      .siteUpdateContext {
        margin: 0;
      }
    }

    @media (max-width: 767px) {
      margin: 0 14px;

      .siteUpdateContext {
        display: block;
        margin: 0 6px;
      }

      .titleContainer {
        margin-bottom: 37px;
      }

    }
`;

const SiteUpdateResultContext = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;
  padding: 0 0 50px 0;
`;

const NavContainer = styled.div`
  padding: 0 0 50px 0;
  margin-right: 30px;
  border-top: 7.6px solid #1F939D;

  .navListContainer {
    box-sizing: border-box;
    width: 262px;
    margin: 0;
    padding-left: 0;
  }

  .releaseVersionHistory {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .mobileBtn {
    box-sizing: border-box;
    width: 100%;
    color: #0A5E63;
    height: 41px;
    padding: 0 8px;
    border: 0;
    border-radius: 2px;
    background: #FFFFFF;
    text-align: left;
    font-family: Poppins;
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    display: none;

    :hover {
      cursor: pointer;
    }
  }

  .navTitle {
    color: #000000;
    font-family: Poppins;
    font-size: 18.5px;
    font-style: normal;
    font-weight: 500;
    line-height: 106.523%; /* 19.707px */
    letter-spacing: -0.37px;
    text-transform: uppercase;
    background: #F4F4F4;
    padding: 15px 0 15px 20px;
    border-left: 0.5px solid #969696;
    border-right: 0.5px solid #969696;
  }

  .dateSubListContainer {
    list-style-type: none;
    border-left: 0.5px solid #969696;
    border-right: 0.5px solid #969696;
  }

  .yearTitle {
    display: flex;
    align-items: center;
    border-top: 0.5px solid #969696;
    color: #000000;
    font-family: Poppins;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -0.32px;
    text-transform: lowercase;
    background: #FFFFFF;
    padding: 10px 20px;

    :hover {
      cursor: pointer;
    }
  }

  .arrowIcon {
    display: inline-block;
    width: 11px;
    height: 11px;
    margin-right: 10px;
    object-fit: contain;
    object-position: center;
    transform-origin: center;
    transition: transform 0.2s ease;
  }

  .arrowIconCollapsed {
    transform: rotate(-90deg);
  }

  .dateSubList {
    padding: 0;
  }

  .dateListItem {
    list-style-type: none;
    box-sizing: border-box;
    height: 28px;
    padding: 0 25px;
    background: #F4F4F4;
    margin-bottom: 4px;

    :last-child {
      margin-bottom: 0;
    }

    :hover {
      cursor: pointer;
    }
  }

  .dateListItem[data-release-type='app & data'] {
    background: #E2F6F2;
  }

  .dateListItem[data-release-type='app only'] {
    background: #D9F3FF;
  }

  .dateListItem[data-release-type='data only'] {
    background: #ECF2FF;
  }

  .dateListItem.isSelected,
  .dateListItem:hover {
    background: #CCEDE7;
    border-left: 2px solid #136071;
  }

  .dateListItem.isSelected[data-release-type='data only'],
  .dateListItem[data-release-type='data only']:hover {
    background: #DBE5FA;
    border-left-color: #455299;
  }

  .dateListItem.isSelected[data-release-type='app only'],
  .dateListItem[data-release-type='app only']:hover {
    background: #C2E8FA;
  }

  .dateListItem.isSelected .dateListVersionNumber,
  .dateListItem:hover .dateListVersionNumber {
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .dateListItemContainer {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 57px;
    align-items: center;
    height: 100%;
  }
  .dateListVersionText {
    color: #000000;
    font-family: Poppins, sans-serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 300;
    line-height: 16px;
    white-space: nowrap;
    text-align: center;
  }
  .dateListReleaseType {
    color: #136071;
    font-family: Nunito, sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 16px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .dateListItem[data-release-type='data only'] .dateListReleaseType {
    color: #455299;
  }
  .dateListItemText {
    color: #136071;
    text-align: right;
    font-family: Nunito, sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 16px;
    white-space: nowrap;
  }

  .bottomLine {
    border-top: 0.5px solid #969696;
  }

  @media (max-width: 1023px) {
    .dateListItemContainer {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .dateListItemText {
      display: none;
    }

    .navListContainer {
      width: 182px;
      margin: 0;
      padding-left: 0;
    }
  }

  @media (max-width: 767px) {
    border-top: none;
    position: relative;
    height: 45px;
    padding: 0;
    margin: 0 0 27px;
    z-index: 999;

    .dateListItemContainer {
      grid-template-columns: 90px minmax(0, 1fr) 57px;
    }

    .dateListItemText {
      display: block;
    }

    .mobileBtn {
      display: flex;
    }

    .tabDropIcon {
      display: block;
      width: 20px;
      height: 10px;
      flex-shrink: 0;
      transition: transform 0.2s ease;
    }

    .tabDropIconOpen {
      transform: rotate(180deg);
    }

    .navTitle {
      display: none;
    }

    .navListContainer {
      width: 100%;
      border: 2px solid #08838D;
      border-radius: 4px;
      background: white;
    }

    .yearTitle {
      border-top: 1px solid #969696;
      // border-bottom: 1px solid #969696;
    }
  }
`;

const SiteUpdateItem = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  scroll-margin: 200px;
  border-radius: 0px 20px;
  border: 1px solid #969696;
  background: #FFFFFF;
  overflow: hidden;

`;

const SiteUpdateCard = styled.div`
    padding: 33px 37px;

    .cardHeaderContainer {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        border-bottom: 0.5px solid #00838F;
        padding-bottom: 15px;
    }

    .cardHeaderContainer > div:first-child {
        min-width: 0;
        flex: 1;
    }

    .cardTitleContainer {
        color: #00838F;
        font-family: Poppins;
        font-size: 20px;
        font-style: normal;
        font-weight: 500;
        line-height: 28px;
        letter-spacing: 0.4px;
        margin: 0 0 5px;
        overflow-wrap: anywhere;
    }

    .cardDateContainer {
        color: #000000;
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 300;
        line-height: 24px; /* 184.615% */
        text-transform: uppercase;
    }

    @media (max-width: 767px) {
      padding: 20px;
    }
`;

const DataContentType = styled.div`
  font-size: 3rem;
  line-height: 23px;
  border-bottom: 0.5px solid #00838F;
  margin: 0px 0px 10px 0px;
  padding: 10px 0;

  .typeIcon {
    margin-right: 18px;
  }

  .typeIcon:hover {
    cursor: pointer;
  }
`;

const SiteUpdateExport = styled.div`
    flex-shrink: 0;
    height: 41px;
    background: #05555C;
    border-radius: 5px;
    margin-left: auto;

    .spanText {
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-sizing: border-box;
        width: 167px;
        height: 100%;
        padding: 10px 25px 10px 39px;
        color: #FFFFFF;
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 600;
        line-height: 16px; /* 133.333% */
        letter-spacing: 0.24px;
        text-transform: uppercase;
    }

    .spanText:hover {
      cursor: pointer;
    }

    .downloadPDFText {
      margin-right: 12px;
    }
    .downloadPDFImg {
      display: flex;
      align-items: center;
    }
    .downloadPDFImg img {
      display: block;
    }

    @media (max-width: 767px) {
      width: 45px;

      .spanText {
        width: 100%;
        padding: 0;
        justify-content: center;
      }

      .downloadPDFText {
        display: none;
      }
    }
`;

const SiteUpdateCardDescription = styled.div`
    color: #000000;
    font-family: Inter, sans-serif;
    font-size: 18px;
    font-weight: 400;
    line-height: 24px;
    padding: 16px 0 0 15px;

    a {
        color: #136071;
        text-decoration: underline;
        overflow-wrap: anywhere;
    }

    p {
      margin: 0 0 12px;
    }

    h2, h3 {
      font-family: Poppins, sans-serif;
      font-style: normal;
    }

    h2 {
      color: #05555C;
      font-size: 20px;
      font-weight: 400;
      line-height: 28px;
      margin: 16px 0 8px;
      padding-top: 12px;
      border-top: 1px solid #D9D9D9;
    }

    h2:first-child {
      margin-top: 0;
      padding-top: 0;
      border-top: 0;
    }

    h3 {
      color: #494949;
      font-size: 18px;
      font-weight: 600;
      line-height: 26px;
      margin: 12px 0 8px;
    }

    h3,
    .releaseSubsection > p {
      margin-inline-start: 26px;
    }

    ul {
      margin: 0 0 12px;
      padding-inline-start: 60px;
    }

    li {
      font-family: Inter, sans-serif;
      font-weight: 400;
      line-height: 24px;
    }

    li.releaseListGroup {
      // list-style: none;
      margin: 12px 0 0;
      // color: #494949;
      // font-family: Poppins, sans-serif;
      // font-weight: 600;
    }

    ul ul > li.releaseListGroup {
      list-style-type: disc;
    }
    
    strong {
      color: #494949;
    }

    .releaseListGroup > ul {
      margin: 8px 0 12px;
      padding-inline-start: 27px;
      color: #000000;
      list-style-type: disc;
    }

    @media (max-width: 767px) {
      padding-left: 0;

      h3,
      .releaseSubsection > p {
        margin-inline-start: 7px;
      }
    }
`;

const ReleaseNotesPageView = ( {releaseNotesList} ) => {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [siteUpdateNav, setSiteUpdateNav] = useState([]);
    const [open, setOpen] = useState([]);
    const [mobile, setMobile] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const anchorRef = useRef(null);

    const iconSrc = {
      Clinical: ClinicalTrialsIcon,
      'Genomics/Omics': GenomicsIcon,
      Imaging: ImagingIcon,
      Xenograft: XenograftIcon,
      Epidemiologic: EpidemiologicIcon,
      'Cell Lines': CellLinesIcon,
    };

    const iconAlt = {
      Clinical: 'Icon of a folder with plus sign',
      'Genomics/Omics': 'DNA helix icon',
      Imaging: 'Outline icon of a person going through an MRI scan',
      Xenograft: 'Outline icon of a lab mouse with a syringe injecting into its back, representing medical or scientific research.',
      Epidemiologic: 'Globe icon with a plus sign, representing global data types',
      'Cell Lines': 'Outline icon of petri dish with bacteria',
    };
    // const formatDate = (date) => {
    //     const dateData = `${date.substring(5, 7)}/${date.substring(8, 10)}/${date.substring(0, 4)}`;
    //     const newDate = new Date(dateData);
    //     const newDateArr = newDate.toDateString().split(' ');
    //     const month = newDate.toLocaleString('default', { month: 'long' });
    //     const newDateFormat = month.concat(' ', newDateArr[2], ', ', newDateArr[3]);
    //     return newDateFormat;
    // };

    const createNav = () => {
        const NavList = [];
        let SubObj = null;
        let SubList = [];
        let prevYear = 0;
        for (let i = 0; i < releaseNotesList.length; i += 1) {
          const dateStr = releaseNotesList[i].date.trim();
          const currYear = (dateStr.match(/\d{4}/) || [])[0];
          const fullMonth = dateStr.split(" ")[0];
          const newDate = currYear
            ? `${fullMonth.substring(0, 3).toUpperCase()} ${currYear.slice(-2)}`
            : dateStr;
          const yearObj = {};
          // const newDateFormat = formatDate(date);
          if (prevYear !== currYear) {
            if (SubObj) {
              SubObj.list = SubList;
              NavList.push(SubObj);
            }
            SubList = [];
            SubObj = {};
            SubObj.year = currYear;
            prevYear = currYear;
          }
          yearObj.version = releaseNotesList[i].version;
          yearObj.releaseType = releaseNotesList[i].releaseType;
          yearObj.date = newDate;
          yearObj.index = i;
          SubList.push(yearObj);
          if (i === releaseNotesList.length - 1) {
            SubObj.list = SubList;
            NavList.push(SubObj);
          }
        }
        return NavList;
    };

    const resizeHandler = () => {
      if (window.innerWidth > 767) {
        setMobile(false);
      } else {
        setMobile(true);
      }
  };

    useEffect(() => {
            window.addEventListener('resize', resizeHandler);
            resizeHandler();
            return () => {
              window.addEventListener('resize', resizeHandler);
            };
        }, []);

    useEffect(() => {
      // if (releaseNotesList.length > 0) {
      //   if (hash !== '') {
      //     const id = hash.replace('#', '');
      //     const element = document.getElementById(id);
      //     if (element) element.scrollIntoView({ behavior: 'smooth'});
      //   }
      // }
      setSiteUpdateNav(createNav());
    }, [releaseNotesList]);

    useEffect(() => {
      if (siteUpdateNav.length > 0) {
        let openArr = [];
        const currentUrl = window.location.href;
        const urlArr = currentUrl.split("#");
        let openYear = siteUpdateNav[0].year;
        if (urlArr.length > 1) {
          openYear = urlArr[1].slice(-4);
          const ids = releaseNotesList.map( (item) => item.id);
          const urlIdx = ids.indexOf(urlArr[1]);
          setSelectedIdx(urlIdx);
        }
        for (let i = 0; i < siteUpdateNav.length; i += 1) {
          if (openYear === siteUpdateNav[i].year) {
            openArr[i] = true;
          } else {
            openArr[i] = false;
          }
        }
        setOpen(openArr);
      }
    }, [siteUpdateNav]);

    const handleViewPDF = () => {
        window.open('/C3DC_Release_Notes.pdf', '_blank');
    };

    const handleClick = (idx) => {
      const newOpen = Object.assign([], open);
      newOpen[idx] = !newOpen[idx];
      setOpen(newOpen);
    };

    const onClickDropdownItem = (idx) => {
      setSelectedIdx(idx);
      setDropdownOpen(false);
    }

    const handleClose = (event) => {
      if (anchorRef.current && anchorRef.current.contains(event.target)) {
          return;
      }
      setDropdownOpen(false);
    };

    const LightTooltip = withStyles(() => ({
      arrow: {
        color: 'white',
        "&:before": {
          border: "1px solid #676767"
        },
      },
      tooltip: {
        backgroundColor: 'white',
        border: '1px solid #676767',
        color: '#000000',
        fontFamily: 'Poppins',
        fontSize: 13,
        fontWeight: 400,
        letterSpacing: '-0.13px',
      },
    }))(Tooltip);
    

    return (
        <SiteUpdateResultContainer>
            <div className='titleContainer'><div className='titleText'>Release Notes</div></div>
            <div className='siteUpdateContext'>
              <NavContainer>
                <ClickAwayListener onClickAway={handleClose}>
                  <div className="navListContainer">
                    <button
                      type="button"
                      className="mobileBtn"
                      ref={anchorRef}
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                          setDropdownOpen(false);
                          anchorRef.current.focus();
                        }
                      }}
                      aria-expanded={dropdownOpen}
                      aria-controls="release-version-history"
                    >
                      Version History
                      <img className={dropdownOpen ? 'tabDropIcon tabDropIconOpen' : 'tabDropIcon'} src={versionHistoryChevron} alt="" aria-hidden="true" />
                    </button>
                    <div className="navTitle">Release Note</div>
                    <ul id="release-version-history" className="releaseVersionHistory" hidden={mobile && !dropdownOpen}>
                  {
                    siteUpdateNav.map((subObj, objidx) => {
                      const objkey = `obj_${objidx}`;
                      return (
                        <li key={objkey} className="dateSubListContainer">
                          <div
                            className="yearTitle"
                            onClick={() => handleClick(objidx)}
                            style={open[objidx] && mobile ? {borderBottom: '1px solid #969696'} : null}
                          >
                            <img
                              className={open[objidx] ? 'arrowIcon' : 'arrowIcon arrowIconCollapsed'}
                              src={ArrowDownIcon}
                              alt={open[objidx] ? 'Collapse year' : 'Expand year'}
                            />
                            <span>{subObj.year}</span>
                          </div>
                          <Collapse in={open[objidx]}>
                            <ul className="dateSubList">
                            {
                              subObj.list.map((navItem, yearidx) => {
                                const yearkey = `obj_${yearidx}`;
                                return (
                                  <li
                                    key={yearkey}
                                    className={`dateListItem${selectedIdx === navItem.index ? ' isSelected' : ''}`}
                                    data-release-type={navItem.releaseType}
                                    aria-current={selectedIdx === navItem.index ? 'true' : undefined}
                                  >
                                    <div className='dateListItemContainer' onClick={() => onClickDropdownItem(navItem.index)}>
                                      <div className="dateListReleaseType">{navItem.releaseType || 'Release'}</div>
                                      <div className="dateListVersionText">
                                        <span className="dateListVersionNumber">{navItem.version}</span>
                                      </div>
                                      <div className="dateListItemText">{navItem.date}</div>
                                    </div>
                                  </li>
                                );
                              })
                            }
                            </ul>
                          </Collapse>
                        </li>
                      );
                    })
                  }
                    <li className='bottomLine' aria-hidden="true" />
                    </ul>
                  </div>
                </ClickAwayListener>
              </NavContainer>
              <SiteUpdateResultContext>
                  <SiteUpdateItem id={`post${releaseNotesList[selectedIdx].id}`}>
                      <SiteUpdateCard>
                          <div className='cardHeaderContainer'>
                              <div>
                                  <h1 className="cardTitleContainer" id={`${releaseNotesList[selectedIdx].id}_title`} title={releaseNotesList[selectedIdx].version}>{releaseNotesList[selectedIdx].title}</h1>
                                  <div className="cardDateContainer" id={`${releaseNotesList[selectedIdx].id}_date`}>{releaseNotesList[selectedIdx].date}</div>
                                  <div id={`${releaseNotesList[selectedIdx].id}_version`} style={{display: 'none'}}>{releaseNotesList[selectedIdx].version}</div>
                              </div>
                              <SiteUpdateExport>
                                  <div className="spanText" onClick={handleViewPDF}>
                                      <div className='downloadPDFText'>VIEW PDF</div>
                                      <div className='downloadPDFImg'>
                                        <picture>
                                          <source media="(max-width: 767px)" srcSet={PDFIconMobile} />
                                          <img src={PDFIcon} alt="view pdf icon" />
                                        </picture>
                                      </div>
                                  </div>
                              </SiteUpdateExport>
                          </div>
                          { releaseNotesList[selectedIdx].contentType
                          && (
                            <DataContentType>
                              {
                                releaseNotesList[selectedIdx].contentType.split(",").map((type, typeidx) => {
                                  const typekey = `update_${typeidx}`;
                                  const newType = type.trim();
                                  return (
                                    <LightTooltip
                                      key={typekey}
                                      title={newType}
                                      arrow
                                      PopperProps={{ style: { marginTop: -8 } }}
                                    >
                                      <img src={iconSrc[newType]} className= "typeIcon" alt={iconAlt[newType]} />
                                    </LightTooltip>
                                  );
                                })
                              }
                            </DataContentType>
                          )}
                          <SiteUpdateCardDescription id={`${releaseNotesList[selectedIdx].id}_desc`}>
                              {ReactHtmlParser(releaseNotesList[selectedIdx].fullText)}
                          </SiteUpdateCardDescription>
                      </SiteUpdateCard>
                  </SiteUpdateItem>
              </SiteUpdateResultContext>
            </div>
        </SiteUpdateResultContainer>
    );
};

export default ReleaseNotesPageView;
