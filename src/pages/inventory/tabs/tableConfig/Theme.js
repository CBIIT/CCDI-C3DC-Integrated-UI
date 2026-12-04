export const tblHeader = {
  MuiTableCell: {
    head: {
      color: '#0F253A',
      position: 'relative',
      fontSize: '17px',
      fontFamily: 'Inter',
      fontStyle: 'normal',
      fontWeight: 700,
      lineHeight: '17px',
      letterSpacing: 'normal',
      textDecoration: 'none',
    },
  },
  MuiTableSortLabel: {
    root: {
      color: '#0F253A',
      position: 'relative',
      fontSize: '17px',
      fontFamily: 'Inter',
      fontStyle: 'normal',
      fontWeight: 700,
      lineHeight: '17px',
      letterSpacing: 'normal',
      textDecoration: 'none',
      '&:hover': {
        color: '#13344A',
      },
      '&:hover $svg': {
      },
    },
  },
  MuiTableRow: {
    head: {
      height: '40px',
      borderBottom: '1px solid #000000',
    },
  },
  MuiCheckbox: {
    colorPrimary: {
      color: '#969696', // Unchecked
      marginLeft: '15px',
      '&.Mui-checked': {
        color: '#6D5F5B', // Checked
      },
      '&.MuiCheckbox-indeterminate': {
        color: '#6D5F5B', // Some rows selected
      },
    },
  },
};

const tblBody = {
  MuiTableRow: {
    root: {
      '&:nth-child(even)': {
        background: '#FFFFFF', // Rows 2, 4, 6…
      },
      '&:nth-child(odd)': {
        background: '#F4F5F5', // Rows 1, 3, 5…
      },
    },
  },
  MuiCheckbox: {
    root: {
      color: '#969696', // Unchecked outline
    },
    colorSecondary: {
      '&.Mui-checked': {
        color: '#6D5F5B', // Checked box
      },
    },
  },
  MuiTableCell: {
    root: {
      minHeight: '45px',
      padding: '5px 5px 5px 20px',
      color: '#004C73',
      borderBottom: 'none',
    },
    paddingCheckbox: {
      width: '48px',
      padding: '0 0 0 19px',
    },
    body: {
      fontFamily: 'Inter',
      fontWeight: 400,
      fontStyle: 'normal',
      fontSize: '16px',
      lineHeight: '17px',
      color: '#24415C',
      '& p': {
        fontFamily: 'Inter',
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: '16px',
        lineHeight: '17px',
      },
      '& a, & a p': {
        fontFamily: 'Inter',
        fontSize: '16px',
        fontWeight: 600,
        fontStyle: 'normal',
        lineHeight: '17px',
        color: '#455299',
        textDecoration: 'underline',
      },
      '&.pubmed_id': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.grant_id': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.study_id': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.sex_at_birth': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.file_name': {
        minWidth: '300px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.study_name': {
        minWidth: '300px',
      },
      '&.md5sum': {
        minWidth: '160px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.num_of_participants': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.num_of_samples': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.num_of_files': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.diagnosis': {
        minWidth: '300px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.anatomic_site': {
        minWidth: '300px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.file_type': {
        minWidth: '200px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
      '&.acl': {
        textAlign: 'center',
      },
      '&.age_at_treatment_start': {
        minWidth: '150px',
        '& p': {
          lineBreak: 'anywhere',
        },
      },
    },
  },
}

export const extendedView = {
  MuiIconButton: {
    root: {
      padding: '0 0 0 0',
    },
  },
  tblTopPgn: {
    MuiTablePagination: {
      root: {
        paddingRight: '50px',
        // borderTop: '1px solid #8A7F7C',
        marginLeft: 'auto',
      },
      caption: {
        fontFamily: 'Open Sans',
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: '12px',
        lineHeight: '14px',
        textTransform: 'uppercase',
      },
      select: {
        fontFamily: 'Open Sans',
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: '12px',
        lineHeight: '14px',
        textTransform: 'uppercase',
      },
      toolbar: {
        minHeight: '40px',
      },
    },
    MuiSelect: {
      select: {
        '&:focus': {
          backgroundColor: '#FFFFFF'
        }
      },
      icon: {
        padding: '2px 0 0 3px',
      },
      iconOpen: {
        padding: '2px 0 0 3px',
      },
    },
    MuiMenu: {
      paper: {
        boxShadow: 'none',
        border: '1px solid #99A1B7',
        background: '#F5F5F5',
      },
      list: {
        paddingTop: '0',
        paddingBottom: '0',
      },
    },
    MuiMenuItem: {
      root: {
        fontFamily: 'Open Sans',
        fontSize: '14px',
        padding: '2px 8px',
        paddingTop: '2px',
        paddingBottom: '2px',
        minHeight: '24px',
      },
    },
    MuiListItem: {
      button: {
        '&:hover': {
          backgroundColor: '#F5F5F5',
          color: 'rgb(96, 121, 123)',
        }
      },
    },
  },
};

export const toolbar = {
  MuiToolbar: {
    root: {
      borderTop: '1px solid #8A7F7C',
      '& div' :{
        fontFamily: 'Open Sans',
        fontSize: '14px',
      }
    },
    regular: {
      '@media (min-width: 600px)': {
        minHeight: '35px',
      },
    },
    gutters: {
      paddingLeft: '24px',
      '@media (min-width: 600px)': {
        paddingLeft: '30px',
      },
    },
  },
};

export const tblPgn = {
  MuiTablePagination: {
    root: {
      paddingRight: '50px',
      marginLeft: 'auto',
      // borderBottom: '1px solid #8A7F7C',
      '&:last-child': {
        paddingRight: '50px',
      }
    },
    toolbar: {
      minHeight: '40px',
    },
    caption: {
      fontFamily: 'Open Sans',
      fontWeight: 400,
      fontStyle: 'normal',
      fontSize: '12px',
      lineHeight: '14px',
      textTransform: 'uppercase',
    },
    select: {
      fontFamily: 'Open Sans',
      fontWeight: 400,
      fontStyle: 'normal',
      fontSize: '12px',
      lineHeight: '14px',
      textTransform: 'uppercase',
    },
  },
  MuiSelect: {
    select: {
      '&:focus': {
        backgroundColor: '#FFFFFF'
      }
    },
    icon: {
      padding: '2px 0 0 3px',
    },
    iconOpen: {
      padding: '2px 0 0 3px',
    },
  },
  MuiMenu: {
    paper: {
      boxShadow: 'none',
      border: '1px solid #99A1B7',
      background: '#F5F5F5',
    },
    list: {
      paddingTop: '0',
      paddingBottom: '0',
    }
  },
  MuiMenuItem: {
    root: {
      fontFamily: 'Open Sans',
      fontSize: '14px',
      padding: '2px 8px',
      paddingTop: '2px',
      paddingBottom: '2px',
      minHeight: '24px',
    }
  },
  MuiListItem: {
    button: {
      '&:hover': {
        backgroundColor: '#F5F5F5',
        color: 'rgb(96, 121, 123)',
      }
    },
  },
};

export const tblContainer = {
  MuiTableContainer: {
    root: {
      width: '100%',
      overflowX: 'auto',
      transform: 'rotateX(180deg)',
      boxShadow: 'none',
      borderRadius: '0',
      
      /* Add top scroll container */
      '&::-webkit-scrollbar': {
        height: '6px',
      },
      '&::-webkit-scrollbar-track': {
        backgroundColor: '#F4EEE5',
      },
      '&::-webkit-scrollbar-thumb': {
        backgroundColor: '#96CFED',
        borderRadius: 0,
      },
      '&::-webkit-scrollbar-thumb:hover': {
        backgroundColor: '#96CFED',
      },
      '&::-webkit-scrollbar-button': {
        display: 'none',
        width: 0,
      },

      /* Add bottom scroll container */
      '& + #addScrollContainer': {
        maxHeight: '6px',
      
        '&::-webkit-scrollbar': {
          height: '6px',
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: '#F4EEE5',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#96CFED',
          borderRadius: 0,
        },
      },
    }
  },
  MuiTable: {
    root: {
      transform: 'rotateX(180deg)',
      width: '100%',
      display: 'table',
      borderSpacing: '0',
      borderCollapse: 'collapse',
      borderTop: '3px solid #8A7F7C',
      borderBottom: '2px solid #8A7F7C',
    },
  },
};

export const themeConfig = {
  tblHeader,
  tblBody,
  tblContainer,
  tblPgn,
  extendedView,
  toolbar,
};
