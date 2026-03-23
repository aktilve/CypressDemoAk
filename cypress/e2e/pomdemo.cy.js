
import {LoginPage} from "./Pages/Login_page"   //Here we use . operator to access the folder structure. since we want to access
//LoginPage from pomdemo file and LoginPage not being in same folder as pomdemo file, we use . operator to go outwards. if we 
// had to use ../ it would take us one folder back i.e e2e

  const loginpage = new LoginPage()

it('POM demo', ()=>{
 
    cy.visit('https://opensource-demo.orangehrmlive.com');
    loginpage.EnterUsername('Admin')
    loginpage.EnterPassword('admin123')
    loginpage.Click()

 
    
    

})

//If there will be multiple testcases(i.e multiple it blocks, we can put them inside a describe block. for ex if we have 4 login
//related testcases then we can club them under one describe block AND MENTION THE BLOCK NAME AS aLL LOGIN TESTS. Now if you want 
//only a specific test case to run then you can add a .only operator right after it keyword. this will only execute that test case
//from the block. Also if all test cases in a block comntain a repitative step like visiting a url, you can place this step under beforeEach 
//funtion