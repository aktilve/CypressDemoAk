it('Simple login', ()=>{
 
    cy.visit('https://opensource-demo.orangehrmlive.com');
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
     // When you do not want to use class or id to locate an elemtn, look out for other properties. in the above textbox,
     //  following properties are there
     // <input data-v-1f99f73c="" class="oxd-input oxd-input--active" name="username" placeholder="username" autofocus="">
     // so we can locate using name or placeholder properties. For this, the syntax is cy.get('input[name="username"]')
     // same way we can use placeholder
     
     cy.get('.orangehrm-login-button').click()
     
     // <button data-v-10d463b7="" data-v-0af708be="" type="submit"
     //  class="oxd-button oxd-button--medium oxd-button--main orangehrm-login-button"><!----> Login <!----></button>
     // we can also use type to locate the button ex: cy.get('button[type="submit"]').click();



})