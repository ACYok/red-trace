Page({
  data: {
    userInfo: {
      userId: 0,
      userName: '',
      avatarPath: ''
    },
    uploadLog: [],
    isAvatarUploading: false,
    baseServerUrl: 'http://localhost:8080'
  },

  onLoad() {
    this.syncLoginStatusFromCache();
  },

  onShow() {
    this.syncLoginStatusFromCache();
  },

  /**
   * 核心修复：强制从 user_id（后端字段）提取 userId，确保映射成功
   */
  syncLoginStatusFromCache() {
    // 1. 读取缓存（保留原逻辑，新增 user_id 读取）
    const isLogin = wx.getStorageSync('isLogin') === true;
    let userInfo = wx.getStorageSync('userInfo') || {};

    // 调试日志：明确打印 user_id 和 userId，定位字段问题
    console.log('=== 缓存同步日志 ===');
    console.log('缓存同步 - isLogin:', isLogin, '类型:', typeof isLogin);
    console.log('缓存同步 - 原始userInfo.user_id:', userInfo.user_id, '类型:', typeof userInfo.user_id); // 新增：打印后端字段
    console.log('缓存同步 - 原始userInfo.userId:', userInfo.userId, '类型:', typeof userInfo.userId);
    console.log('缓存同步 - 原始userInfo完整数据:', userInfo);

    // 2. 强制初始化userInfo结构：优先用 user_id 赋值 userId
    userInfo = {
      userId: 0, // 默认值
      userName: '未登录',
      avatarPath: '/assets/avatar.png',
      ...userInfo, // 展开缓存数据（此时可能包含 user_id，但 userId 可能为 undefined）
      // 核心修复：用 user_id 覆盖 userId（后端字段优先级最高）
      userId: userInfo.user_id ? Number(userInfo.user_id) : (userInfo.userId ? Number(userInfo.userId) : 0)
    };

    // 3. 二次校验 userId 类型（确保为有效数字）
    try {
      // 再次确认：若上述赋值失败，强制转为数字（避免非数字类型）
      userInfo.userId = Number(userInfo.userId) || 0;
      console.log('userId最终转换结果:', userInfo.userId, '类型:', typeof userInfo.userId);
    } catch (e) {
      userInfo.userId = 0;
      console.error('userId转换失败:', e);
    }

    // 4. 处理头像路径（保留原逻辑）
    if (userInfo.avatarPath && userInfo.avatarPath.startsWith('/')) {
      userInfo.avatarPath = this.data.baseServerUrl + userInfo.avatarPath;
    }

    // 5. 同步到页面data（保留原逻辑）
    this.setData({
      isLogin: isLogin,
      userInfo: userInfo
    });

    // 最终状态日志：确认 userId 是否正确
    console.log('同步后页面状态 - isLogin:', this.data.isLogin, 'userId:', this.data.userInfo.userId);

    // 6. 登录状态判断（优化：仅当 isLogin 为 true 但 userId 无效时，提示重新登录）
    if (isLogin && this.data.userInfo.userId <= 0) {
      wx.showToast({ title: '用户信息异常，重新登录', icon: 'none', duration: 2000 });
      setTimeout(() => {
        wx.redirectTo({ url: '/pages/login/login' });
      }, 2000);
    } else if (!isLogin) {
      wx.showToast({ title: '请先登录', icon: 'none', duration: 1500 });
      setTimeout(() => {
        wx.redirectTo({ url: '/pages/login/login' });
      }, 1500);
    }
  },

  /**
   * 保留原逻辑，确保调用时同步最新缓存
   */
  getLoginUserInfo() {
    this.syncLoginStatusFromCache();
    const { isLogin, userInfo } = this.data;
    const isUserIdValid = userInfo.userId > 0;
    console.log('getLoginUserInfo校验 - isLogin:', isLogin, 'userId有效:', isUserIdValid);
    return isLogin && isUserIdValid;
  },

  // 以下方法完全保留原逻辑，无需修改
  handleChooseAvatar() {
    if (!this.getLoginUserInfo()) {
      return;
    }

    const that = this;
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success(res) {
        const tempAvatarPath = res.tempFilePaths[0];
        const validPrefixes = ['wxfile://', 'http://tmp/', 'https://tmp/'];
        const isPathValid = validPrefixes.some(prefix => tempAvatarPath.startsWith(prefix));
        
        if (!tempAvatarPath || !isPathValid) {
          wx.showToast({ title: '图片路径无效', icon: 'none' });
          return;
        }
        
        that.previewAvatar(tempAvatarPath);
        that.uploadAvatarToBackend(tempAvatarPath);
      },
      fail(err) {
        console.error('选择头像失败:', err);
        const errorMsg = err.errMsg || '';
        if (errorMsg.includes('deny') || errorMsg.includes('auth')) {
          wx.showToast({ title: '请授予相册/相机权限', icon: 'none' });
        } else {
          wx.showToast({ title: '选择头像失败', icon: 'none' });
        }
      }
    });
  },

  previewAvatar(tempPath) {
    wx.previewImage({
      urls: [tempPath],
      current: tempPath,
      fail(err) {
        console.error('预览头像失败:', err);
        wx.showToast({ title: '预览失败，不影响上传', icon: 'none' });
      }
    });
  },

  uploadAvatarToBackend(tempAvatarPath) {
    if (!this.getLoginUserInfo()) {
      return;
    }

    const that = this;
    const { userInfo } = this.data;
    const userId = userInfo.userId;

    if (typeof userId !== 'number' || userId <= 0) {
      wx.hideLoading();
      wx.showToast({ title: '用户信息异常', icon: 'none' });
      console.error('无效userId:', userId);
      return;
    }

    this.setData({ isAvatarUploading: true });

    const uploadLog = [
      ...this.data.uploadLog, 
      `上传用户ID: ${userId}（登录状态: ${this.data.isLogin}）`, 
      `临时路径: ${tempAvatarPath}`
    ];
    this.setData({ uploadLog });

    wx.showLoading({ title: '上传中...', mask: true });

    wx.uploadFile({
      url: `${this.data.baseServerUrl}/api/user/uploadAvatarFile`,
      filePath: tempAvatarPath,
      name: 'avatarFile',
      formData: { user_id: userId },
      header: {},
      success(uploadRes) {
        uploadLog.push(`上传响应: ${uploadRes.data}`);
        that.setData({ uploadLog });

        if (uploadRes.statusCode !== 200) {
          that.setData({ isAvatarUploading: false });
          wx.hideLoading();
          wx.showToast({ title: `服务器错误: ${uploadRes.statusCode}`, icon: 'none' });
          return;
        }

        let uploadResult;
        try {
          uploadResult = JSON.parse(uploadRes.data);
        } catch (e) {
          that.setData({ isAvatarUploading: false });
          wx.hideLoading();
          uploadLog.push(`解析失败: ${e.message}`);
          that.setData({ uploadLog });
          wx.showToast({ title: '服务器返回格式错误', icon: 'none' });
          return;
        }

        if (uploadResult.code === 500 || uploadResult.error) {
          that.setData({ isAvatarUploading: false });
          wx.hideLoading();
          uploadLog.push(`后端错误: ${uploadResult.error || '未知错误'}`);
          that.setData({ uploadLog });
          wx.showToast({ title: uploadResult.error || '上传失败', icon: 'none' });
          return;
        }

        if (uploadResult && uploadResult.avatarPath && uploadResult.avatarPath.trim()) {
          const relativePath = uploadResult.avatarPath;
          const fullAvatarUrl = that.data.baseServerUrl + relativePath;
          uploadLog.push(`相对路径: ${relativePath}，完整URL: ${fullAvatarUrl}`);
          that.setData({ uploadLog });
          that.updateUserAvatar(userId, relativePath, fullAvatarUrl);
        } else {
          that.setData({ isAvatarUploading: false });
          wx.hideLoading();
          uploadLog.push('未获取有效头像路径');
          that.setData({ uploadLog });
          wx.showToast({ title: '上传失败，请重试', icon: 'none' });
        }
      },
      fail(err) {
        that.setData({ isAvatarUploading: false });
        wx.hideLoading();
        uploadLog.push(`上传失败: ${err.errMsg}`);
        that.setData({ uploadLog });
        console.error('文件上传失败:', err);
        
        if (err.errMsg.includes('timeout')) {
          wx.showToast({ title: '上传超时，请检查网络', icon: 'none' });
        } else if (err.errMsg.includes('connect')) {
          wx.showToast({ title: '无法连接服务器，请检查地址', icon: 'none' });
        } else if (err.errMsg.includes('file not exist')) {
          wx.showToast({ title: '图片文件已失效，请重新选择', icon: 'none' });
        } else {
          wx.showToast({ title: '上传失败，请重试', icon: 'none' });
        }
      }
    });
  },

  updateUserAvatar(userId, avatarPath, fullAvatarUrl) {
    const that = this;
    const uploadLog = [...this.data.uploadLog, `更新头像路径: ${avatarPath}`];
    this.setData({ uploadLog });

    wx.request({
      url: `${this.data.baseServerUrl}/api/user/avatar`,
      method: 'PUT',
      header: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: {
        user_id: userId,
        avatar_path: avatarPath
      },
      success(res) {
        uploadLog.push(`更新响应: ${JSON.stringify(res.data)}`);
        that.setData({ uploadLog });

        if (res.statusCode !== 200) {
          that.setData({ isAvatarUploading: false });
          wx.showToast({ title: `更新失败: ${res.statusCode}`, icon: 'none' });
          return;
        }

        if (res.data === 1) {
          wx.showToast({ title: '头像修改成功' });
          // 修复：更新缓存时同时保留 user_id（避免后续同步再次失败）
          const updatedUserInfo = { 
            ...that.data.userInfo, 
            avatarPath: fullAvatarUrl,
            user_id: userId // 新增：保留后端字段，确保下次同步有值
          };
          wx.setStorageSync('userInfo', updatedUserInfo);
          that.setData({ 
            userInfo: updatedUserInfo,
            isAvatarUploading: false
          });
          that.refreshUserInfoFromBackend(userId);
        } else if (res.data === 0) {
          that.setData({ isAvatarUploading: false });
          wx.showToast({ title: '头像更新失败', icon: 'none' });
        } else {
          that.setData({ isAvatarUploading: false });
          wx.showToast({ title: '后端返回异常', icon: 'none' });
        }
      },
      fail(err) {
        that.setData({ isAvatarUploading: false });
        uploadLog.push(`更新失败: ${err.errMsg}`);
        that.setData({ uploadLog });
        console.error('更新头像失败:', err);
        wx.showToast({ title: '更新请求失败', icon: 'none' });
      },
      complete() {
        wx.hideLoading();
      }
    });
  },

  refreshUserInfoFromBackend(userId) {
    const that = this;
    wx.request({
      url: `${this.data.baseServerUrl}/api/user/${userId}`,
      method: 'GET',
      success(res) {
        if (res.statusCode === 200 && res.data) {
          // 修复：同步后端返回的 user_id 到 userId
          let latestUserInfo = {
            ...res.data,
            // 优先用后端 user_id 赋值，其次用 res.data.userId
            userId: res.data.user_id ? Number(res.data.user_id) : (res.data.userId ? Number(res.data.userId) : 0),
            avatarPath: res.data.avatar_path ? (that.data.baseServerUrl + res.data.avatar_path) : ''
          };
          // 保留 user_id 字段，确保缓存完整性
          latestUserInfo.user_id = latestUserInfo.userId;
          wx.setStorageSync('userInfo', latestUserInfo);
          that.setData({ userInfo: latestUserInfo });
          console.log('刷新用户信息成功，userId:', latestUserInfo.userId);
        }
      },
      fail(err) {
        console.error('刷新用户信息失败:', err);
      }
    });
  },

  // 原有功能方法（完全保留）
  onSetting() { wx.showToast({ title: '进入设置', icon: 'none' }); },
  onMenu() { wx.showToast({ title: '打开菜单', icon: 'none' }); },
  onReply() { 
    wx.navigateTo({
      url: '/pages/chat/chat'
    }); },
  onComment() { wx.showToast({ title: '查看收到评论', icon: 'none' }); },
  onRemind() { wx.showToast({ title: '查看纪念日提醒', icon: 'none' }); },
  onDonateOther() { wx.showToast({ title: '查看他人捐赠', icon: 'none' }); },
  onCreateHero() { wx.showToast({ title: '创建英雄', icon: 'none' }); },
  onMyHero() { wx.showToast({ title: '查看我的英雄', icon: 'none' }); },
  onSuggest() { wx.showToast({ title: '进入建议箱', icon: 'none' }); },
  onMyDonate() { wx.showToast({ title: '查看我的捐赠', icon: 'none' }); }
});