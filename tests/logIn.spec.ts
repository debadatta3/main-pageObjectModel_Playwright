import {test} from '@playwright/test'
import {login} from '../utils/util'
import datas from '../testdata/logIn.json'

for(let data of datas)
{
    test(`For ${data.username} to OrangeHrm`, async()=>
    {
        await login.login(data.url, data.username,data.password);
    })

}
