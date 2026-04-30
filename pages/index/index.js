// index.js
Page({
  data:{
    vol:0,
    cur:0.0,
    powr:0,
    kw:0.000,
    temp:0,
    hum:0,
    ppm:0,
    humidity_alarm: false,
    current_alarm: false,
    smoke_alarm: false,
    temp_alarm: false,
    voltage_alarm: false,
    relay_switch: false,
    showToast: false,
    toastText: '',
    toastIcon: '',
  },

  config: {
    authorization: "version=2018-10-31&res=products%2FJ2cn580Roh%2Fdevices%2FSocket1&et=1902837272&method=md5&sign=6HDRHZQ8HfswpPjfcXzxKg%3D%3D", // 鉴权信息
    product_id: "J2cn580Roh", // 产品ID
    device_name: "Socket1", // 设备名称
    getinfo_url: 'https://iot-api.heclouds.com/thingmodel/query-device-property?product_id=J2cn580Roh&device_name=Socket1', //设备属性最新数据查询地址
    setinfo_url:'https://iot-api.heclouds.com/thingmodel/set-device-property'//设置设备属性
  },

  Onenet_GetInfo()
  {
    wx.request({
      url: this.config.getinfo_url,
      header:{
        'authorization':this.config.authorization
      },
      method:"GET",
      success: (e) =>
      {

          console.log(e),
          this.setData({
            humidity_alarm: e.data.data[0].value === "true",
            current_alarm: e.data.data[1].value === "true",
            smoke_alarm: e.data.data[2].value === "true",
            temp_alarm: e.data.data[3].value === "true",
            voltage_alarm: e.data.data[4].value === "true",
            cur:e.data.data[5].value,
            hum:e.data.data[6].value,
            ppm:e.data.data[7].value,
            powr:e.data.data[8].value,
            temp:e.data.data[10].value,
            vol:e.data.data[11].value,
            kw:e.data.data[12].value
        })
      }
    })
  },

  onenet_once(){
    wx.request({
      url: this.config.getinfo_url,
      header:{
        'authorization':this.config.authorization
      },
      method:"GET",
      success: (e) =>
      {
          let status = e.data.data[9].value;
          if (e.data.data[9].value === "true") {
            status = true;
          }else{
            status = false;
          }
          console.log(e),
          this.setData({
            humidity_alarm: e.data.data[0].value === "true",
            current_alarm: e.data.data[1].value === "true",
            smoke_alarm: e.data.data[2].value === "true",
            temp_alarm: e.data.data[3].value === "true",
            voltage_alarm: e.data.data[4].value === "true",
            cur:e.data.data[5].value,
            hum:e.data.data[6].value,
            ppm:e.data.data[7].value,
            powr:e.data.data[8].value,
            relay_switch:status,
            temp:e.data.data[10].value,
            vol:e.data.data[11].value,
            kw:e.data.data[12].value
        })
      }
    })
  },

  Operation_Relay(event){
    const is_checked = event.detail.value;
    this.setData({
      relay_switch: is_checked
    })
    this.showCustomToast('操作成功')
    wx.request({
      url: this.config.setinfo_url,
      header:{
        'authorization':this.config.authorization
      },
      method:"POST",
      data: {
        "product_id": this.config.product_id,
        "device_name": this.config.device_name,
        "params": {
          "Relay": is_checked
        }
      },
      success: (res) => {
        console.log('继电器设置成功', res)
      },
      fail: (err) => {
        console.error('继电器设置失败', err)
        this.showCustomToast('操作失败')
      }
    })
  },

  showCustomToast(text, icon) {
    this.setData({
      showToast: true,
      toastText: text,
      toastIcon: icon
    })
    setTimeout(() => {
      this.setData({
        showToast: false
      })
    }, 1000)
  },

  onLoad(){
    setInterval(this.Onenet_GetInfo,3000)
    setTimeout(this.onenet_once,100)
  }
})