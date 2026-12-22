// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })

// Load axe-core into the page under test. Call after cy.visit().
Cypress.Commands.add('injectAxe', () => {
    cy.readFile('node_modules/axe-core/axe.min.js', { log: false })
        .then((source) => {
            cy.window({ log: false }).then((win) => win.eval(source));
        });
});

// Fail the test if axe finds any accessibility violations on the page.
Cypress.Commands.add('checkA11y', () => {
    cy.window({ log: false })
        .then((win) => win.axe.run(win.document))
        .then(({ violations }) => {
            const details = violations.map((violation) => {
                const targets = violation.nodes
                    .flatMap((node) => node.target)
                    .join(', ');
                return `${violation.id}: ${violation.help} (${targets})`;
            });
            assert.equal(
                violations.length, 0,
                ['accessibility violations', ...details].join('\n'));
        });
});
