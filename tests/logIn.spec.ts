import {test} from '@playwright/test'
import {login, ExcelDatas} from '../utils/util'


for(let data of ExcelDatas)
{
    test(`For ${data.username} to OrangeHrm`, async()=>
    {
        await login.login(data.url, data.username,data.password);
    })

}
