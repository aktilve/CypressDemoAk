
it('Google Search', () =>
{
    cy.visit('https://www.duckduckgo.com')

    cy.get('.searchbox_input__rnFzM').type('Automation step by step{Enter}')
     // There is id in the html (searchbox_input) we can also use it to access using # operator
     
    cy.contains('NEVER STOP LEARNING').click()


   // in this case the button had an icon so had to use class to locate. but if it had text, we could use 
   // cy.contains('google search').click()

   
})