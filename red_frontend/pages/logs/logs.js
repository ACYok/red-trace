Page({
  data: {
    isRegister: false,
    formData: {
      phone: '',
      password: '',
      confirmPassword: '',
      userName: ''
    },
    showPassword: false,
    showConfirmPassword: false,
    loading: false,
    debugLogs: []
  },

  addDebugLog(content) {
    const log = `[${new Date().toLocaleTimeString()}] ${content}`;
    this.setData({
      debugLogs: [...this.data.debugLogs, log]
    });
    console.log(log);
  },

  handleInput(e) {
    const type = e.currentTarget.dataset.type;
    const value = e.detail.value;
    this.setData({
      [`formData.${type}`]: value
    });
  },

  goForget() {
    wx.navigateTo({
      url: '/pages/forgetPassword/forgetPassword'
    });
  },

  toggleMode() {
    this.setData({
      isRegister: !this.data.isRegister,
      formData: {
        phone: this.data.formData.phone,
        userName: this.data.formData.userName,
        password: '',
        confirmPassword: ''
      },
      showPassword: false,
      showConfirmPassword: false
    });
    this.addDebugLog(`切换模式：${this.data.isRegister ? '注册' : '登录'}`);
  },

  togglePasswordVisibility() {
    this.setData({
      showPassword: !this.data.showPassword
    });
  },

  toggleConfirmPasswordVisibility() {
    this.setData({
      showConfirmPassword: !this.data.showConfirmPassword
    });
  },

  validatePhone(phone) {
    const reg = /^1[3-9]\d{9}$/;
    return reg.test(phone);
  },

  validatePassword(password) {
    const reg = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    return reg.test(password);
  },

  handleSubmit() {
    const { isRegister, formData } = this.data;
    const { phone, password, confirmPassword, userName } = formData;

    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return;
    }
    if (!this.validatePhone(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    if (!password) {
      wx.showToast({ title: '请输入密码', icon: 'none' });
      return;
    }
    if (!this.validatePassword(password)) {
      wx.showToast({ title: '密码至少8位，需包含字母和数字', icon: 'none', duration: 2000 });
      return;
    }

    if (isRegister) {
      if (!userName) {
        wx.showToast({ title: '请输入用户名', icon: 'none' });
        return;
      }
      if (!confirmPassword) {
        wx.showToast({ title: '请确认密码', icon: 'none' });
        return;
      }
      if (password !== confirmPassword) {
        wx.showToast({ title: '两次密码不一致', icon: 'none' });
        return;
      }
      this.register();
    } else {
      this.login();
    }
  },

  // 核心优化：缓存同时包含user_id和userId，适配个人中心同步逻辑
  login() {
    const { phone, password } = this.data.formData;
    this.setData({ loading: true });
    this.addDebugLog(`开始登录，手机号：${phone}`);

    wx.request({
      url: 'http://localhost:8080/api/user/login',
      method: 'POST',
      header: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      data: { phone, password },
      success: (res) => {
        this.addDebugLog(`登录请求响应：状态码${res.statusCode}，返回数据：${JSON.stringify(res.data)}`);

        if (res.statusCode !== 200) {
          wx.showToast({ title: `登录失败[${res.statusCode}]`, icon: 'none' });
          return;
        }

        if (!res.data || !res.data.user_id) {
          wx.showToast({ title: '账号或密码错误', icon: 'none' });
          this.addDebugLog('登录失败：后端未返回有效user_id');
          return;
        }

        // 关键修复：缓存同时保留user_id（后端格式）和userId（前端格式）
        // 避免个人中心同步时因字段名不匹配导致userId为0
        const userInfo = {
          // 保留后端原始字段，适配可能的其他依赖
          user_id: res.data.user_id,
          user_name: res.data.user_name,
          avatar_path: res.data.avatar_path,
          register_time: res.data.register_time,
          last_login_time: res.data.last_login_time,
          // 同时添加前端标准字段，确保直接读取时可用
          userId: Number(res.data.user_id), // 强制数字类型，前端优先使用
          userName: res.data.user_name || '默认用户',
          phone: res.data.phone,
          avatarPath: res.data.avatar_path || '',
          lastLoginTime: res.data.last_login_time || new Date().toLocaleString()
        };

        // 写入缓存并双重验证
        wx.setStorageSync('isLogin', true);
        wx.setStorageSync('userInfo', userInfo);
        const storedIsLogin = wx.getStorageSync('isLogin');
        const storedUserId = wx.getStorageSync('userInfo').userId;
        const storedUserIdFromBackend = wx.getStorageSync('userInfo').user_id;
        this.addDebugLog(`缓存验证：isLogin=${storedIsLogin}（类型：${typeof storedIsLogin}），` +
                        `userId=${storedUserId}（类型：${typeof storedUserId}），` +
                        `user_id=${storedUserIdFromBackend}（后端原始字段）`);

        this.loginSuccess();
      },
      fail: (err) => {
        wx.showToast({ title: '网络连接失败', icon: 'none' });
        this.addDebugLog(`登录请求失败：${err.errMsg}`);
        console.error('登录失败:', err);
      },
      complete: () => {
        this.setData({ loading: false });
      }
    });
  },

  register() {
    const { phone, password, userName } = this.data.formData;
    this.setData({ loading: true });
    this.addDebugLog(`开始注册，手机号：${phone}，用户名：${userName}`);

    wx.request({
      url: 'http://localhost:8080/api/user/register',
      method: 'POST',
      header: {
        'Content-Type': 'application/json'
      },
      data: {
        phone: phone,
        password: password,
        user_name: userName,
        avatar_path: ''
      },
      success: (res) => {
        this.addDebugLog(`注册请求响应：状态码${res.statusCode}，返回结果：${res.data}`);

        if (res.statusCode !== 200) {
          wx.showToast({ title: `注册失败[${res.statusCode}]`, icon: 'none' });
          return;
        }

        if (res.data === 1) {
          this.registerSuccess();
        } else if (res.data === -1) {
          wx.showToast({ title: '该手机号已被注册', icon: 'none' });
          this.addDebugLog('注册失败：手机号已存在');
        } else {
          wx.showToast({ title: '注册失败，请重试', icon: 'none' });
        }
      },
      fail: (err) => {
        wx.showToast({ title: '网络连接失败', icon: 'none' });
        this.addDebugLog(`注册请求失败：${err.errMsg}`);
        console.error('注册失败:', err);
      },
      complete: () => {
        this.setData({ loading: false });
      }
    });
  },

  // 优化：增强TabBar跳转稳定性，增加路径校验
  loginSuccess() {
    wx.showToast({
      title: '登录成功',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          const targetTabUrl = '/pages/mine/mine'; // 目标个人中心路径
          const currentPages = getCurrentPages();
          // 校验目标路径是否为TabBar页面（避免路径错误）
          const app = getApp();
          const isTabBarPage = app.globalData.tabBarPages?.includes(targetTabUrl) || false;
          this.addDebugLog(`目标路径${targetTabUrl}是否为TabBar页面：${isTabBarPage}`);

          if (currentPages.length > 1) {
            // 先返回最顶层页面，再切换Tab
            wx.navigateBack({
              delta: currentPages.length - 1,
              success: () => {
                setTimeout(() => {
                  this.switchToTabBar(targetTabUrl);
                }, 600); // 延长延迟，确保页面栈清理完成
              },
              fail: () => {
                this.switchToTabBar(targetTabUrl);
              }
            });
          } else {
            this.switchToTabBar(targetTabUrl);
          }
        }, 1500);
      }
    });
  },

  // 优化：跳转后强制刷新个人中心，确保状态同步
  switchToTabBar(targetUrl) {
    wx.switchTab({
      url: targetUrl,
      success: () => {
        this.addDebugLog(`成功跳转到TabBar页面：${targetUrl}`);
        // 延迟获取页面实例，确保个人中心已加载
        setTimeout(() => {
          const pages = getCurrentPages();
          const minePageRoute = targetUrl.replace('/', ''); // 转为"pages/mine/mine"格式
          const minePage = pages.find(page => page.route === minePageRoute);
          if (minePage) {
            // 调用个人中心同步方法，强制读取最新缓存
            minePage.syncLoginStatusFromCache();
            this.addDebugLog('已主动触发个人中心缓存同步');
          } else {
            this.addDebugLog('未找到个人中心页面实例，建议手动刷新');
          }
        }, 800);
      },
      fail: (err) => {
        this.addDebugLog(`跳转TabBar页面失败：${err.errMsg}`);
        // 失败时提供备选方案：先跳首页再提示
        wx.switchTab({ url: '/pages/index/index' });
        wx.showToast({ title: '已跳首页，请手动进入“我的”', icon: 'none' });
      }
    });
  },

  registerSuccess() {
    wx.showToast({
      title: '注册成功，请登录',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          this.setData({
            isRegister: false,
            formData: {
              phone: this.data.formData.phone,
              userName: '',
              password: '',
              confirmPassword: ''
            },
            showPassword: false,
            showConfirmPassword: false
          });
          this.addDebugLog('注册成功，已切换到登录模式');
        }, 1500);
      }
    });
  }
})