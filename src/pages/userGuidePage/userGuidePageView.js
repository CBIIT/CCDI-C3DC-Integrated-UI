import React, { useState } from 'react';
import styled from 'styled-components';
import ReactHtmlParser from 'html-react-parser';
import PDFIcon from '../../assets/icons/pdf_icon.svg';
import PDFIconMobile from '../../assets/icons/pdf_icon_mobile.svg';
import headerImage from '../../assets/releaseNotes/headerImage.webp';

const SECTION_SCROLL_OFFSET_PX = 70;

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

    .titleContainer {
      max-width: none;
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

const Nav = styled.nav`
  box-sizing: border-box;
  width: 267px;
  min-width: 267px;
  margin-right: 28px;
  color: #477C90;

  .navTitle {
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 17px;
    line-height: 20px;
    letter-spacing: 0.02em;
    margin-bottom: 20px;
  }

  .navTopicItem,
  .navTopicItemSelected {
    display: block;
    width: 100%;
    margin: 0 0 20px;
    padding: 0;
    border: 0;
    background: transparent;
    text-align: left;
    color: #477C90;
    font-family: Inter, sans-serif;
    font-weight: 400;
    font-size: 16px;
    letter-spacing: 0.01em;
    line-height: 19px;
    cursor: pointer;
  }

  .navTopicItemSelected {
    font-weight: 600;
  }

  @media (max-width: 767px) {
    width: 100%;
    min-width: 0;
    margin-right: 0;
    margin-bottom: 24px;
  }
`;

const Content = styled.div`
  flex: 1;
  min-width: 0;
  position: relative;
  height: 1024px;
  overflow: auto;
  padding: 0 24px 32px 8px;

  &::-webkit-scrollbar {
    width: 7px;
    border-width: 0 1px 1px 1px;
    border-style: solid;
    border-color: #B0B0B0;
  }

  &::-webkit-scrollbar-track {
    background-color: #CECECE;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #2D83B1;
  }

  .contentHeader {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 8px;
  }

  .contentTitle {
    margin: 0;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 30px;
    line-height: 38px;
    color: #05555C;
  }

  .sectionTitle {
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 25px;
    line-height: 27px;
    letter-spacing: -0.02em;
    margin: 20px 0;
    color: #007A85;
  }

  .contentContainer {
    font-family: Inter, sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 22px;
    color: #000000;
  }

  .contentContainer p {
    margin: 0 0 12px;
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

  .contentContainer .sectionSubTitle {
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 22px;
    line-height: 26px;
    letter-spacing: -0.02em;
    margin: 8px 0 20px;
    color: #007A85;
  }

  .contentContainer .figureContainer {
    text-align: center;
    margin-top: 18px;
    margin-bottom: 6px;
  }

  .contentContainer .figureImage {
    display: block;
    max-width: 85%;
    height: auto;
    margin: 0 auto;
  }

  .contentContainer .figureText {
    font-family: Inter, sans-serif;
    font-size: 14px;
    font-style: italic;
    font-weight: 500;
    line-height: 18px;
    letter-spacing: -0.02em;
    text-align: center;
    margin-bottom: 18px;
  }

  @media (max-width: 767px) {
    height: auto;
    overflow: visible;
    padding: 0 0 24px;
  }
`;

const ViewPdf = styled.button`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 167px;
  height: 41px;
  padding: 10px 25px 10px 39px;
  border: 0;
  border-radius: 5px;
  background: #05555C;
  color: #FFFFFF;
  font-family: Inter, sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.24px;
  text-transform: uppercase;
  cursor: pointer;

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
    padding: 0;
    justify-content: center;

    .downloadPDFText {
      display: none;
    }
  }
`;

const UserGuidePageView = ({ pageTitle, sections }) => {
  const [selectedId, setSelectedId] = useState('');

  const handleViewPDF = () => {
    window.open('/user-guide.pdf', '_blank');
  };

  const handleNavClick = (section) => {
    setSelectedId(section.id);
    const contentElement = document.getElementById('UserGuideContentSection');
    const element = document.getElementById(section.id);
    if (contentElement && element) {
      contentElement.scrollTo({
        top: element.offsetTop - SECTION_SCROLL_OFFSET_PX,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Page>
      <div className="titleContainer">
        <div className="titleText">User Guide</div>
      </div>
      <div className="guideContext">
        <Nav aria-label="User guide topics">
          <div className="navTitle">USER GUIDE TOPICS</div>
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              className={selectedId === section.id ? 'navTopicItemSelected' : 'navTopicItem'}
              aria-current={selectedId === section.id ? 'true' : undefined}
              onClick={() => handleNavClick(section)}
            >
              {section.title}
            </button>
          ))}
        </Nav>
        <Content id="UserGuideContentSection">
          <div className="contentHeader">
            <h1 className="contentTitle">{pageTitle}</h1>
            <ViewPdf type="button" onClick={handleViewPDF}>
              <span className="downloadPDFText">View PDF</span>
              <span className="downloadPDFImg">
                <picture>
                  <source media="(max-width: 767px)" srcSet={PDFIconMobile} />
                  <img src={PDFIcon} alt="" />
                </picture>
              </span>
            </ViewPdf>
          </div>
          {sections.map((section) => (
            <div key={section.id}>
              <h2 id={section.id} className="sectionTitle">{section.title}</h2>
              <div className="contentContainer">
                {ReactHtmlParser(section.html)}
              </div>
            </div>
          ))}
        </Content>
      </div>
    </Page>
  );
};

export default UserGuidePageView;
