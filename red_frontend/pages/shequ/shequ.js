Page({
  data: {
    // 用户信息
    userAvatar: '/images/avatar-default.png',
    
    // 输入内容
    inputContent: '',
    
    // 是否关注话题
    isFollowing: false,
    
    // 帖子列表数据
    posts: [
      {
        id: 1,
        avatar: 'https://picsum.photos/id/1005/200/200',
        username: '阳光使者',
        time: '2小时前',
        content: '今天在地铁上看到一位年轻人主动给老奶奶让座，还帮她提行李，特别暖心！#好人好事#',
        images: ['https://picsum.photos/id/1025/600/400'],
        likes: 245,
        liked: false,
        comments: 32,
        showComments: false,
        commentsList: [
          {
            cid: 101,
            avatar: 'https://picsum.photos/id/1012/200/200',
            username: '爱心传递者',
            text: '这种行为值得点赞！'
          },
          {
            cid: 102,
            avatar: 'https://picsum.photos/id/1027/200/200',
            username: '城市观察员',
            text: '我也经常看到这样的好人好事，社会需要更多温暖'
          }
        ]
      },
      {
        id: 2,
        avatar: 'https://picsum.photos/id/1012/200/200',
        username: '爱心志愿者',
        time: '5小时前',
        content: '周末参与了社区组织的公益活动，为独居老人打扫房间、购买生活用品。老人们都很开心，其实帮助别人也是一种快乐！',
        images: ['https://picsum.photos/id/1060/600/400', 'https://picsum.photos/id/1066/600/400'],
        likes: 567,
        liked: true,
        comments: 89,
        showComments: true,
        commentsList: [
          {
            cid: 201,
            avatar: 'https://picsum.photos/id/1025/200/200',
            username: '热心市民',
            text: '为志愿者点赞！我也想加入'
          },
          {
            cid: 202,
            avatar: 'https://picsum.photos/id/1074/200/200',
            username: '社区工作者',
            text: '感谢你们的付出，社区因为有你们而更美好'
          }
        ]
      },
      {
        id: 3,
        avatar: 'https://picsum.photos/id/1027/200/200',
        username: '暖心路人',
        time: '昨天',
        content: '下雨天，看到一位妈妈带着孩子没带伞，旁边的陌生大哥主动分享了自己的伞，一直把她们送到公交站。虽然是小事，但让人感觉很温暖。',
        images: [],
        likes: 189,
        liked: false,
        comments: 15,
        showComments: false,
        commentsList: []
      }
    ],
    // 控制加载更多的状态
    hasMoreData: true,  // 是否还有更多数据
    isLoading: false,   // 是否正在加载中
    page: 1             // 当前页码，用于区分不同页的数据
  },
  
  // 预定义更多不同的帖子数据模板
  morePostsTemplates: [
    {
      username: '城市之光',
      content: '看到有人的钱包掉在地上，一位小学生捡起后追了很远还给失主，小小年纪就这么有品德，真棒！#好人好事#',
      images: ['https://picsum.photos/id/1059/600/400'],
      likes: 321,
      comments: 45
    },
    {
      username: '善良的陌生人',
      content: '今天在超市看到一位阿姨付款时发现没带手机，后面排队的姑娘主动帮她付了钱，说不用还了，真是暖心！',
      images: [],
      likes: 156,
      comments: 23
    },
    {
      username: '社区小蜜蜂',
      content: '小区里的志愿者们定期组织免费理发活动，特别是为行动不便的老人上门服务，值得称赞！#志愿服务#',
      images: ['https://picsum.photos/id/1062/600/400'],
      likes: 289,
      comments: 56
    },
    {
      username: '爱心传递者',
      content: '公司组织了捐款活动，为山区儿童购买图书和学习用品，希望能帮助他们获得更好的教育资源。#公益行动#',
      images: ['https://picsum.photos/id/20/600/400', 'https://picsum.photos/id/26/600/400'],
      likes: 421,
      comments: 78
    },
    {
      username: '街头暖心人',
      content: '看到一位环卫工人在烈日下工作，一位奶茶店员工主动给了他一杯冰镇奶茶，小小的举动让人感动。',
      images: [],
      likes: 356,
      comments: 42
    }
  ],
  
  // 返回上一页
  onBackTap() {
    wx.navigateBack({
      delta: 1
    });
  },
  
  // 关注/取消关注话题
  onFollowTap() {
    this.setData({
      isFollowing: !this.data.isFollowing
    });
    
    // 显示提示信息
    wx.showToast({
      title: this.data.isFollowing ? '已关注话题' : '取消关注',
      icon: 'none',
      duration: 2000
    });
  },
  
  // 输入内容变化
  onInputChange(e) {
    this.setData({
      inputContent: e.detail.value
    });
  },
  
  // 发布内容
  onPostTap() {
    if (!this.data.inputContent.trim()) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      });
      return;
    }
    
    // 创建新帖子 - 确保添加话题标签
    let contentWithTopic = this.data.inputContent;
    // 检查内容是否已包含话题标签，如果没有则自动添加
    if (!contentWithTopic.includes('#好人好事#')) {
      contentWithTopic += ' #好人好事#';
    }
    
    // 创建新帖子
    const newPost = {
      id: Date.now(), // 使用时间戳作为唯一ID，确保唯一性
      avatar: this.data.userAvatar,
      username: '我',
      time: '刚刚',
      content: contentWithTopic,
      images: [],
      likes: 0,
      liked: false,
      comments: 0,
      showComments: false,
      commentsList: []
    };
    
    // 添加到帖子列表最前面
    const newPosts = [newPost, ...this.data.posts];
    
    // 更新数据
    this.setData({
      posts: newPosts,
      inputContent: ''
    });
    
    // 显示成功提示
    wx.showToast({
      title: '发布成功',
      icon: 'success'
    });
  },
  
  // 点赞
  onLikeTap(e) {
    const postId = e.currentTarget.dataset.id;
    // 创建副本避免直接修改原数据
    const posts = JSON.parse(JSON.stringify(this.data.posts));
    
    // 找到对应的帖子并更新点赞状态
    const postIndex = posts.findIndex(post => post.id === postId);
    if (postIndex !== -1) {
      // 如果已经点赞，则取消点赞（数量减1），否则点赞（数量加1）
      if (posts[postIndex].liked) {
        posts[postIndex].likes -= 1;
      } else {
        posts[postIndex].likes += 1;
      }
      posts[postIndex].liked = !posts[postIndex].liked;
      
      // 更新数据
      this.setData({
        posts: posts
      });
    }
  },
  
  // 评论
  onCommentTap(e) {
    const postId = e.currentTarget.dataset.id;
    // 创建副本避免直接修改原数据
    const posts = JSON.parse(JSON.stringify(this.data.posts));
    
    // 找到对应的帖子并切换评论区显示状态
    const postIndex = posts.findIndex(post => post.id === postId);
    if (postIndex !== -1) {
      posts[postIndex].showComments = !posts[postIndex].showComments;
      
      // 更新数据
      this.setData({
        posts: posts
      });
    }
  },
  
  // 分享
  onShareTap(e) {
    const postId = e.currentTarget.dataset.id;
    const post = this.data.posts.find(post => post.id === postId);
    
    if (post) {
      // 调用微信分享功能
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      });
    }
  },
  
  // 评论输入
  onCommentInput(e) {
    // 这里可以处理评论输入逻辑
    console.log('评论输入:', e.detail.value);
  },
  
  // 显示发布模态框（如果需要更复杂的发布功能）
  showPostModal() {
    // 可以实现更复杂的发布功能，如添加图片等
    wx.showToast({
      title: '打开完整发布界面',
      icon: 'none'
    });
    wx.navigateTo({
      url: '/pages/publish/publish', // 可携带参数
      success: function(res) {
        // 跳转成功的回调
      },
      fail: function(err) {
        // 跳转失败的回调
      }
    })
  },
  
  // 生命周期函数：页面加载时
  onLoad() {
    // 可以在这里获取话题数据
    console.log('话题页面加载');
  },
  
  // 生命周期函数：页面显示时
  onShow() {
    // 可以在这里刷新数据
  },
  
  // 下拉刷新
  onPullDownRefresh() {
    // 模拟刷新数据
    setTimeout(() => {
      // 刷新时重置有更多数据的状态
      this.setData({
        hasMoreData: true,
        page: 1
      });
      wx.stopPullDownRefresh();
      wx.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1000
      });
    }, 1000);
  },
  
  // 上拉加载更多
  onReachBottom() {
    // 如果没有更多数据或正在加载中，则不执行任何操作
    if (!this.data.hasMoreData || this.data.isLoading) {
      return;
    }
    
    // 显示加载中状态
    this.setData({
      isLoading: true
    });
    
    wx.showLoading({
      title: '加载中...'
    });
    
    // 模拟加载更多数据
    setTimeout(() => {
      wx.hideLoading();
      
      // 生成新的随机帖子数据
      const newPosts = [];
      const templateCount = this.morePostsTemplates.length;
      const currentPage = this.data.page;
      
      // 每页加载2条不同的内容
      for (let i = 0; i < 2; i++) {
        // 根据当前页码和索引计算模板索引，确保每次加载不同内容
        const templateIndex = (currentPage * 2 + i) % templateCount;
        const template = this.morePostsTemplates[templateIndex];
        
        // 计算发布时间（随页数增加，时间更早）
        const daysAgo = currentPage * 2 + i + 3;
        const timeText = daysAgo === 1 ? '1天前' : `${daysAgo}天前`;
        
        newPosts.push({
          id: Date.now() + i,
          avatar: `https://picsum.photos/id/${1080 + currentPage * 2 + i}/200/200`,
          username: template.username,
          time: timeText,
          content: template.content,
          images: template.images,
          likes: template.likes - currentPage * 30, // 随页数增加，点赞数递减
          liked: false,
          comments: template.comments - currentPage * 5, // 随页数增加，评论数递减
          showComments: false,
          commentsList: []
        });
      }
      
      // 假设最多加载3页更多数据
      const hasMore = currentPage < 3;
      
      // 更新数据
      this.setData({
        posts: [...this.data.posts, ...newPosts],
        isLoading: false,
        hasMoreData: hasMore,
        page: currentPage + 1
      });
      
      // 如果没有更多数据，提示用户
      if (!hasMore) {
        wx.showToast({
          title: '没有更多数据了',
          icon: 'none',
          duration: 1500
        });
      }
    }, 1500);
  }
});