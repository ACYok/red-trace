Page({
  data: {
    info: {},
    id:null
  },
 
  
  
  onLoad(options) {
     
     
  wx.request({
      url: `http://localhost:8080/sdkm/${options.type}`,
      method:'GET',
      success:(res)=>{
        this.setData({
          info:res.data,
          id:options.type
        })
      }
      
    })
    
  },
  goBack() {
    wx.navigateBack({ delta: 1 });
  },
  onSalute() {
    wx.request({
      url: `http://localhost:8080/sdkm/salute/${this.data.id}`,
      method:'PUT',
      success:()=>{
        const fo=this.data.info;
        fo.salute_number=fo.salute_number+1;
        wx.showToast({
          title: "已敬礼",
          icon: "none"
        });
        this.setData({
          info:fo
        })
      }
    })
  },
  onLike() {
    wx.request({
      url: `http://localhost:8080/sdkm/like${this.data.id}`,
      method:'PUT',
      success:()=>{
        const fo=this.data.info;
        fo.like_number=fo.like_number+1;
        this.setData({
          info:fo
        })
        wx.showToast({
          title: "已点赞",
          icon: "none"
        });
    
      }
    })
  },
  onMessage() {
    wx.showToast({
      title: '留言功能待开发',
      icon: 'none'
    });
  }
});