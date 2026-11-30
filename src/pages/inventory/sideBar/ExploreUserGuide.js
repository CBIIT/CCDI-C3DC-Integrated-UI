import React from 'react';
import styled from 'styled-components';
import { Button, withStyles } from '@material-ui/core';
import styles from './ExploreUserGuideStyle';
import userguideIcon from '../../../assets/icons/Explore_User_Guide_Icon_Teal.svg';
import { useUserGuide } from './UserGuideContext';

const UseGuideButtonContainer = styled.div`
  background-color: #DBF0F3;

  .buttonContainer {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12.5px 0;
  }

  .buttonText {
    color: #415153;
    font-family: "Nunito";
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 8px;
  }
`;

const ExploreUserGuide = ({ classes }) => {
  const { openUserGuide } = useUserGuide();

  return (
    <UseGuideButtonContainer>
      <div className="buttonContainer">
        <Button
          variant="outlined"
          onClick={() => openUserGuide()}
          className={classes.customButton}
          classes={{ root: classes.clearAllButtonRoot }}
        >
          <img src={userguideIcon} alt="user guide icon" />
        </Button>
        <div className="buttonText">Explore the CCDI User Guide</div>
      </div>
    </UseGuideButtonContainer>
  );
};

export default withStyles(styles)(ExploreUserGuide);
