Cypress.Commands.add('logStep', (message) => {
  cy.task('log', `[STEP] ${message}`);
});

Cypress.Commands.add('debugDelay', () => {
  const parsedDelay = Number(Cypress.env('stepDelayMs'));
  if (Number.isFinite(parsedDelay) && parsedDelay > 0) {
    cy.wait(Math.floor(parsedDelay), { log: false });
  }
});

Cypress.Commands.add('smartGet', (selectors) => {
  const selectorList = Array.isArray(selectors) ? selectors : [selectors];

  return cy.document().then((doc) => {
    const matchedSelector = selectorList.find((selector) => doc.querySelector(selector));

    if (!matchedSelector) {
      throw new Error(`Cannot find element. Candidate selectors: ${selectorList.join(' | ')}`);
    }

    return cy.get(matchedSelector);
  });
});

Cypress.Commands.add('assertAnyText', (candidates) => {
  const normalizeText = (value) => String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const normalizedCandidates = candidates.map((value) => normalizeText(value));

  cy.get('body').invoke('text').then((text) => {
    const normalizedText = normalizeText(text);
    const matched = normalizedCandidates.some((token) => normalizedText.includes(token));
    expect(matched, `Expect any of tokens: ${normalizedCandidates.join(', ')}`).to.eq(true);
  });
});

Cypress.Commands.add('assertHtml5ValidationMessage', (selectors) => {
  cy.smartGet(selectors).then(($input) => {
    const element = $input[0];
    expect(element.checkValidity()).to.eq(false);
    expect(String(element.validationMessage || '').trim().length > 0).to.eq(true);
  });
});

Cypress.Commands.add('assertInputValidationTriggered', (selectors) => {
  cy.smartGet(selectors).then(($input) => {
    const element = $input[0];
    const ariaInvalid = String(element.getAttribute('aria-invalid') || '').toLowerCase() === 'true';
    const hasValidationErrorClass = String(element.className || '').includes('input-validation-error');
    const hasNativeValidationMessage = String(element.validationMessage || '').trim().length > 0;

    const triggered = ariaInvalid || hasValidationErrorClass || hasNativeValidationMessage;
    expect(
      triggered,
      'Expected input validation to be triggered (aria-invalid / input-validation-error / native validation message)'
    ).to.eq(true);
  });
});

Cypress.Commands.add('loginByUi', (loginPath, selectors, email, password) => {
  cy.session([email, password], () => {
    cy.logStep('Navigate to login page');
    cy.visit(loginPath);
    cy.debugDelay();

    cy.smartGet(selectors.email).clear().type(email, { log: false });
    cy.debugDelay();
    cy.smartGet(selectors.password).clear().type(password, { log: false });
    cy.debugDelay();
    cy.smartGet(selectors.submit).click();
    cy.debugDelay();

    cy.url().should('not.include', loginPath);
  });
});

Cypress.Commands.add('postWithRetry', (endpoint, payload, retries) => {
  const requestOnce = () => cy.request({
    method: 'POST',
    url: endpoint,
    body: payload,
    failOnStatusCode: false
  });

  const attempt = (remaining) => requestOnce().then((response) => {
    const serverError = response.status >= 500;
    if (serverError && remaining > 0) {
      cy.logStep(`Retry ${endpoint}, remaining ${remaining}`);
      return attempt(remaining - 1);
    }
    return response;
  });

  return attempt(retries);
});
