Page({
  data: {
    topic: '',           // 话题内容
    images: [],          // 已上传的图片列表
    wordCount: 0,        // 字数统计
    isSubmitting: false, // 是否正在提交
    huatiId: null        // 话题ID（用于图片上传）
  },

  // 输入处理
  handleInput(e) {
    const value = e.detail.value;
    this.setData({
      topic: value,
      wordCount: value.length
    });
  },

  // 选择图片
  chooseImage() {
    const remaining = 3 - this.data.images.length;
    if (remaining <= 0) return;

    wx.chooseImage({
      count: remaining,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        this.setData({
          images: [...this.data.images, ...tempFilePaths]
        });
      }
    });
  },

  // 移除图片
  removeImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = [...this.data.images];
    images.splice(index, 1);
    this.setData({ images });
  },

  // 预览图片
  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.images[index],
      urls: this.data.images
    });
  },

  // 提交表单
  submitForm(e) {
    const { topic } = e.detail.value;
    
    if (!topic.trim()) {
      wx.showToast({
        title: '请填写话题内容',
        icon: 'none'
      });
      return;
    }

    this.setData({ isSubmitting: true });
    this.createHuati(topic);
  },

  // 创建话题
  createHuati(topic) {
    const userInfo = wx.getStorageSync('userInfo') || {};
    const userId = userInfo.user_id || userInfo.userId || 0;
    
    if (!userId) {
      this.submitFailed('未获取到用户信息，请重新登录');
      return;
    }
    
    console.log('开始创建话题，用户ID:', userId);
    console.log('话题内容:', topic);
    
    wx.request({
      url: 'http://localhost:8080/huati',
      method: 'POST',
      data: {
        user_id: userId,
        topic: topic,
        click_number: 0,
        hot_number: 0,
        like_number: 0
      },
      // 增加超时设置
      timeout: 10000,
      success: (res) => {
        console.log('创建话题请求成功，状态码:', res.statusCode);
        console.log('完整响应数据:', res);
        console.log('响应数据中的data字段:', res.data);
        console.log('data字段类型:', typeof res.data);
        
        // 检查HTTP状态码
        if (res.statusCode !== 200) {
          this.submitFailed(`服务器请求失败，状态码: ${res.statusCode}`);
          return;
        }
        
        // 检查返回数据是否为对象
        if (typeof res.data !== 'object' || res.data === null) {
          this.submitFailed('服务器返回格式错误，预期为JSON对象');
          return;
        }
        
        // 检查业务状态码
        if (res.data.code !== 200) {
          this.submitFailed(`业务处理失败: ${res.data.error || '未知错误'}`);
          return;
        }
        
        // 检查话题ID是否存在
        const possibleIds = [
          res.data.huatiId,
          res.data.huaTiId,
          res.data.topicId,
          res.data.id,
          res.data.huati_id
        ];
        
        let validHuatiId = null;
        for (const id of possibleIds) {
          if (id !== undefined && id !== null && id !== '' && !isNaN(id)) {
            validHuatiId = id;
            break;
          }
        }
        
        if (validHuatiId === null) {
          console.error('所有可能的话题ID字段均不存在:', possibleIds);
          console.error('服务器返回的所有字段:', Object.keys(res.data));
          this.submitFailed('未获取到话题ID，请检查后端接口');
          return;
        }
        
        // 验证话题ID有效性
        const numericId = Number(validHuatiId);
        if (isNaN(numericId) || numericId <= 0) {
          this.submitFailed(`话题ID无效: ${validHuatiId}`);
          return;
        }
        
        console.log('成功获取话题ID:', numericId);
        this.setData({ huatiId: numericId });
        
        // 处理图片上传
        if (this.data.images.length > 0) {
          this.uploadImages(numericId);
        } else {
          this.submitSuccess();
        }
      },
      fail: (err) => {
        console.error('创建话题请求失败:', err);
        this.submitFailed('网络请求失败，请检查网络连接');
      },
      complete: () => {
        console.log('创建话题请求完成');
      }
    });
  },

  // 上传图片
  uploadImages(huatiId) {
    if (!huatiId || huatiId <= 0) {
      this.submitFailed('话题ID无效，无法上传图片');
      return;
    }
    
    const { images } = this.data;
    const uploadTasks = [];
    
    console.log(`开始上传${images.length}张图片，话题ID:`, huatiId);
    
    images.forEach((imagePath, index) => {
      uploadTasks.push(
        new Promise((resolve, reject) => {
          wx.uploadFile({
            url: 'http://localhost:8080/huati/uploadImages',
            filePath: imagePath,
            name: `image_url${index + 1}`,
            formData: {
              huatiId: huatiId.toString()
            },
            timeout: 15000,
            success: (res) => {
              console.log(`图片${index+1}上传响应:`, res);
              
              try {
                const data = JSON.parse(res.data);
                if (data.code === 200) {
                  resolve();
                } else {
                  reject(data.error || `图片${index+1}上传失败`);
                }
              } catch (e) {
                reject(`图片${index+1}上传返回格式错误`);
              }
            },
            fail: (err) => {
              console.error(`图片${index+1}上传失败:`, err);
              reject(`图片${index+1}上传失败`);
            }
          });
        })
      );
    });
    
    Promise.all(uploadTasks)
      .then(() => {
        this.submitSuccess();
      })
      .catch((err) => {
        this.submitFailed(err);
      });
  },

  // 提交成功处理
  submitSuccess() {
    wx.showToast({
      title: '发布成功',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  },

  // 提交失败处理
  submitFailed(message) {
    this.setData({ isSubmitting: false });
    wx.showToast({
      title: message,
      icon: 'none',
      duration: 3000
    });
    console.error('操作失败:', message);
  }
});
    