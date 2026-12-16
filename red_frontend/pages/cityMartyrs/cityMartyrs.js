// 城市烈士英名录页面逻辑
Page({
  data: {
    currentCity: '', // 当前城市名称
    searchName: '', // 搜索关键词
    martyrs: [], // 所有烈士数据
    filteredMartyrs: [], // 过滤后的烈士数据
    loading: false // 加载状态
  },


  onLoad(options) {
    wx.request({
      url: `http://localhost:8080/lsml/province/${options.city}`,
      method:'GET',
      success:(res)=>{
        this.setData({
          filteredMartyrs:res.data
        })
        console.log(this.data.filteredMartyrs)
      }
      
    })
  },

  

  // TODO: 连接后端数据库后，此方法可以删除，因为数据将从API获取
  // 生成模拟烈士数据
 

  // 处理搜索输入
  handleInput(e) {
    this.setData({
      searchName: e.detail.value.trim()
    });
  },

  // 执行搜索
  
    
    // TODO: 连接后端数据库时，可以考虑两种搜索方式：
    // 1. 前端本地过滤（当前实现方式）：简单快速，但只在已加载数据中搜索
    // 2. 后端API搜索：更全面，可以搜索数据库中的所有数据
    // 视具体需求选择合适的方式
    
    // 根据输入的关键词过滤烈士数据


  // 跳转到烈士详情页
  goToDetail(e) {
    const item = e.currentTarget.dataset.id;
    console.log(e.currentTarget.dataset)
    // TODO: 连接后端数据库后，可以只传递烈士ID，而不是整个对象
    // 优点：1. 减少数据传输量 2. 详情页可以从API获取最新数据
    /*
    wx.navigateTo({
      url: `/pages/martyrsDetail/martyrsDetail?id=${item.id}` // 假设烈士对象有id字段
    });
    */
    
    // 当前实现方式：传递整个烈士对象
    wx.navigateTo({
      url: `/pages/jidian/jidian?martyrId=${item}`
    });
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  }
});