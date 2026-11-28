/// <reference types="cypress"/>

it('xyz banca crear cuenta', ()=>{
    cy.visit('https://globalsqa.com/angularJs-protractor/BankingProject/#/login');
    cy.get('.mainHeading').should('contain.text', 'XYZ Bank');
    cy.contains('Customer Login').should('be.visible');
    cy.contains('Bank Manager Login').should('be.visible').click();
    cy.get('.center button[ng-click]').should('have.length', 3);
    cy.contains('button', 'Add Customer',).should('be.visible');
    cy.contains('button', 'Open Account',).should('be.visible');
    cy.contains('button', 'Customers',).should('be.visible');
    cy.contains('button', 'Add Customer',).click();
    cy.get('[placeholder="First Name"]').type('Felipe');
    cy.get('[placeholder="Last Name"]').type('perez');
    cy.get('[placeholder="Post Code"]').type('1234');
    cy.on('window:alert', (text) => {
        expect(text).to.contain('Customer added successfully');
    });
    cy.get('form button[type="submit"]').click();

});

