const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  // 格式化日期时间
  // year/month/day hour:minute:second
  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

// 把数字转为字符串，确保是两位数
// 若数字转字符串后长度为 1（ 如 1）， 前面补 0， 返回 '01'；
// 若本身是两位数（ 如 12）， 直接返回 '12'
const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

module.exports = {
  formatTime
}