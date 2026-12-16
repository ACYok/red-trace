Page({
  data: {
    flowerCount: 1355427,
    bowCount: 1434983,
    provinces: ['广东省', '浙江省', '江苏省'],
    cities: [
      ['珠海市', '广州市', '深圳市'],
      ['宁波市', '杭州市', '温州市'],
      ['南京市', '苏州市', '无锡市']
    ],
    multiIndex: [0, 0],
    province: '',
    city: '',
    name: '',
    comment: '',
    comments: [

    ]
  },
  getdata(){
wx.request({
  url: 'http://localhost:8080/note/belong/纪念碑/id/1',
  method:'GET',
  success:(res)=>{
    this.setData({
      comments:res.data
    })
  }
})
  },
  goBack() {
    wx.navigateBack({ delta: 1 });
  },
  onFlower() {
    this.setData({ flowerCount: this.data.flowerCount + 1 });
  },
  onBow() {
    this.setData({ bowCount: this.data.bowCount + 1 });
  },
  onMultiPickerChange(e) {
    const [pIdx, cIdx] = e.detail.value;
    this.setData({
      multiIndex: [pIdx, cIdx],
      province: this.data.provinces[pIdx],
      city: this.data.cities[pIdx][cIdx]
    });
  },
  onMultiPickerColumnChange(e) {
    let { multiIndex, cities } = this.data;
    multiIndex[e.detail.column] = e.detail.value;
    if (e.detail.column === 0) {
      multiIndex[1] = 0; // 切换省份时重置城市
    }
    this.setData({ multiIndex });
  },
  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },
  onCommentInput(e) {
    this.setData({ comment: e.detail.value });
  },
  onSubmit() {
    const userInfo = wx.getStorageSync('userInfo') || {};
    // 优先取user_id（后端字段），兼容userId（前端字段）
    const userId = userInfo.user_id || userInfo.userId || 0;
    if (!this.data.province || !this.data.city || !this.data.name || !this.data.comment) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    const date = new Date();
    const dateStr = `${date.getFullYear()}年${(date.getMonth()+1).toString().padStart(2,'0')}月${date.getDate().toString().padStart(2,'0')}日`;
    const text = `我是来自${this.data.province}${this.data.city}的一名${this.data.name}对英烈们说：${this.data.comment}\n${dateStr}`;
    const newComment = {
      id: Date.now(),
      text,
      likes: 0
    };
    wx.request({
      url: 'http://localhost:8080/note/add',
      method:'POST',
      data: {
        "user_id":userId,  // 去掉双引号，传变量实际值（确保userId是数字）
        "is_flower_given": 0,
        "is_toast_given": 0,
        "is_salute_given": 0,
        "is_candle_given": 0,  // 修正笔误：去掉L
        "belong": "纪念碑",
        "note":text,
        "belong_id":1
      },
      success:(res)=>{
        wx.showToast({ title: '留言成功', icon: 'success' });
        this. getdata();
      }
    })
  },
  onLike(e) {
    const id = e.currentTarget.dataset.note_id;
    console.log(id);
    wx.request({
      url: `http://localhost:8080/note/like/increment/${id}`,
      method:'PUT',
      success:()=>{
        this.getdata();
        wx.showToast({
          title: "已点赞",
          icon: "none"
        });
      }
    })
  },
  onLoad()
  {
    this. getdata();
  }
}); 