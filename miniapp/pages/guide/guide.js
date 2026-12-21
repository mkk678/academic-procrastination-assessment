const {GUIDE,OPTIONS}=require('../../utils/score');Page({data:{guide:GUIDE,options:OPTIONS},next(){wx.navigateTo({url:'/pages/quiz/quiz'})}})
