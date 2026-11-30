import {test} from '@playwright/test'
import {login, datas} from '../utils/util'

for(let data of datas)
{
    test(`For ${data.username} to OrangeHrm`, async()=>
    {
        await login.login(data.url, data.username,data.password);
    })

}
