describe('CinemaS Black-box - BVA bổ sung (UI)', () => {
  let uiData;

  const getBookingPath = () => {
    const showTimeId = Cypress.env('bvaUiShowTimeId');
    if (!showTimeId) {
      throw new Error('Missing bvaUiShowTimeId in Cypress env configuration');
    }
    return uiData.bookingPathTemplate.replace('{showTimeId}', String(showTimeId));
  };

  const ensureAuthenticatedAndOpenBookingPage = () => {
    const email = Cypress.env('authEmail');
    const password = Cypress.env('authPassword');

    if (!email || !password) {
      throw new Error('Missing authEmail/authPassword in Cypress env configuration');
    }

    cy.loginByUi(uiData.loginPath, uiData.selectors, email, password);
    cy.visit(getBookingPath());
    cy.debugDelay();
  };

  const getSingleAvailableSeats = () => (
    cy.get(uiData.selectors.singleAvailableSeats).filter(':visible')
  );

  const selectFirstNAvailableSingleSeats = (n) => {
    if (n <= 0) {
      return;
    }

    getSingleAvailableSeats().then(($seats) => {
      const seats = $seats.toArray();
      expect(seats.length, 'Available single seats').to.be.gte(n);

      cy.wrap(seats.slice(0, n)).each((seatElement) => {
        cy.wrap(seatElement).click({ force: true });
        cy.debugDelay();
      });
    });
  };

  const assertSelectedSingleSeatCount = (expectedCount) => {
    cy.get(uiData.selectors.selectedSingleSeats).should('have.length', expectedCount);
    const shouldEnableBooking = expectedCount > 0;
    cy.get(uiData.selectors.bookButton).should(shouldEnableBooking ? 'not.be.disabled' : 'be.disabled');
  };

  const openBookingModal = () => {
    cy.get(uiData.selectors.bookButton).should('not.be.disabled').click({ force: true });
    cy.get(uiData.selectors.bookingModalOverlay).should('have.class', 'show');
  };

  const ensureFirstSnackSelected = () => {
    cy.get(uiData.selectors.snackControls).first().as('firstSnackControl');
    cy.get('@firstSnackControl').find(uiData.selectors.chooseSnackButton).then(($chooseButton) => {
      if ($chooseButton.is(':visible')) {
        cy.wrap($chooseButton).click({ force: true });
        cy.debugDelay();
      }
    });
  };

  const setFirstSnackQuantityByCard = (targetQuantity) => {
    expect(targetQuantity, 'Snack quantity').to.be.gte(0);

    if (targetQuantity === 0) {
      ensureFirstSnackSelected();
      cy.get('@firstSnackControl').find(uiData.selectors.snackMinusButton).click({ force: true });
      cy.debugDelay();
      return;
    }

    ensureFirstSnackSelected();
    Cypress._.times(targetQuantity - 1, () => {
      cy.get('@firstSnackControl').find(uiData.selectors.snackPlusButton).click({ force: true });
    });
    cy.debugDelay();
  };

  const assertFirstSnackCardQuantity = (expectedQuantity) => {
    if (expectedQuantity === 0) {
      cy.get('@firstSnackControl').find(uiData.selectors.chooseSnackButton).should('be.visible');
      return;
    }

    cy.get('@firstSnackControl').find(uiData.selectors.snackQuantityInput).should('have.value', String(expectedQuantity));
  };

  before(() => {
    cy.fixture('bva.ui.data').then((fileData) => {
      uiData = fileData;
    });
  });

  beforeEach(() => {
    ensureAuthenticatedAndOpenBookingPage();
  });

  context('Biên số lượng ghế', () => {
    it('[BB-BVA-01][UI] Chọn 1 ghế trống hợp lệ', () => {
      cy.logStep('Chọn 1 ghế trống');
      selectFirstNAvailableSingleSeats(1);
      assertSelectedSingleSeatCount(1);
    });

    it('[BB-BVA-02][UI] Chọn số ghế trống n = A', () => {
      cy.logStep('Chọn toàn bộ ghế trống khả dụng (A)');
      getSingleAvailableSeats().then(($seats) => {
        const totalAvailable = $seats.length;
        expect(totalAvailable).to.be.gt(0);
        selectFirstNAvailableSingleSeats(totalAvailable);
        assertSelectedSingleSeatCount(totalAvailable);
      });
    });

    it('[BB-BVA-03][UI] Chọn 2 ghế trống hợp lệ', () => {
      cy.logStep('Chọn 2 ghế trống');
      selectFirstNAvailableSingleSeats(2);
      assertSelectedSingleSeatCount(2);
    });

    it('[BB-BVA-04][UI] Chọn số ghế trống n = A-1', () => {
      cy.logStep('Chọn số ghế trống ở biên trên A-1');
      getSingleAvailableSeats().then(($seats) => {
        const totalAvailable = $seats.length;
        expect(totalAvailable).to.be.gte(2);
        const target = totalAvailable - 1;
        selectFirstNAvailableSingleSeats(target);
        assertSelectedSingleSeatCount(target);
      });
    });

    it('[BB-BVA-05][UI] Không chọn ghế n = 0', () => {
      cy.logStep('Không chọn ghế nào');
      cy.get(uiData.selectors.selectedSeatsText).should('contain', 'Chưa chọn');
      assertSelectedSingleSeatCount(0);
    });

    it('[BB-BVA-06][UI] Thử chọn số ghế lớn hơn tổng ghế trống (A+1)', () => {
      cy.logStep('Chọn toàn bộ ghế trống, sau đó xác nhận không thể chọn thêm');
      getSingleAvailableSeats().then(($seats) => {
        const totalAvailable = $seats.length;
        expect(totalAvailable).to.be.gt(0);
        selectFirstNAvailableSingleSeats(totalAvailable);
        assertSelectedSingleSeatCount(totalAvailable);
        cy.get(uiData.selectors.singleAvailableSeats).not('.selected').should('have.length', 0);
      });
    });
  });

  context('Biên số lượng snack', () => {
    it('[BB-BVA-07][UI] Chọn snack với số lượng = 1', () => {
      cy.logStep('Chọn snack số lượng 1');
      setFirstSnackQuantityByCard(1);
      assertFirstSnackCardQuantity(1);
    });

    it('[BB-BVA-08][UI] Chọn snack với số lượng = 10', () => {
      cy.logStep('Chọn snack số lượng 10');
      setFirstSnackQuantityByCard(10);
      assertFirstSnackCardQuantity(10);
    });

    it('[BB-BVA-09][UI] Chọn snack với số lượng = 2', () => {
      cy.logStep('Chọn snack số lượng 2');
      setFirstSnackQuantityByCard(2);
      assertFirstSnackCardQuantity(2);
    });

    it('[BB-BVA-10][UI] Chọn snack với số lượng = 9', () => {
      cy.logStep('Chọn snack số lượng 9');
      setFirstSnackQuantityByCard(9);
      assertFirstSnackCardQuantity(9);
    });

    it('[BB-BVA-11][UI] Chọn snack với số lượng = 0', () => {
      cy.logStep('Giảm snack về 0 để hủy chọn');
      setFirstSnackQuantityByCard(0);
      assertFirstSnackCardQuantity(0);
    });

    it('[BB-BVA-12][UI] Chọn snack với số lượng = 11 thì báo lỗi', () => {
      cy.logStep('Tăng snack vượt quá giới hạn 10 trong modal để kiểm tra thông báo lỗi');
      selectFirstNAvailableSingleSeats(1);
      setFirstSnackQuantityByCard(10);
      openBookingModal();

      cy.get(uiData.selectors.modalSnackQuantityInput).first().should('have.value', '10');

      cy.document().then((doc) => {
        const plusButton = doc.querySelector(uiData.selectors.modalSnackPlusButton);
        if (plusButton) {
          cy.wrap(plusButton).click({ force: true });
          return;
        }

        cy.logStep('Không tìm thấy nút cộng trong modal, fallback gọi updateSnackQuantity(0, 1)');
        cy.window().then((win) => {
          expect(typeof win.updateSnackQuantity).to.eq('function');
          win.updateSnackQuantity(0, 1);
        });
      });

      cy.get(uiData.selectors.toast).should('be.visible')
        .and('contain', uiData.expectedMessages.snackQuantityRange);
      cy.get(uiData.selectors.modalSnackQuantityInput).first().should('have.value', '10');
    });
  });
});
