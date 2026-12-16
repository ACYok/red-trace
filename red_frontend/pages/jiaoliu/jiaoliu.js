Page({
  data: {
    // 轮播图数据
    lunbotuList: [
      { imgUrl: 'https://picsum.photos/id/1025/600/400' },
      { imgUrl: 'https://picsum.photos/id/1005/200/200' },
      { imgUrl: 'https://picsum.photos/id/1060/600/400' }
    ],
    // 用户信息
    userAvatar: '/images/avatar-default.png',
    userName: '我',
    // 话题和评论数据
    huati: [],
    comments: [],
    toplist: [],
    // 评论相关状态
    commentContent: {},
    showComments: {},
    // 回复相关状态
    replyContent: '',
    replyingTo: null,
    // 关注状态
    isFollowing: false,
    // 加载状态
    hasMoreData: true,
    isLoading: false,
    page: 1,
    pageSize: 10,
    // 防重复点击
    likedComments: {},
    likedReplies: {},
    likedTopics: {}
  },

  // 页面加载时获取数据
  onLoad() {
    this.getHuatiData();
    this.getUserInfo();
  },

  // 获取用户信息
  getUserInfo() {
    const userInfo = wx.getStorageSync('userInfo') || {};
    const userId = userInfo.user_id || userInfo.userId || 0;
    if (userId) {
      wx.request({
        url: `http://localhost:8080/api/user/${userId}`,
        method: 'GET',
        success: (res) => {
          if (res.data) {
            this.setData({
              userAvatar: res.data.avatar_path ? `http://localhost:8080${res.data.avatar_path}` : this.data.userAvatar,
              userName: res.data.user_name || this.data.userName
            });
          }
        }
      });
    }
  },

  // 获取话题数据（分页）
  getHuatiData() {
    wx.showLoading({ title: '加载中...' });
    this.setData({ isLoading: true });

    wx.request({
      url: `http://localhost:8080/huati/page`,
      method: 'GET',
      data: {
        pageNum: this.data.page,
        pageSize: this.data.pageSize
      },
      success: (res) => {
        const { data, total, hasMore } = res.data;
        const newHuati = this.data.page === 1 ? data : [...this.data.huati, ...data];
        
        this.setData({
          huati: newHuati,
          hasMoreData: hasMore,
          totalHuati: total
        });
        
        this.getComments();
        console.log(newHuati);
      },
      fail: (err) => {
        console.error('话题数据请求失败:', err);
        wx.showToast({ title: '话题加载失败', icon: 'none' });
      },
      complete: () => {
        wx.hideLoading();
        this.setData({ isLoading: false });
      }
    });
  },

  // 获取评论数据
  getComments() {
    wx.showLoading({ title: '加载评论...' });
    
    wx.request({
      url: 'http://localhost:8080/comments/all',
      method: 'GET',
      success: (res) => {
        this.setData({ comments: res.data });
        this.associateCommentsWithHuati();
      },
      fail: (err) => {
        console.error('评论数据请求失败:', err);
        wx.showToast({ title: '评论加载失败', icon: 'none' });
      },
      complete: () => {
        wx.hideLoading();
      }
    });
  },

  // 关联话题和评论
  associateCommentsWithHuati() {
    const { huati, comments } = this.data;
    const updatedHuati = huati.map(topic => {
      const relatedComments = comments
        .filter(comment => comment.huati_id === topic.huati_id && comment.belong_id === 0)
        .map(comment => {
          const replies = comments.filter(
            reply => reply.belong_id === comment.comments_id && reply.huati_id === topic.huati_id
          );
          return {
            ...comment,
            replies: replies || [],
            isLiked: comment.isLiked || false
          };
        });

      return {
        ...topic,
        comments: relatedComments,
        comments_count: relatedComments.length + 
          relatedComments.reduce((total, comment) => total + comment.replies.length, 0),
        showComments: this.data.showComments[topic.huati_id] || false,
        liked: topic.liked || false
      };
    });

    this.setData({ toplist: updatedHuati });
  },

  // 跳转到发布页面
  navigateToPublishPage() {
    wx.navigateTo({
      url: '/pages/publish/publish',
      fail: (err) => {
        console.error('跳转发布页面失败:', err);
        wx.showToast({ title: '跳转失败', icon: 'none' });
      }
    });
  },

  // 关注/取消关注话题
  onFollowTap() {
    this.setData({ isFollowing: !this.data.isFollowing });
    wx.showToast({
      title: this.data.isFollowing ? '已关注话题' : '取消关注',
      icon: 'none',
      duration: 2000
    });
  },

  // 话题点赞功能（区分like和unlike接口）
  onLikeTap(e) {
    // 获取话题ID
    const huatiId = e.currentTarget.dataset.id;
    if (!huatiId) {
      wx.showToast({ title: '参数错误', icon: 'none' });
      return;
    }

    // 获取当前话题列表和状态
    const toplist = [...this.data.toplist];
    const topicIndex = toplist.findIndex(topic => topic.huati_id === huatiId);
    
    if (topicIndex === -1) {
      wx.showToast({ title: '未找到该话题', icon: 'none' });
      return;
    }

    // 防止重复点击
    const likedKey = `topic-${huatiId}`;
    if (!this.data.likedTopics) this.setData({ likedTopics: {} });
    if (this.data.likedTopics[likedKey]) return;
    this.setData({ [`likedTopics.${likedKey}`]: true });

    // 保存当前点赞状态
    const currentTopic = toplist[topicIndex];
    const isCurrentlyLiked = currentTopic.liked || false;
    const currentLikeCount = currentTopic.like_number || 0;

    // 发送点赞请求
    wx.request({
      url: `http://localhost:8080/huati/like/${huatiId}`,
      method: 'PUT',
      data: {
        // 传递当前点赞状态，让后端知道是点赞还是取消点赞
        isLike: !isCurrentlyLiked
      },
      success: (res) => {
        if (res.statusCode === 200) {
          // 请求成功后直接更新数组
          const newLikeState = !isCurrentlyLiked;
          const newLikeCount = newLikeState 
            ? currentLikeCount + 1 
            : Math.max(currentLikeCount - 1, 0);

          // 更新数组中的对应话题
          toplist[topicIndex].liked = newLikeState;
          toplist[topicIndex].like_number = newLikeCount;

          // 实时显示更新后的状态
          this.setData({ toplist });

          // 显示操作成功提示
          wx.showToast({ 
            title: newLikeState ? '点赞成功' : '取消点赞成功', 
            icon: 'success' 
          });
        } else {
          wx.showToast({ title: '操作失败', icon: 'none' });
          console.error('点赞接口返回非成功状态:', res.statusCode);
        }
      },
      fail: (err) => {
        console.error('点赞请求失败:', err);
        wx.showToast({ title: '操作失败', icon: 'none' });
      },
      complete: () => {
        // 允许再次点击
        this.setData({ [`likedTopics.${likedKey}`]: false });
      }
    });
  },


  // 显示/隐藏评论区
  onCommentTap(e) {
    const huatiId = e.currentTarget.dataset.huatiId;
    const toplist = [...this.data.toplist];
    const topicIndex = toplist.findIndex(topic => topic.huati_id === huatiId);
    
    if (topicIndex !== -1) {
      toplist[topicIndex].showComments = !toplist[topicIndex].showComments;
      this.setData({ toplist });
    }
  },

  // 分享功能
  onShareTap(e) {
    const huatiId = e.currentTarget.dataset.huatiId;
    const topic = this.data.toplist.find(topic => topic.huati_id === huatiId);

    if (topic) {
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      });
    }
  },

  // 评论输入
  onCommentInput(e) {
    const huatiId = e.currentTarget.dataset.id;
    const content = e.detail.value;
    const commentContent = { ...this.data.commentContent };
    commentContent[huatiId] = content;
    this.setData({ commentContent });
  },

  // 发送评论
  onSendComment(e) {
    const huatiId = e.currentTarget.dataset.id;
    const content = this.data.commentContent[huatiId] || '';
    const userInfo = wx.getStorageSync('userInfo') || {};
    const userId = userInfo.user_id || userInfo.userId;

    if (!content.trim()) {
      wx.showToast({ title: '请输入评论内容', icon: 'none' });
      return;
    }

    if (!userId) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }

    const newComment = {
      huati_id: huatiId,
      user_id: userId,
      comment: content,
      like_number: 0,
      create_time: new Date().toISOString(),
      belong_id: 0
    };

    wx.request({
      url: 'http://localhost:8080/comments',
      method: 'POST',
      data: newComment,
      success: (res) => {
        if (res.data > 0) {
          const toplist = [...this.data.toplist];
          const topicIndex = toplist.findIndex(topic => topic.huati_id === huatiId);

          if (topicIndex !== -1) {
            const commentWithUserInfo = {
              ...newComment,
              comments_id: res.data,
              user_name: this.data.userName,
              avatar_path: this.data.userAvatar.replace(/^http:\/\/localhost:8080/, ''),
              replies: [],
              isLiked: false
            };

            toplist[topicIndex].comments = [commentWithUserInfo, ...toplist[topicIndex].comments];
            toplist[topicIndex].comments_count = toplist[topicIndex].comments.length + 
              toplist[topicIndex].comments.reduce((total, comment) => total + comment.replies.length, 0);

            const commentContent = { ...this.data.commentContent };
            commentContent[huatiId] = '';

            this.setData({ toplist, commentContent });
            wx.showToast({ title: '评论成功', icon: 'success' });
          }
        } else {
          wx.showToast({ title: '评论失败', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error('发送评论失败:', err);
        wx.showToast({ title: '评论发送失败', icon: 'none' });
      }
    });
  },

  // 打开回复框
  onReplyTap(e) {
    const { huatiid, commentid, username } = e.currentTarget.dataset;
    this.setData({
      replyingTo: { huatiId: huatiid, commentId: commentid, username },
      replyContent: ''
    });
  },

  // 回复内容输入
  onReplyInput(e) {
    this.setData({ replyContent: e.detail.value });
  },

  // 提交回复
  onReplySubmit() {
    if (!this.data.replyContent.trim()) {
      wx.showToast({ title: '请输入回复内容', icon: 'none' });
      return;
    }

    if (!this.data.replyingTo) return;

    const { huatiId, commentId } = this.data.replyingTo;
    const userInfo = wx.getStorageSync('userInfo') || {};
    const userId = userInfo.user_id || userInfo.userId;

    if (!userId) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }

    const replyData = {
      huati_id: huatiId,
      user_id: userId,
      comment: this.data.replyContent,
      like_number: 0,
      create_time: new Date().toISOString(),
      belong_id: commentId
    };

    wx.request({
      url: 'http://localhost:8080/comments',
      method: 'POST',
      data: replyData,
      success: (res) => {
        if (res.data > 0) {
          const toplist = [...this.data.toplist];
          const topicIndex = toplist.findIndex(topic => topic.huati_id === huatiId);

          if (topicIndex !== -1) {
            const commentIndex = toplist[topicIndex].comments.findIndex(
              comment => comment.comments_id === commentId
            );

            if (commentIndex !== -1) {
              if (!toplist[topicIndex].comments[commentIndex].replies) {
                toplist[topicIndex].comments[commentIndex].replies = [];
              }

              const newReply = {
                comments_id: res.data,
                avatar_path: this.data.userAvatar.replace(/^http:\/\/localhost:8080/, ''),
                user_name: this.data.userName,
                target_username: this.data.replyingTo.username,
                comment: this.data.replyContent,
                belong_id: commentId,
                isLiked: false,
                like_number: 0
              };

              toplist[topicIndex].comments[commentIndex].replies.push(newReply);
              toplist[topicIndex].comments_count = toplist[topicIndex].comments.length + 
                toplist[topicIndex].comments.reduce((total, comment) => total + comment.replies.length, 0);

              this.setData({
                toplist,
                replyContent: '',
                replyingTo: null
              });

              wx.showToast({ title: '回复成功', icon: 'success' });
            }
          }
        } else {
          wx.showToast({ title: '回复失败', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error('发送回复失败:', err);
        wx.showToast({ title: '回复发送失败', icon: 'none' });
      }
    });
  },

  // 取消回复
  onCancelReply() {
    this.setData({ replyContent: '', replyingTo: null });
  },

  // 评论点赞功能（区分like和unlike接口）
  onCommentLikeTap(e) {
    const { commentid, huatiid } = e.currentTarget.dataset;
    const toplist = [...this.data.toplist];
    const topicIndex = toplist.findIndex(topic => topic.huati_id === huatiid);
    
    if (topicIndex === -1) return;

    const commentIndex = toplist[topicIndex].comments.findIndex(
      comment => comment.comments_id === commentid
    );
    
    if (commentIndex === -1) return;

    // 防止重复点击
    const likedKey = `comment-${huatiid}-${commentid}`;
    if (this.data.likedComments[likedKey]) return;
    this.setData({ [`likedComments.${likedKey}`]: true });

    // 获取当前点赞状态
    const isCurrentlyLiked = toplist[topicIndex].comments[commentIndex].isLiked;
    // 计算新状态和新数量
    const newLikedState = !isCurrentlyLiked;
    const newLikeCount = isCurrentlyLiked 
      ? toplist[topicIndex].comments[commentIndex].like_number - 1 
      : toplist[topicIndex].comments[commentIndex].like_number + 1;

    // 先更新本地UI
    toplist[topicIndex].comments[commentIndex].isLiked = newLikedState;
    toplist[topicIndex].comments[commentIndex].like_number = newLikeCount;
    this.setData({ toplist });

    // 根据当前状态选择调用点赞或取消点赞接口
    const action = isCurrentlyLiked ? 'unlike' : 'like';
    wx.request({
      url: `http://localhost:8080/comments/${action}/${commentid}`,
      method: 'PUT',
      success: (res) => {
        if (res.statusCode !== 200) {
          throw new Error(`评论${action}接口返回非成功状态`);
        }
      },
      fail: (err) => {
        console.error(`评论${action}请求失败:`, err);
        // 失败时回滚状态
        toplist[topicIndex].comments[commentIndex].isLiked = isCurrentlyLiked;
        toplist[topicIndex].comments[commentIndex].like_number = isCurrentlyLiked 
          ? newLikeCount + 1 
          : newLikeCount - 1;
        this.setData({ toplist });
        wx.showToast({ title: `评论${action}失败`, icon: 'none' });
      },
      complete: () => {
        // 允许再次点击
        this.setData({ [`likedComments.${likedKey}`]: false });
      }
    });
  },

  // 回复点赞功能（区分like和unlike接口）
 // 回复点赞功能（同表结构版）
 onReplyLikeTap(e) {
  const { replyid, commentid, huatiid } = e.currentTarget.dataset;
  // 深拷贝数据以避免引用问题
  const toplist = JSON.parse(JSON.stringify(this.data.toplist));
  
  // 查找对应的话题
  const topicIndex = toplist.findIndex(topic => topic.huati_id === huatiid);
  if (topicIndex === -1) {
    console.error(`未找到话题ID: ${huatiid}`);
    return;
  }

  // 查找对应的评论
  const commentIndex = toplist[topicIndex].comments.findIndex(
    comment => comment.comments_id === commentid
  );
  if (commentIndex === -1) {
    console.error(`未找到评论ID: ${commentid} 在话题: ${huatiid}`);
    return;
  }

  // 查找对应的回复（在同表结构中，回复也是comments表中的一条记录）
  const replyIndex = toplist[topicIndex].comments[commentIndex].replies.findIndex(
    reply => reply.comments_id === replyid
  );
  if (replyIndex === -1) {
    console.error(`未找到回复ID: ${replyid} 在评论: ${commentid}`);
    return;
  }

  // 防止重复点击
  const likedKey = `reply-${huatiid}-${commentid}-${replyid}`;
  if (this.data.likedReplies[likedKey]) return;
  this.setData({ [`likedReplies.${likedKey}`]: true });

  // 获取当前点赞状态
  const reply = toplist[topicIndex].comments[commentIndex].replies[replyIndex];
  const isCurrentlyLiked = reply.isLiked || false;
  // 计算新状态和新数量（确保like_number存在）
  const newLikedState = !isCurrentlyLiked;
  const newLikeCount = isCurrentlyLiked 
    ? (reply.like_number || 0) - 1 
    : (reply.like_number || 0) + 1;

  // 更新本地UI状态
  toplist[topicIndex].comments[commentIndex].replies[replyIndex].isLiked = newLikedState;
  toplist[topicIndex].comments[commentIndex].replies[replyIndex].like_number = newLikeCount;
  this.setData({ toplist });

  // 因为回复和评论在同一个表，使用相同的点赞接口，仅通过ID区分
  const action = isCurrentlyLiked ? 'unlike' : 'like';
  wx.request({
    url: `http://localhost:8080/comments/${action}/${replyid}`,
    method: 'PUT',
    data: {
      // 明确指定这是一个回复的点赞操作（后端可根据需要使用）
      isReply: true
    },
    success: (res) => {
      if (res.statusCode !== 200) {
        console.error(`回复${action}失败，状态码:`, res.statusCode);
        throw new Error(`回复${action}接口返回非成功状态`);
      }
      
      // 如果后端返回了更新后的点赞数，使用后端数据校准
      if (res.data && res.data.like_number !== undefined) {
        const updatedToplist = [...this.data.toplist];
        updatedToplist[topicIndex].comments[commentIndex].replies[replyIndex].like_number = res.data.like_number;
        this.setData({ toplist: updatedToplist });
      }
    },
    fail: (err) => {
      console.error(`回复${action}请求失败:`, err);
      // 失败时回滚状态
      const rollbackToplist = [...this.data.toplist];
      rollbackToplist[topicIndex].comments[commentIndex].replies[replyIndex].isLiked = isCurrentlyLiked;
      rollbackToplist[topicIndex].comments[commentIndex].replies[replyIndex].like_number = isCurrentlyLiked 
        ? newLikeCount + 1 
        : newLikeCount - 1;
      this.setData({ toplist: rollbackToplist });
      wx.showToast({ title: `回复${action}失败`, icon: 'none' });
    },
    complete: () => {
      // 允许再次点击
      this.setData({ [`likedReplies.${likedKey}`]: false });
    }
  });
},


  // 下拉刷新
  onPullDownRefresh() {
    this.setData({ page: 1 });
    this.getHuatiData();
    setTimeout(() => {
      wx.stopPullDownRefresh();
      wx.showToast({ title: '刷新成功', icon: 'success', duration: 1000 });
    }, 500);
  },

  // 上拉加载更多
  onReachBottom() {
    if (!this.data.hasMoreData || this.data.isLoading) return;

    this.setData({ 
      page: this.data.page + 1,
      isLoading: true 
    });
    
    this.getHuatiData();
  }
});
