/// <reference types="cypress" />

describe('login parabank', () => {
    beforeEach(()=>{
        cy.visit('https://parabank.parasoft.com/parabank/index.htm')});

// john / demo son las credenciales de prueba que ParaBank ya trae creadas

    it('deberia logearse con credenciales validas', ()=>{
        cy.get('input[name="username"]').type('john');
        cy.get('input[name="password"]').type('demo');
        cy.get('input[value="Log In"]').click();
        cy.get('h1[class="title"]').should('contain','Accounts Overview');
    });

    it('no deberia loguearse con username no valida', () => {
        cy.get('input[name="username"]').type('cesar');
        cy.get('input[name="password"]').type('demo');
        cy.get('input[value="Log In"]').click();
        cy.get('p[class="error"]').should('have.text','The username and password could not be verified.');
    });

    it('no deberia loguearse con password no valida', () => {
        cy.get('input[name="username"]').type('john');
        cy.get('input[name="password"]').type('xxx');
        cy.get('input[value="Log In"]').click();
        cy.get('p[class="error"]').should('have.text','The username and password could not be verified.');
    });

    it('no deberia loguearse con campos vacios', () => {
        // cy.get('input[name="username"]').type('');
        // cy.get('input[name="password"]').type('');
        cy.get('input[value="Log In"]').click();
        cy.get('p[class="error"]').should('have.text','Please enter a username and password.');
    });

    it('registrarse para loguearse', ()=>{
        cy.contains('a', 'Register').click();
        cy.get('input[id="customer.firstName"]').type('felipe');
        cy.get('input[id="customer.lastName"]').type('perez');
        cy.get('input[id="customer.address.street"]').type('Calle 123');
        cy.get('input[id="customer.address.city"]').type('Cochabamba');
        cy.get('input[id="customer.address.state"]').type('Cochabamba');
        cy.get('input[id="customer.address.zipCode"]').type('0000');
        cy.get('input[id="customer.phoneNumber"]').type('70000000');
        cy.get('input[id="customer.ssn"]').type('12345');
        cy.get('input[id="customer.username"]').type('felipe_qa_06');
        cy.get('input[id="customer.password"]').type('Clave567');
        cy.get('input[id="repeatedPassword"]').type('Clave567');
        cy.get('input[value="Register"]').click();
        cy.contains('Your account was created successfully').should('be.visible');
    })

    it('deberia loguearse con cuenta creada', () => {
        cy.get('input[name="username"]').type('felipe_qa_06');
        cy.get('input[name="password"]').type('Clave567');
        cy.get('input[value="Log In"]').click();
        cy.get('h1[class="title"]').should('contain','Accounts Overview');
    })
});