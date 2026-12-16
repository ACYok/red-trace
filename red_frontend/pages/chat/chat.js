Page({
  data: {
    messages: [],
    inputValue: '',
    isLoading: false,
    scrollTop: 0,
    avatar:null
  },

  onLoad: function() {
    const userInfo = wx.getStorageSync('userInfo') || {};
    // 优先取user_id（后端字段），兼容userId（前端字段）
    const userId = userInfo.user_id || userInfo.userId || 0;
    wx.request({
      url: `http://localhost:8080/api/user/${userId}`,
      method:'GET',
      success:(res)=>{

        const avatar_path="http://localhost:8080"+res.data.avatar_path
        this.setData({
          avatar:avatar_path
        })
      }
    })
    // 初始欢迎消息
    this.addMessage('assistant', '您好！我是红棕英迹智能体，可以为您介绍烈士英雄生平事迹、烈士陵园情况或回答红色故事相关问题。请问您想了解什么？');
  },

  onInput: function(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  sendMessage: function() {
    const message = this.data.inputValue.trim();
    if (!message || this.data.isLoading) return;

    // 添加用户消息
    this.addMessage('user', message);
    this.setData({ inputValue: '' });

    // 显示加载动画
    this.setData({ isLoading: true });

    // 滚动到底部
    this.scrollToBottom();

    // 发送请求到后端
    wx.request({
      url: 'http://localhost:8080/api/red-memory/chat',
      method: 'POST',
      data: message,
      header: {
        'content-type': 'application/json'
      },
      success: (res) => {
        // 隐藏加载动画
        this.setData({ isLoading: false });
        
        if (res.statusCode === 200) {
          // 添加AI回复
          this.addMessage('assistant', res.data);
        } else {
          this.addMessage('assistant', '获取信息失败，请稍后再试。');
        }
        
        // 滚动到底部
        this.scrollToBottom();
      },
      fail: (err) => {
        // 隐藏加载动画
        this.setData({ isLoading: false });
        this.addMessage('assistant', '网络请求失败，请检查网络连接。');
        this.scrollToBottom();
      }
    });
  },

  addMessage: function(role, content) {
    const newMessage = { role, content };
    this.setData({
      messages: [...this.data.messages, newMessage]
    });
  },

  scrollToBottom: function() {
    this.setData({
      scrollTop: 99999
    });
  }
});