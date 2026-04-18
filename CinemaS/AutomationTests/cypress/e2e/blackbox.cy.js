describe('CinemaS Black-box - Cypress', () => {
  let cypressData;

  const getCaseById = (cases, id) => {
    const matched = cases.find((item) => item.id === id);
    if (!matched) {
      throw new Error(`Cannot find test data for ${id}`);
    }
    return matched;
  };

  before(() => {
    cy.fixture('blackbox.data').then((fileData) => {
      cypressData = fileData;
    });
  });

  context('BB-EP - Kiểm tra xác thực đăng nhập', () => {
    const setInputValue = (selectors, value) => {
      cy.smartGet(selectors).clear().then(($input) => {
        const normalizedValue = String(value ?? '');
        if (normalizedValue.length > 0) {
          cy.wrap($input).type(normalizedValue);
        }
      });
      cy.debugDelay();
    };

    const executeLoginValidation = (caseId, shouldAssertBodyText) => {
      const caseData = getCaseById(cypressData.loginCases, caseId);

      cy.logStep(`Execute ${caseId}: ${caseData.description}`);
      cy.visit(cypressData.loginPath);
      cy.debugDelay();
      setInputValue(cypressData.selectors.email, caseData.input.email);
      setInputValue(cypressData.selectors.password, caseData.input.password);
      cy.smartGet(cypressData.selectors.submit).click();
      cy.debugDelay();

      if (shouldAssertBodyText) {
        cy.assertAnyText(caseData.expectedTextCandidates);
      }
    };

    it('[BB-EP-04] Hiển thị lỗi xác thực khi để trống email', () => {
      executeLoginValidation('BB-EP-04', false);
      cy.url().should('include', cypressData.loginPath);
      cy.assertInputValidationTriggered(cypressData.selectors.email);
    });

    it('[BB-EP-05] Hiển thị lỗi xác thực khi để trống mật khẩu', () => {
      executeLoginValidation('BB-EP-05', false);
      cy.url().should('include', cypressData.loginPath);
      cy.assertInputValidationTriggered(cypressData.selectors.password);
    });

    it('[BB-EP-06] Hiển thị lỗi xác thực khi email sai định dạng', () => {
      executeLoginValidation('BB-EP-06', false);
      cy.url().should('include', cypressData.loginPath);
      cy.assertInputValidationTriggered(cypressData.selectors.email);
    });
  });

});
