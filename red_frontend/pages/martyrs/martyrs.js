Page({
  data: {
    searchName: '', 
    provinceList: ["张家界市","湖北省", "上海市", "广东省", "江苏省","云南省"], // TODO: 连接后端时，此列表应从数据库动态获取
    selectedIndex: 0,
    selectedProvince: "张家界市",
    provinces: [
      { name: '长沙市' },
      { name: '株洲市' },
      { name: '湘潭市' },
      { name: '衡阳市' },
      { name: '邵阳市' },
      { name: '岳阳市' },
      { name: '常德市' },
      { name: '张家界市' },
      { name: '益阳市' },
      { name: '郴州市' },
      { name: '永州市' },
      { name: '怀化市' },
      { name: '娄底市' },
      { name: '湘西土家族苗族自治州' }
    ], // TODO: 连接后端时，此列表应从数据库动态获取
    martyrs: [],               // 存储后端返回的烈士数据
    provinceRows: [],          // 省份卡片行数据
    defaultProvince: '张家界市',  // 默认要加载的省份
    loading: false             // 加载状态标识
  },


  // js的获取数据有误，应该从utils获取到地图，另外解决方法使用map组件，直接定位到所在省市，在map上标记mark
  onLoad() {
    // 1. 初始化省份卡片布局（每行2个）
    this.initProvinceRows();
    
    // 2. 页面加载完成后立即请求默认省份数据
    this.fetchProvinceData(this.data.defaultProvince);
  },
  handleInput(e) {
    this.setData({
      searchName: e.detail.value.trim()  // 去除首尾空格，避免无效搜索
    });
  },
  onProvinceChange(e) {
  
    // e.detail.value 是选中项的索引
    const index = e.detail.value; 
    this.fetchProvinceData(this.data.provinceList[index]);
    this.setData({
      selectedIndex: index,
      selectedProvince: this.data.provinceList[index]
    });
  },

  // 初始化省份卡片行数据
  initProvinceRows() {
    const rows = [];
    for (let i = 0; i < this.data.provinces.length; i += 2) {
      rows.push(this.data.provinces.slice(i, i + 2));
    }
    this.setData({ provinceRows: rows });
  },

  // 核心方法：请求指定省份的数据
  fetchProvinceData(province) {
    // 显示加载状态
    this.setData({ loading: true });

    // TODO: 连接后端数据库时的修改点：
    // 1. 配置API基础URL：应从配置文件或全局变量中获取，而不是硬编码
    // 2. 认证信息：添加token或其他认证方式
    // 3. 错误处理增强：根据不同错误码提供更具体的错误提示
    // 4. 数据缓存：考虑添加本地缓存机制，减少重复请求
    wx.request({
      url: `http://localhost:8080/lsml/province/${province}`,  // 正确的接口地址
      method: 'GET',
      // TODO: 连接后端时，添加请求头信息
      // header: {
      //   'content-type': 'application/json',
      //   'Authorization': `Bearer ${wx.getStorageSync('token')}` // 从本地存储获取token
      // },
      success: (res) => {
        // 后端返回格式需与实体类字段匹配（lsml_name、life_time、image_path等）
        if (res.statusCode === 200) {
          this.setData({
            martyrs: res.data,  // 存储获取到的烈士数据
            currentProvince: province  // 记录当前显示的省份
          });
        } else {
          wx.showToast({ title: '数据获取失败', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error('请求失败:', err);
        wx.showToast({ title: '网络异常', icon: 'none' });
      },
      complete: () => {
        // 无论成功失败，都关闭加载状态
        this.setData({ loading: false });
      }
    });
  },

  // 点击省份卡片切换数据
  onProvinceTap(e) {
    const selectedProvince = e.currentTarget.dataset.province;
    // 调用核心方法请求选中省份的数据
    this.fetchProvinceData(selectedProvince);
  },
  // 跳转到城市烈士英迹页面
  goToCityMartyrs(e) {
    const city = e.currentTarget.dataset.city;
    wx.navigateTo({
      url: `/pages/cityMartyrs/cityMartyrs?city=${city}`
    });
  },
  
  gotosearch(){
    if(this.data.searchName && this.data.searchName.trim() !== ""){
    wx.navigateTo({
      url:  `/pages/search/search?info=${this.data.searchName}`
    })
  }
  },
  // 跳转详情页
  goToDetail(e) {
    console.log(e.currentTarget.dataset.item)
    const martyr = e.currentTarget.dataset.item; // 获取完整烈士信息对象
    if (!martyr) {
      wx.showToast({ title: '数据异常', icon: 'none' });
      return;
    }
    
    // 将对象转为JSON字符串并编码（避免特殊字符问题）
    
    wx.navigateTo({
      url:  `/pages/jidian/jidian?martyrId=${martyr.lsml_id}`
    });
  },

  goBack() {
    wx.navigateBack({ delta: 1 });
  }
});
    