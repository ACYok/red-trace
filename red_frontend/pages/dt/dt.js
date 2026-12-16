// pages/dt/dt.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    currentTab: 0, // 0: 时代楷模, 1: 先贤, 2: 时贤
    figureList: [],
    markers: [], // 地图标记数组
    cemeteryList: [ // 暂时保留，根据实际需求调整
      {
        name: '桑植烈士陵园',
        img: '/image/sangzhi.jpg',
        address: '张家界市桑植县洪家关'
      }
    ]
  },

  /**
   * 处理数据转换：将后端返回的列表转为地图标记格式
   */
  transformToMarkers(rawList) {
    // 确保原始数据是数组，避免 map 方法报错
    if (!Array.isArray(rawList)) {
      console.error('原始数据不是数组，无法转换为 markers');
      return [];
    }

    return rawList.map(sdkmItem => {
      // 经纬度类型转换（防止后端返回字符串格式）
      const longitude = typeof sdkmItem.longitude === 'string' 
        ? Number(sdkmItem.longitude) 
        : sdkmItem.longitude;
      const latitude = typeof sdkmItem.latitude === 'string' 
        ? Number(sdkmItem.latitude) 
        : sdkmItem.latitude;

      return {
        id: sdkmItem.sdkm_id, // 唯一标识（必填）
        longitude: longitude,
        latitude: latitude,
        callout: {
          content: `${sdkmItem.sdkm_name}`,
          color: "#FFFFFF",
          fontSize: 14,
          bgColor: "#3388FF",
          display: "ALWAYS",
          padding: 8,
          borderRadius: 4
        }
      };
    });
  },

  /**
   * 获取后端数据并处理
   */
  getdata() {
    wx.request({
      url: 'http://localhost:8080/sdkm/location/湖南省',
      method: 'GET',
      success: (res) => {
        // 1. 保存原始数据到 figureList
       

        // 2. 将原始数据转换为 markers 格式并更新
        const markers = this.transformToMarkers(res.data);
        this.setData({
          markers: markers
        });

        // 3. 调试用：打印转换结果
        console.log('转换后的 markers:', markers);
      },
      fail: (err) => {
        console.error('请求数据失败:', err);
        wx.showToast({
          title: '数据加载失败',
          icon: 'none'
        });
      }
    });
    wx.request({
      url: 'http://localhost:8080/sdkm/all',
      method:'GET',
      success:(res)=>{
         this.setData({
          figureList:res.data
         })
      }
    })
  },
  onMarkerTap(e) {
    // 1. 从事件中获取被点击 marker 的 ID
    const markerId = e.markerId;
    const type=e.markerId;

    // 2. 找到对应的 marker 数据（假设 markers 已在 data 中）
    const { markers } = this.data;
    const clickedMarker = markers.find(marker => marker.id === markerId);
    wx.navigateTo({
      url: `/pages/character/character?type=${type}`
    });
    // if (clickedMarker) {
    //   // 3. 调用微信内置地图导航 API
    //   wx.openLocation({
    //     longitude: clickedMarker.longitude, // 目标经度
    //     latitude: clickedMarker.latitude,   // 目标纬度
    //     name: clickedMarker.callout.content.split('\n')[0], // 导航地点名称（取 callout 第一行）
    //     address: "发生地", // 导航地点地址（可自定义）
    //     scale: 18, // 地图缩放级别（18 为较清晰的街道级）
    //     success: () => {
    //       console.log("导航启动成功");
    //     },
    //     fail: (err) => {
    //       console.error("导航启动失败：", err);
    //       wx.showToast({
    //         title: "导航失败，请检查位置权限",
    //         icon: "none"
    //       });
    //     }
    //   });
    // }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    this.getdata();
  },

  goToDetail: function (e) {
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: `/pages/character/character?type=${type}`
    });
  }
});
    