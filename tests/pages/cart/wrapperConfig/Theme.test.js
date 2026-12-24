import { customTheme } from '../../../../src/pages/cart/wrapperConfig/Theme';
import { themeConfig } from '../../../../src/pages/cart/tableConfig/Theme';
import cartStyles from '../../../../src/pages/cart/cartView.style';
import { exportStyles } from '../../../../src/pages/cart/customComponent/exportButton/exportStyles';

describe('cart themes', () => {
  it('should export wrapper and table theme sections', () => {
    expect(customTheme.MuiContainer.root['&.container_outer_layout'].height).toBe('70px');
    expect(themeConfig.tblHeader).toBeDefined();
    expect(themeConfig.tblBody).toBeDefined();
    expect(themeConfig.tblPgn).toBeDefined();
    expect(themeConfig.tblContainer).toBeDefined();
  });

  it('should use the updated cart layout and table styling', () => {
    const styles = cartStyles();
    const pagination = themeConfig.tblPgn.MuiTablePagination;
    const removeLabel = themeConfig.tblHeader.MuiTypography.root['&.del_all_row_text'];
    const exportButtonStyles = exportStyles();

    expect(styles.myFilesWrapper.paddingLeft).toBe('43px');
    expect(styles.myFilesWrapper.paddingRight).toBe('43px');
    expect(styles.myFilesWrapper.paddingBottom).toBe('60px');
    expect(removeLabel.fontSize).toBe('17px');
    expect(pagination.caption.fontFamily).toBe('Open Sans');
    expect(pagination.caption.fontWeight).toBe(400);
    expect(pagination.caption.lineHeight).toBe('14px');
    expect(pagination.caption['&:first-of-type']['&:before'].fontFamily).toBe('Open Sans');
    expect(pagination.caption['&:first-of-type']['&:before'].fontWeight).toBe(400);
    expect(pagination.select.fontFamily).toBe('Open Sans');
    expect(pagination.select.fontWeight).toBe(400);
    expect(pagination.toolbar.alignItems).toBe('center');
    expect(exportButtonStyles.availableDownloadDropdownBtn.marginRight).toBeUndefined();
    expect(exportButtonStyles.availableDownloadDropdownBtnIsOpen.marginRight).toBeUndefined();
  });
});
