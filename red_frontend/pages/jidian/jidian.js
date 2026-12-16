Page({
  data: {
    item:[],
    list:[],
    targetUser: null ,// 存储找到的 user_id 的数据
    Id:null,
    content:null
  },
  getNoteBelongData() {
    // 先校验关键参数，避免无效请求
 
  
    wx.request({
      url: `http://localhost:8080/note/belong/祭奠/id/${this.data.item.lsml_id}`,
      method: 'GET',
      success: (res) => {
        console.log("笔记归属数据：", res.data);
        this.setData({
          list:res.data
        })
      },
      fail: (err) => {
        console.error("请求失败：", err);
        this.setData({ list: [] });
        wx.showToast({ title: '网络异常，加载失败', icon: 'none' });
      }
    });
  },
  /**
 * 拼接烈士信息为指定文本格式
 * @param {Object} martyrInfo - 烈士信息对象（包含lsml_name、birthday、dathday、dathplace等字段）
 * @returns {string} 拼接后的完整文本
 */
formatMartyrText(martyrInfo) {
  // 为避免数据缺失导致文本异常，先定义默认值
  const name = martyrInfo?.lsml_name || "未知烈士";
  const birthday = martyrInfo?.birthday || "未知日期";
  const deathDay = martyrInfo?.dathday || "未知日期"; // 注意原数据中“dathday”可能是“deathday”的拼写偏差，需与后端确认字段名
  const deathPlace = martyrInfo?.dathplace || "未知地点"; // 同理“dathplace”可能是“deathplace”的拼写偏差

  // 拼接成目标格式文本
  return `${name}出生于${birthday}，于${deathDay}在${deathPlace}英勇牺牲`;
},
  handleOperate(e) {
    this.getNoteBelongData();
    this.findUserById(this.data.Id);
    console.log('Id:'+this.data.Id);
    const userInfo = wx.getStorageSync('userInfo') || {};
    // 优先取user_id（后端字段），兼容userId（前端字段）
    const userId = userInfo.user_id || userInfo.userId || 0;
   console.log('this.data.targetUser:',this.data.targetUser)
    if(!this.data.targetUser){
      wx.request({
        url: 'http://localhost:8080/note/add',
        method:'POST',
        data: {
          "user_id": this.data.Id,  // 去掉双引号，传变量实际值（确保userId是数字）
          "is_flower_given": 0,
          "is_toast_given": 0,
          "is_salute_given": 0,
          "is_candle_given": 0,  // 修正笔误：去掉L
          "belong": "祭奠",
          "belong_id": this.data.item.lsml_id  // 去掉双引号，传变量实际值（确保是数字）
        },
        success:(res)=>{ // 必须传入 res 参数
          console.log('新增笔记请求成功，后端返回：', res.data);
          if (res.statusCode === 200) {
            if (res.data.code === 200 || res.data === 1) {
              wx.showToast({ title: '笔记新增成功！', icon: 'success' });
              this.setData({ noteContent: '' });
            } else {
              wx.showToast({
                title: `新增失败：${res.data.msg || '未知错误'}`,
                icon: 'none',
                duration: 2000
              });
            }
          } else {
            wx.showToast({ title: `服务器错误[${res.statusCode}]`, icon: 'none' });
          }
        },
        fail:(err)=>{ // 补充失败回调，方便排查
          console.error('新增笔记请求失败：', err);
          wx.showToast({ title: '网络异常，新增失败', icon: 'none' });
        }
      })
  }
    const type = e.currentTarget.dataset.type;
    wx.showToast({
      title: `已${type}`,
      icon: "none"
    });
    setTimeout(() => {
      this.getNoteBelongData(); // 封装请求为方法，更清晰
    }, 500); 
    setTimeout(() => {
      if(type&&type=='敬礼'){
        const item1=this.data.item;
          item1.salute_number= item1.salute_number+1;
        wx.request({
          url: `http://localhost:8080/lsml/incrementSalute/${this.data.item.lsml_id}`,
          method:'POST',
          success:(res)=>{
              this.setData({
             item:item1
         })
          }
        }),
        wx.request({
          url: `http://localhost:8080/note/updateSalute/${this.data.targetUser.note_id}/true`,
          method:'PUT',
          success:()=>{
            console.log("已敬礼")
          }
        })
      }
      else if(type&&type=='献花'){ 
        const item1=this.data.item;
          item1.flowers_number= item1.flowers_number+1;
        wx.request({
          url: `http://localhost:8080/lsml/incrementFlowers/${this.data.item.lsml_id}`,
         method:'POST',
         success:(res)=>{
             this.setData({
            item:item1
        })
         }
          }) 
          wx.request({
            url: `http://localhost:8080/note/updateFlower/${this.data.targetUser.note_id}/true`,
            method:'PUT',
            success:()=>{
              console.log("已献花")
            }
          })
        
      }
      else if(type&&type=='敬酒'){
        const item1=this.data.item;
        item1.toast_number= item1.toast_number+1;
        wx.request({
          url: `http://localhost:8080/lsml/incrementToast/${this.data.item.lsml_id}`,
          method:'POST',
          success:(res)=>{
            wx.request({
              url: `http://localhost:8080/note/updateToast/${this.data.targetUser.note_id}/true`,
              method:'PUT',
              success:()=>{
                console.log("已敬酒")
              }
            });
              this.setData({
             item:item1
         })
  
          }
        })
      
      }
      else{
        const item1=this.data.item;
        item1.candle_number= item1.candle_number+1;
        wx.request({
          url: `http://localhost:8080/lsml/incrementCandle/${this.data.item.lsml_id}`,
          method:'POST',
          success:(res)=>{
              this.setData({
             item:item1
         })
          }
        })
        wx.request({
          url: `http://localhost:8080/note/updateCandle/${this.data.targetUser.note_id}/true`,
          method:'PUT',
          success:()=>{
            console.log("已点烛")
          }
        })
      }
    }, 300); 
   
    // 后端接口，记录操作
  },
  handleShare() {
    wx.showActionSheet({
      itemList: ["分享到微信", "分享到朋友圈"],
      success(res) {
        if (res.tapIndex === 0) {
          // 分享到微信逻辑
        } else if (res.tapIndex === 1) {
          // 分享到朋友圈逻辑
        }
      }
    });
  },
  showMore() {
    wx.showModal({
      title: "更多功能",
      content: "",
      showCancel: false
    });
  },

  // 捐赠页面跳转
  handleDonate() {
    this.speakText();
  },
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      currentTab: tab
    });
  },
  speakText() {
    const plugin = requirePlugin('WechatSI');
    const innerAudioContext = wx.createInnerAudioContext();
  

    // 调用插件的语音合成接口
    plugin.textToSpeech({
      lang: "zh_CN", // 中文
      tts: true,
      content: this.data.content,
      success: res => {
        // 播放生成的语音
        innerAudioContext.src = res.filename;
        innerAudioContext.play();
      },
      fail: function(res) {
        wx.showToast({ title: '朗读失败', icon: 'none' });
      }
    });
  },

  onLoad(options) {
   this.getNoteBelongData();
    const userInfo = wx.getStorageSync('userInfo') || {};
// 优先取user_id（后端字段），兼容userId（前端字段）
const userId = userInfo.user_id || userInfo.userId || 0;
this.setData({
  Id:userId
})


    const type = options.type;
    console.log("options.martyrId");
    console.log(options.martyrId);
    // 根据传递的 type 获取对应英烈信息
    wx.request({
      url: `http://localhost:8080/lsml/${options.martyrId}`,
      method:'GET',
      success:(res)=>{
        console.log("item数据");
        console.log(res.data);
        const resultText = this.formatMartyrText(res.data);
        console.log(resultText);
   
this.setData({
  item: res.data,
  // 若 profit 存在则用 profit，否则用 resultText
  content: res?.data?.profit ?? resultText
});
      }
    })
    wx.request({
      url: `http://localhost:8080/note/belong/祭奠/id/${options.martyrId}`,
      method:'GET',
      success:(res)=>{
        console.log("list数据");
        console.log(res.data);
       this.setData({
        list:res.data
       })
      }
    })
    setTimeout(() => {

      this.findUserById(userId ); // 1秒后执行查找
    }, 1000); // 延迟时间（毫秒），可根据需要调整

  },
  findUserById(targetUserId) {
    const { list } = this.data;
    console.log("zhi");
    console.log(this.data.list);
    // 遍历数组，找到 user_id === targetUserId 的第一项
    const foundUser = list.find(user => {
      // 注意：确保 user_id 是数字类型（避免字符串/数字不匹配，如 "1" vs 1）
      return Number(user.user_id) === targetUserId;
    });

    if (foundUser) {
    
      this.setData({ targetUser: foundUser }); // 同步到页面渲染
      console.log('找到 user_id=1 的数据：',this.data.targetUser);
    } else {
      console.log('未找到 user_id=1 的数据');
      this.setData({ targetUser: null });
    }
  }
,

  onShow(){
   
  }



});