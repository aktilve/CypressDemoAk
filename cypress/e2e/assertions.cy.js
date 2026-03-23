
it('Assertion demo', () =>{

    cy.visit('https://example.cypress.io')
    cy.contains('get').click()
    cy.get('#query-btn')
    .should('contain', 'Button')
    .should('have.class', 'query-btn')
    .should('be.visible')
    .and('be.enabled')
    //.should('be.disabled')
})

//explicit Assertions (expect) If the assertion has passed there will be no logs, but if it fails then it will; show as failed
 it('checks if object property is true', () => {
  const user = { active: true };

  expect(user.active).to.be.true;
});

//In this below example, the test will fail as the expect assertion is expecting the value it is prividing to be false, but the value itself is returning true
it('checks feature flag', () => {
  const featureEnabled = true;

  expect(featureEnabled).to.be.false;
});

//the below example will pass
it('checks if User is logged in', ()=>
{
    const IsLoggedIn = false;
    expect(IsLoggedIn).to.be.false;
}
);

// .to.be.ok checks for truthiness, not strictly true. Truthiness means: any value that is not null, not undefined, and not false
it('checks that a string is truthy', () => {
  expect('hello').to.be.ok;
});

// using equal
it('checks that a value is equal', () => {
  const name = 'Akshay';
    expect(name).to.be.equal('Akshay');
});


// other examples inclide : to.not.equal, to.be.null, to.exist
