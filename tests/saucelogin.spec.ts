import logindata from '../test-data/logindata.json';
import { test, expect } from '../fixtures/customFixtures';

logindata.forEach((data) => {
  if(!data.run) return;

  test(`login test -${data.username}`, async ({loginpage }) => {
   console.log("Test execution started");
  await loginpage.goToLoginPage();  
  await loginpage.login(data.username, data.password);
  if(data.expected==='success'){
 await expect(loginpage.page).toHaveURL(/inventory/);
  }else{
    await expect(loginpage.errorMessage).toContainText(data.error)
  }
  
  })
  

})
