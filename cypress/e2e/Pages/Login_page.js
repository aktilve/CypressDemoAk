export class LoginPage{

    username_txtbox = 'input[name="username"]'
    passowrd_txtbox = 'input[name="password"]'
    // we can do the same for login button under the click function. instead of directly mentioning the locator in the function,
    //  we can store that locator in a variable and mention the variable instead.

    EnterUsername(username){

        cy.get(this.username_txtbox).type(username);
    }


    EnterPassword(password){
      
        cy.get(this.passowrd_txtbox).type(password);
    }


    Click(){
       
        cy.get('.orangehrm-login-button').click()
    }


}