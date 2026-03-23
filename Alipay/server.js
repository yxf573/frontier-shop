
const express = require("express");
const app = express();

const { AlipaySdk } = require("alipay-sdk");

// 实例化支付对象。
const alipaySdk = new AlipaySdk({
    // 沙箱应用 -> 应用信息里可查看 APPID
    appId: "9021000162632006",
    gateway: "https://openapi-sandbox.dl.alipaydev.com/gateway.do",
    // 前面的应用私钥
    privateKey: "MIIEowIBAAKCAQEAyf4ik/z0UoBpBX9ocU30qSkdeN4JCYirfL/6J/GR3y5A93TU2Tws34pLWum4Obpyw/gXFYPv3OnXngMTdxftdGqZx0rQfMqeG6TzyfvIeOWGlFBdtoeSPLKLa7Cf2DFF9VlRPIt8TDHWUM9xQyPVqijReL8B0m6gixZ7b+18Ifb+DtGNu/mDxfncB0csVOjKoQoRqkrXlsurmcC/zZIdH9tNJqw7dx1Gb40eUZSQ0ex0yV8R8kWCxVz4SvaUqO4aAviGvpbbuZe3VgAumvUVa87n+v3y5aUdKl25cPwiPqj9+OYwzZfeuVQ3b7PyVOK+Ag9zSdIsL+kVlyisAHNDBwIDAQABAoIBAFsRO6+yzMhhYnf7EDB9MAAQLFxw5mwo9P/CYdseW2DerqWiQ9BJBAYoiH7NfqRwPgvCT04A9OSJfQ+dXWpFHGZvJTOntEV+6DeYb90xqhlvifRWI1oG11SMPrVnpTlIRb0u7qQ4UurbUT+PtwXJIyybSI2CuCSSgckTcsVssZlxv3WO0c5kPNa9O9rvWJhxemTJVD4xSOdvPGEDcs4lhbfpnNvpU9k9XnXseWctJL4PKaZTzUWBun2pogbCBCWf8Qu6TGXE33/lk+GXGpg8gfEMQVudKa4sNn5VHUzOhFbdCBUYKhhSOChtq6JnM94rK1FShZF5/YNzS1SpovWhfpkCgYEA8kylsDbLAZuJxNjsU2MfBqf+/vCAnB0nIPC/xPDqVZaWWBDbipXPlSZG2hUPB/ArDTjUQrtfpQSWVD/029nqNFgvjxOmW4UFB/7+gwATXBEc5ZRGZYw8xF4/P9CRdTzPpfGEmiDruPTCy0MG9oZsTGNpaF5dZs4Mfw9EXMuTA9UCgYEA1WoJfc4vfoJ7gThlF7EyONme6NR6zGctnnSjndItdcBcpaxy3mn8x8992CU11XH/TcjUUdUqidQc/8sHuhyD8GD/f6R7eL0lP/OyseRp4TsI6EwYn3RWNP4HK/P+J+nqVbJz9HfwjAREuhLHqrlbQGCE8BY8JGPAi0SN4z13hWsCgYBNCn3sR5/IxRHLG0YZRX0J+sSjfwkFmmdkm+f90LRRvm3TVpjXucalH+SLVwLOfVjS/WzQQw+oQosiAqvyc5l6R0fn8FGG7AargjKeqJl/Ppm3javMggiYT3dA7Soy4sELfH2zHCCXUIvXYVqHbDpnF3zeiJKeK4nhpJMSBlCaeQKBgQCcib3SiJVvvzfmLb6BJVlIN+AGuiwkmB3vF3EYBx2PPHz4jMho+ecPjNOq4ohdOtPgc0nBiJE+LdbjjUHqspXYkN13++cRRfP3t8JAF+HN8mZzNbXt6AB/uED8bWjkUACxwUaqb/uCSHM85R+Ny43yZ5m7HSQaMQz/WlaU8vYjZwKBgGvoSS07/Ldd/xoF8mjx57ehOjraD2/o5sdkHuVZIwpBzBUwZepHvNGqbfzDamNkmI+byKct3UB621zPmC/aCqFWvz0PDJ7YHHiofFit2SaIKLL41Hvr8kGtgZHWl5ohok5SEaUJ8xrHuzSj/rAmB+uIhAvswZnoLdvpxAtHlFS0",
    // 前面的支付宝公钥
    alipayPublicKey: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyf4ik/z0UoBpBX9ocU30qSkdeN4JCYirfL/6J/GR3y5A93TU2Tws34pLWum4Obpyw/gXFYPv3OnXngMTdxftdGqZx0rQfMqeG6TzyfvIeOWGlFBdtoeSPLKLa7Cf2DFF9VlRPIt8TDHWUM9xQyPVqijReL8B0m6gixZ7b+18Ifb+DtGNu/mDxfncB0csVOjKoQoRqkrXlsurmcC/zZIdH9tNJqw7dx1Gb40eUZSQ0ex0yV8R8kWCxVz4SvaUqO4aAviGvpbbuZe3VgAumvUVa87n+v3y5aUdKl25cPwiPqj9+OYwzZfeuVQ3b7PyVOK+Ag9zSdIsL+kVlyisAHNDBwIDAQAB",
    sign_type: "RSA2",
    keyType: "PKCS1"
});

app.get("/pay", async (req, res) => {

    // 接收前端发来的数据：
    // 1、订单编号
    //  // 商家自定义订单号，每次测试都要改一次，不能重复
    const orderid = req.query.orderid;
    // 2、金额
    const money = req.query.money;

    // 3、支付成功后，需要跳转的页面
    const returnUrl = req.query.return_url;

    const result = await alipaySdk.pageExec("alipay.trade.page.pay", {
        returnUrl,
        bizContent: {

            out_trade_no: orderid,
            // 支付金额
            total_amount: money,
            subject: "测试订单",
            product_code: "FAST_INSTANT_TRADE_PAY",
        },
    });
    res.send(result);

})

app.listen(80, () => {
    console.log("启动成功，在80端口");
})
