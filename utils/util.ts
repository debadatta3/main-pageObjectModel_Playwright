import {test} from '@playwright/test'
import {logIn} from '../pages/logIn.page'
import xlsx from 'xlsx'

let login :logIn

test.beforeEach(async ({page})=>{
    login = new logIn(page);
})


const workbook = xlsx.readFile('./testdata/logIn.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]]
const ExcelDatas = xlsx.utils.sheet_to_json<{ url: string; username: string; password: string }>(sheet)



export { login, ExcelDatas };