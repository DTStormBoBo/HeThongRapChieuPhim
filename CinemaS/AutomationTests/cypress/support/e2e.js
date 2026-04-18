import './commands';

afterEach(function () {
  const parsedFinalHoldMs = Number(Cypress.env('finalHoldMs'));
  if (Number.isFinite(parsedFinalHoldMs) && parsedFinalHoldMs > 0) {
    cy.wait(Math.floor(parsedFinalHoldMs), { log: false });
  }

  if (this.currentTest.state === 'failed') {
    cy.screenshot(`FAILED-${this.currentTest.title}`);
  }
});

after(() => {
  const parsedFinalSuiteHoldMs = Number(Cypress.env('finalSuiteHoldMs'));
  if (Number.isFinite(parsedFinalSuiteHoldMs) && parsedFinalSuiteHoldMs > 0) {
    cy.wait(Math.floor(parsedFinalSuiteHoldMs), { log: false });
  }
});
