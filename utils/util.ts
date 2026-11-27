import {test} from '@playwright/test'
import {logIn} from '../pages/logIn.page'

let login :logIn

test.beforeEach(async ({page})=>{
    login = new logIn(page);
})

test.beforeAll(async ({page})=>{
    login = new logIn(page);
})

export { login };