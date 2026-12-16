Page({
  data: {
    info: {},
    selectedIndex: 0,
    selectedProvince: "张家界市",
    cemeteryList: [],
    areaList:["张家界市","永州市"],
    markers:[]
  },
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
        id: sdkmItem.lsly_id, // 唯一标识（必填）
        longitude: longitude,
        latitude: latitude,
        callout: {
          content: `${sdkmItem.lsly_name}`,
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
  onProvinceChange(e) {
  
    // e.detail.value 是选中项的索引
    const index = e.detail.value; 
    this.setData({
      selectedIndex: index,
      selectedProvince: this.data.areaList[index]
    });
    wx.request({
      url: `http://localhost:8080/lsly/area/${this.data.selectedProvince}`,
      method:'GET',
      success:(res)=>{
        console.log(res.data)
        this.setData({
          cemeteryList:res.data
        })

      }
    })
    
  },
  getdata(){
    wx.request({
      url: `http://localhost:8080/lsly/area/${this.data.selectedProvince}/fields`,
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
  },
  onMarkerTap(e) {
    // 1. 从事件中获取被点击 marker 的 ID
    const markerId = e.markerId;
    const type=e.markerId;

    // 2. 找到对应的 marker 数据（假设 markers 已在 data 中）
    const { markers } = this.data;
    const clickedMarker = markers.find(marker => marker.id === markerId);
     if (clickedMarker) {
       // 3. 调用微信内置地图导航 API
       wx.openLocation({
         longitude: clickedMarker.longitude, // 目标经度
         latitude: clickedMarker.latitude,   // 目标纬度
        name: clickedMarker.callout.content.split('\n')[0], // 导航地点名称（取 callout 第一行）
         address: "发生地", // 导航地点地址（可自定义）
         scale: 18, // 地图缩放级别（18 为较清晰的街道级）
        success: () => {
           console.log("导航启动成功");
         },
         fail: (err) => {
          console.error("导航启动失败：", err);
         wx.showToast({
             title: "导航失败，请检查位置权限",
            icon: "none"
          });
         }
       });
     }
  },
  onLoad(options) {
    this.getdata();
    if (options.info) {
      this.setData({
        info: JSON.parse(decodeURIComponent(options.info))
      });
    }
    wx.request({
      url: `http://localhost:8080/lsly/area/${this.data.selectedProvince}`,
      method:'GET',
      success:(res)=>{
        console.log(res.data)
        this.setData({
          cemeteryList:res.data
        })

      }
    })
  },
  goBack() {
    wx.navigateBack({ delta: 1 });
  },
  goToDetail(e) {
    const info = e.currentTarget.dataset.info;
    console.log(info);
    wx.navigateTo({
      url: `/pages/martyrsIntro/martyrsIntro?info=${info.lsly_id}`
    });
  }
}); 