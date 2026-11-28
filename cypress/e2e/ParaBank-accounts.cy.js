/// <reference types="cypress" />

describe('accounts', () =>{
    beforeEach(()=>{
        cy.visit('https://parabank.parasoft.com/parabank/index.htm');
        cy.get('input[name="username"]').type('felipe_qa_10');
        cy.get('input[name="password"]').type('Clave56');
        cy.get('input[value="Log In"]').click();
        cy.get('h1[class="title"]').should('contain','Accounts Overview');
    })

    it('shows the correct column headers', () => {
        cy.get('table[id="accountTable"]').should('be.visible');
        cy.get('#accountTable th').should('have.length',3);
        cy.get('#accountTable th').eq(0).should('contain','Account');
        cy.get('#accountTable th').eq(1).should('contain','Balance*');
        cy.get('#accountTable th').eq(2).should('contain','Available Amount');
    });

    // it('new account starts with the correct initial balance', () => {
        // cy.get('#accountTable tbody tr').filter(':has(a)').should('have.length', 1)
        // cy.get('#accountTable tbody tr').find('td').eq(1).should('have.text','$515.50')
    // });

    // it('open a new account and shows two accounts', () =>{
        // cy.contains('a', 'Open New Account').click();
        // cy.get('h1[class="title"]').should('contain', 'Open New Account');
        // cy.get('#type').select('SAVINGS');
        // Al momento de la apertura, deben depositarse un mínimo de 100,00 $ en esta cuenta. 
        // Por favor, elige una cuenta existente para transferir fondos a la nueva cuenta.
        
        // cy.get('#fromAccountId').select('16674'); // verificar el numero de cuenta
        // cy.get('input[value="Open New Account"]').click();
        // cy.get('h1[class="title"]').should('contain', 'Account Opened!');
        // cy.contains('a', 'Accounts Overview').click();
        // cy.get('#accountTable tbody tr').filter(':has(a)').should('have.length', 2);
    // })

    // it('new account start with $90', () => {
        // cy.get('#accountTable tbody tr').filter(':has(a)').should('have.length', 2)
        // cy.get('#accountTable tbody tr').eq(1).find('td').eq(1).should('have.text','$90.00')
    // });

    // it('source account was debited $100 for the second account', ()=>{
    //    const saldoInicial = 515.50
        // cy.get('#accountTable tbody tr').eq(1).find('td').eq(1).invoke('text').then((texto)=>{
            // const saldoActual = Number(texto.replace(/[$,]/g,''));
            // expect(saldoActual).to.be.closeTo(saldoInicial - 100, 0.01);
        // });
    // });

    it('should not allow transfer amount equal to 0', () =>{
        cy.contains('a', 'Transfer Funds').click();
        cy.get('#transferForm input[id="amount"]').type(0);
        cy.get('#fromAccountId').select('13344');
        cy.get('#toAccountId').select('21114');
        cy.get('#transferForm input[value="Transfer"]').click();
        cy.get('#showResult').find('h1').should('contain.text', 'Transfer Complete!');
        cy.get('#showResult').should('contain.text',' has been transferred from account #');
        cy.get('#amountResult').invoke('text').then((tranfer)=>{
            console.log(`TRANSFERENCIA: ${tranfer}`)
        });
    });

    it('should not allow transferring a negative amount', ()=>{
        cy.contains('a', 'Transfer Funds').click();
        cy.get('#transferForm input[id="amount"]').type(-100);
        cy.get('#fromAccountId').select('13344');
        cy.get('#toAccountId').select('15897');
        cy.get('#transferForm input[value="Transfer"]').click();
        cy.get('#showResult').find('h1').should('contain.text', 'error!');
    })

    it('should not allow transfer amount big than balance', ()=>{
        cy.contains('a', 'Transfer Funds').click();
        cy.get('#transferForm input[id="amount"]').type(30000);
        cy.get('#fromAccountId').select('13344');
        cy.get('#toAccountId').select('15897');
        cy.get('#transferForm input[value="Transfer"]').click();
        cy.get('#showResult').find('h1').then((titulo)=>{
               cy.log(`TITULO:, ${titulo.text()}`)
        })
        cy.get('#showResult').find('h1').should('contain.text', 'error!');
        
    })
});