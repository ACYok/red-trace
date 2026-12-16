Page({
  data: {
    info: {},
    id:null,
    flowerCount: 13537,
    bowCount: 14283,
    donateCount: 1433,
    provinceList: ['湖南省', '湖北省', '陕西省', '广东省'],
    provinceIndex: 0,
    cityList: ['张家界市', '长沙市', '西安市', '广州市'],
    cityIndex: 0,
    jobList: ['学生', '军人', '教师', '市民'],
    jobIndex: 0,
    commentInput: '',
    commentList: [
      { id: 1, content: '我们说：功勋彪炳史册，精神永垂不朽。', date: '2024年06月12日', like: 21 },
      { id: 2, content: '我是来自湖南省的一名军人对英烈们说：功勋彪炳史册，精神永垂不朽。', date: '2024年06月12日', like: 34 },
      { id: 3, content: '我是来自吉林省白山市的一名学生对英烈们说：功勋彪炳史册，精神永垂不朽。', date: '2024年06月12日', like: 29 },
      { id: 4, content: '我是来自陕西省汉中市的一名学生对英烈们说：功勋彪炳史册，精神永垂不朽。', date: '2024年06月12日', like: 16 },
      { id: 5, content: '我是来自广东省广州市的一名市民对英烈们说：功勋彪炳史册，精神永垂不朽。', date: '2024年06月12日', like: 8 }
    ]
  },
  onLoad(options) {
   this.setData({
            id:options.info
   })
    },
    onShow(){
      wx.request({
        url: `http://localhost:8080/lsly/${this.data.id}`,
        method:'GET',
        success:(res)=>{
          this.setData({
            info:res.data
          })
        }
      })
    }
    ,
  goBack() {
    wx.navigateBack({ delta: 1 });
  },
  onProvinceChange(e) {
    this.setData({ provinceIndex: e.detail.value });
  },
  onCityChange(e) {
    this.setData({ cityIndex: e.detail.value });
  },
  onJobChange(e) {
    this.setData({ jobIndex: e.detail.value });
  },
  onCommentInput(e) {
    this.setData({ commentInput: e.detail.value });
  },
  onSubmitComment() {
    const { provinceList, provinceIndex, cityList, cityIndex, jobList, jobIndex, commentInput, commentList } = this.data;
    if (!commentInput.trim()) {
      wx.showToast({ title: '请输入留言内容', icon: 'none' });
      return;
    }
    const identity = `我是来自${provinceList[provinceIndex]}${cityList[cityIndex]}的一名${jobList[jobIndex]}对英烈们说：`;
    const newComment = {
      id: Date.now(),
      content: identity + commentInput,
      date: new Date().toLocaleDateString().replace(/\//g, '年').replace(/\d+$/, m => m + '日'),
      like: 0
    };
    this.setData({
      commentList: [newComment, ...commentList],
      commentInput: ''
    });
  },
  onLikeComment(e) {
    const id = e.currentTarget.dataset.id;
    const list = this.data.commentList.map(item => {
      if (item.id === id) {
        return { ...item, like: item.like + 1 };
      }
      return item;
    });
    this.setData({ commentList: list });
  },
  onSalute(){
    const it=this.data.info;
    it.salute_number=it.salute_number+1;
   wx.request({
     url:`http://localhost:8080/lsly/salute/${this.data.info.lsly_id}`,
     method:'PUT',
     success:()=>{
       this.setData({
         info:it
       })
       wx.showToast({
        title: '已敬礼',
        icon: "none"
      });
     }

   })
  },
  onLike(){
    const it=this.data.info;
    it.like_number=it.like_number+1;
   wx.request({
     url:`http://localhost:8080/lsly/like/${this.data.info.lsly_id}`,
     method:'PUT',
     success:()=>{
       this.setData({
         info:it
       })
       wx.showToast({
        title: '已点赞',
        icon: "none"
      });
     }

   })
  }
}); 