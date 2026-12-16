// pages/search/search.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    martyrs:{},
    name:{}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
this.setData({
  name:options.info
})

  },


  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  goToDetail(e){
    const martyr = e.currentTarget.dataset.item;
    console.log(martyr)
    wx.navigateTo({
      url:  `/pages/jidian/jidian?martyrId=${martyr.lsml_id}`
    });
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
wx.request({
  url: `http://localhost:8080/lsml/name/${this.data.name}`,
  method:'GET',
  success:(res)=>{
  this.setData({
    martyrs:res.data
  })
  }
})
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})