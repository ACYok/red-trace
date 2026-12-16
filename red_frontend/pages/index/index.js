Page({
  data: {
    tabs: ['重要时事', '各地要闻', '热点事件'],
    tabIndex: 0, // 当前激活的标签索引
    timer: null, // 定时器
    autoPlayInterval: 3200, // 自动切换间隔时间(毫秒)
    newsList: [
      // 重要时事
      [{
          title: '裴金佳：推动退役军人宣传工作高质量发展',
          date: '2024-06-13'
        },
        {
          title: '新时代英烈红色文化传承发展座谈会在安徽...',
          date: '2024-06-05'
        },
        {
          title: '裴金佳带队赴内蒙古调研退役军人工作',
          date: '2024-06-03'
        },
        {
          title: '播火铸魂——"以青春之名 赓信仰之光"',
          date: '2024-05-31'
        },
        {
          title: '裴金佳带队赴山东调研退役军人工作',
          date: '2024-05-30'
        },
        {
          title: '退役军人事务部举行新闻发布会',
          date: '2024-05-23'
        },
        {
          title: '裴金佳带队赴云南调研退役军人工作',
          date: '2024-05-21'
        },
        {
          title: '退役军人事务部4件作品获评2023年正能量',
          date: '2024-05-20'
        },
        {
          title: '致敬革命先烈！《种姓在黎明》MV正式发布',
          date: '2024-05-14'
        }
      ],
      // 各地要闻
      [{
          title: '【甘肃】甘肃兰州：红色基因滋润黄河少儿',
          date: '2024-06-13'
        },
        {
          title: '【上海】上海：龙华烈士陵园推出红色短剧',
          date: '2024-06-13'
        },
        {
          title: '【安徽】安徽：举办微宣讲选拔赛红色宣讲',
          date: '2024-06-12'
        },
        {
          title: '【山东】山东济宁：举办英烈讲解员比赛',
          date: '2024-06-12'
        },
        {
          title: '【陕西】陕西渭城：红色宣讲进乡村  赓续红色血脉',
          date: '2024-06-11'
        },
        {
          title: '【浙江】浙江杭州市：山东南下干部后代为烈士扫墓',
          date: '2024-06-07'
        },
        {
          title: '【重庆】重庆渝北：举行红色主题教育活动',
          date: '2024-06-07'
        },
        {
          title: '【重庆】重庆：传承红岩心向党 思政育人助成长',
          date: '2024-06-06'
        },
        {
          title: '【福建】《江涛》传记出版发行 再现革命烈士',
          date: '2024-06-05'
        }
      ],
      // 热点事件
      [{
          title: '2024年烈士纪念日活动即将启动',
          date: '2024-06-13'
        },
        {
          title: '全国英烈纪念设施保护管理工作推进会召开',
          date: '2024-06-11'
        },
        {
          title: '红色文化进校园活动持续开展',
          date: '2024-06-10'
        },
        {
          title: '烈士陵园数字化改造完成',
          date: '2024-06-09'
        },
        {
          title: '英烈事迹展览吸引众多市民参观',
          date: '2024-06-08'
        },
        {
          title: '红色主题MV《信仰》上线',
          date: '2024-06-07'
        },
        {
          title: '烈士纪念碑广场举办升旗仪式',
          date: '2024-06-06'
        },
        {
          title: '英烈家书展览温暖人心',
          date: '2024-06-05'
        },
        {
          title: '红色故事宣讲团走进社区',
          date: '2024-06-04'
        }
      ]
    ]
  },
  // 顶部图片点击事件
  onTopImgTap(e) {

    const idx = e.currentTarget.dataset.idx;
    if (idx == 1) {
      // 点击烈士陵园图片，跳转详情页
      const info = {
        name: '桑植烈士陵园',
        img: '/image/sangzhi.jpg',
        address: '张家界市桑植县洪家关'
      };
      wx.navigateTo({
        url: `/pages/martyrsDetail/martyrsDetail?info=${encodeURIComponent(JSON.stringify(info))}`
      });
    } else if (idx == 0) {
      wx.navigateTo({
        url: '/pages/martyrs/martyrs'
      });
    }
  },
  // 中间大图点击事件
  onCenterImgTap() {
    wx.navigateTo({
      url: '/pages/monument/monument'
    });
  },
  // 新闻点击事件
  onNewsTap(e) {
    const idx = e.currentTarget.dataset.idx;
    wx.showToast({
      title: `点击了新闻${idx+1}`,
      icon: 'none'
    });
  },
  // 底部tabbar点击事件
  onTabbarTap(e) {
    const idx = e.currentTarget.dataset.idx;
    // 这里可以根据idx跳转到不同页面
    wx.showToast({
      title: `点击了底部第${idx+1}个按钮`,
      icon: 'none'
    });
  },
  onLoad(options) {
    // 页面加载时启动自动切换
    this.startAutoTabSwitch();
  },

  onUnload() {
    // 页面卸载时清除定时器，避免内存泄漏
    this.stopAutoTabSwitch();
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 页面显示时重启自动切换
    this.startAutoTabSwitch();
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    // 页面隐藏时停止自动切换
    this.stopAutoTabSwitch();
  },

  // 手动切换标签
  onTabChange(e) {
    const index = e.currentTarget.dataset.idx;
    this.setData({
      tabIndex: index
    });

    // 手动切换后重启定时器，避免立即切换
    this.restartAutoTabSwitch();
  },

  // 启动自动切换
  startAutoTabSwitch() {
    // 先清除可能存在的定时器
    this.stopAutoTabSwitch();

    // 设置新的定时器
    this.data.timer = setInterval(() => {
      this.switchToNextTab();
    }, this.data.autoPlayInterval);
  },

  // 停止自动切换
  stopAutoTabSwitch() {
    if (this.data.timer) {
      clearInterval(this.data.timer);
      this.data.timer = null;
    }
  },

  // 重启自动切换
  restartAutoTabSwitch() {
    this.stopAutoTabSwitch();
    this.startAutoTabSwitch();
  },

  // 切换到下一个标签
  switchToNextTab() {
    const tabCount = this.data.tabs.length;
    let nextIndex = this.data.tabIndex + 1;

    // 如果是最后一个标签，则切换到第一个
    if (nextIndex >= tabCount) {
      nextIndex = 0;
    }

    this.setData({
      tabIndex: nextIndex
    });
  },

  // 新闻点击事件
  onNewsTap(e) {
    // 处理新闻点击逻辑
    const index = e.currentTarget.dataset.idx;
    const currentNews = this.data.newsList[this.data.tabIndex][index];
    console.log('点击了新闻:', currentNews);

    // 点击新闻后也可以重启定时器
    this.restartAutoTabSwitch();
  }
})