const {test, expect, request} = require('@playwright/test');
const loginPayLoad = {userEmail:"anshikaw@gmail.com",userPassword:"Learning@830$3mK3"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
const { customtest } = require('../utils/fixtures.js');
let token;
let orderId;
//Fixtures & Pageobject


//create order is success
customtest('@API Place the order', async ({page,createOrder})=>
{
    page.addInitScript(value => {

        window.localStorage.setItem('token',value);
    }, createOrder.token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");


    await page.locator("tbody tr").filter({hasText :createOrder.orderId })
    .getByRole("button", {name : "View"}).click();


    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();

});

//Verify if order created is showing in history page
// Precondition - create order
