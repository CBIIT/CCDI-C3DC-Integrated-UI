
export default () => ({
  customButton: {
    borderRadius: '9px',
    maxWidth: '30px',
    maxHeight: '30px',
    minWidth: '30px',
    minHeight: '30px',
    marginTop: '0px',
    fontSize: 9,
    textTransform: 'none',
    color: '#3d4241',
    marginLeft: '0px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #063134',
    '&:hover': {
      backgroundColor: '#ffffff',
      color: '#337478',
    },
    '&.Mui-disabled': {
      backgroundColor: '#FFFFFF',
      border: '1px solid #063134',
    },
  },
  divider: {
    marginLeft: '0px',
    marginRight: '0px',
    height: '8px',
    '&.divider0': {
      backgroundColor: '#3288A6',
    },
    '&.divider1': {
      backgroundColor: '#C78800',
    },
    '&.divider2': {
      backgroundColor: '#39A28A',
    },
    '&.divider3': {
      backgroundColor: '#9852DC',
    },
    '&.divider4': {
      backgroundColor: '#006B57',
    },
    '&.divider5': {
      backgroundColor: '#862405',
    },
    '&.divider6': {
      backgroundColor: '#3288A6',
    },
    '&.divider7': {
      backgroundColor: '#C78800',
    },
    '&.divider8': {
      backgroundColor: '#974599',
    },
  },
  floatRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#DBF0F3',
    padding: '8px 12.5px',
  },
  resetText: {
    marginTop: '0px',
    color: '#415153',
    fontFamily: 'Nunito',
    fontWeight: 600,
    fontSize: 14,
    lineHeight: '20px',
  },
  resetTextDisabled: {
    marginTop: '0px',
    color: '#415153',
    fontFamily: 'Nunito',
    fontWeight: 600,
    fontSize: 14,
    lineHeight: '8px',
  },
  backdrop: {
    width: '100%',
    zIndex: 99999,
    background: 'rgba(0, 0, 0, 0.1)',
  },
  dashboardContainer: {
    backgroundColor: '#FFFFFF',
  },
  contentBox: {
    paddingTop: '0px',
  },
  content: {
    display: 'flex',
    maxWidth: '1800px',
    margin: 'auto',
    borderLeft: 'thin solid #8A7F7C',
  },
  activeFiltersCount: {
    color: '#415153',
    textAlign: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '35px',
    boxSizing: 'border-box',
    padding: '0 16px 0 4px',
    margin: '0 12.5px 5px',
    borderTop: '#000000 0.5px solid',
    '& span': {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '31px',
      height: '19px',
      boxSizing: 'border-box',
      flexShrink: 0,
      color: '#415153',
      fontSize: '11px',
      border: '0.5px solid #415153',
      padding: '0 4px',
    }
  },
  activeFilterLegend: {
    backgroundColor: '#DBF0F3',
    color: '#312E2E',
    // margin: '0 16px',
    padding: '16px',
    fontStyle: 'italic',
    fontFamily: 'Open Sans',
    fontWeight: 400,
    fontSize: 14,
    '& svg': {
      marginLeft: '8px',
    }
  },
  sideBarCover: {
    marginLeft: '-100px',
    width: '100px',
    backgroundColor: 'red',
    position: 'absolute',
  },
  sideBar: {
    width: '262px',
    overflowX: 'hidden',
    borderBottom: 'thin solid #8A7F7C',
    overflow: 'auto',
    zIndex: '99',
    position: 'relative',
    backgroundColor: '#FFFFFF',
  },
  sideBarMenuSider: {
    width: '262px',
  },
  sidebarActions: {
    backgroundColor: '#DBF0F3',
    display: 'flow-root',
    borderBottom: '1px solid #000000',
  },
  siderContent: {
    listStyle: 'none',
    padding: '0px',
    margin: '0px',
    backgroundColor: '#FFFFFF',
    '& li': {
      height: '50px',
      lineHeight: '50px',
      padding: '0 5px 0 13px',
      minHeight: '48px',
      paddingLeft: '14px',
      marginBottom: '-1px',
      paddingRight: '14px',
    }
  },
  categoryContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '100%',
  },
  categoryTitleContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  facetCategory: {
    cursor: 'pointer',
    '&:hover': {
      opacity: '0.8',
    }
  },
  facetCategoryActive: {
    cursor: 'pointer',
    backgroundColor: '#00546e',
  }, 
  categoryIcon: {
    lineHeight: '22px',
    fontSize: '22px',
    verticalAlign: '-5px',
  },
  categoryTitle: {
    color: '#000000',
    fontSize: '18.5px',
    fontFamily: 'Poppins',
    fontWeight: 500,
    marginLeft: '3px',
    marginRight: '6px',
    letterSpacing: '-0.02em',
    justifyContent: 'space-between',
    textTransform: 'uppercase',
  },
  sidebarMenuContentPanel: {
    width: '270px',
    padding: '16px 16px 0 16px',
  },
  contentPanelHeader: {
    display: 'flex',
    justifyContent: 'flex-end',
    fontSize: '14px',
    backgroundColor: '#FFFFFF',
    height: '25px',
    padding: '10px 10px 0',
    boxSizing: 'border-box',
    cursor: 'pointer',
    marginRight: 0,
    '& a': {
      width: '16px',
      '& svg': {
        width: '16px',
        height: '16px',
      }
    }
  },
  contentPanelBody: {
    marginTop: 0,
    backgroundColor: '#ffffff',
  },
  rightContent: {
    width: 'calc(100% - 540px)',
    position: 'relative',
    borderRight: 'thin solid #8A7F7C',
    borderLeft: 'thin solid #8A7F7C',
  },
  goToCartLink: {
    fontFamily: 'Lato',
    fontSize: '12px',
    textAlign: 'right',
    height: '65px',
    padding: '5px 100px 0 0',
    '& a': {
      color: '#3E6886',
      borderBottom: '1px solid #3E6886',
      textDecoration: 'none',
      '&:hover': {
        textDecoration: 'underline',
      }
    }
  },
});
