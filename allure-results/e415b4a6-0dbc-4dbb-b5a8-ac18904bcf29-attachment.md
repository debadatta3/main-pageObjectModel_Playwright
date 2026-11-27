# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - link "BlazeDemo" [ref=e6] [cursor=pointer]:
        - /url: https://blazedemo.com
      - generic [ref=e7]:
        - list [ref=e8]
        - list [ref=e9]:
          - listitem [ref=e10]:
            - link "Login" [ref=e11] [cursor=pointer]:
              - /url: https://blazedemo.com/login
          - listitem [ref=e12]:
            - link "Register" [ref=e13] [cursor=pointer]:
              - /url: https://blazedemo.com/register
  - generic [ref=e17]:
    - generic [ref=e18]: Register
    - form [ref=e20]:
      - generic [ref=e21]:
        - generic [ref=e22]: Name
        - textbox "Name" [ref=e24]: deba
      - generic [ref=e25]:
        - generic [ref=e26]: Company
        - textbox "Company" [ref=e28]: gspann
      - generic [ref=e29]:
        - generic [ref=e30]: E-Mail Address
        - textbox "E-Mail Address" [ref=e32]: test@test.com
      - generic [ref=e33]:
        - generic [ref=e34]: Password
        - textbox "Password" [ref=e36]: test@1234
      - generic [ref=e37]:
        - generic [ref=e38]: Confirm Password
        - textbox "Confirm Password" [active] [ref=e40]: test@1234
      - button "Register" [ref=e43] [cursor=pointer]
```