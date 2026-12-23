import {Row} from './row.mjs'
import {lateral,lessons,responses,stepAt} from './lesson.mjs'

const hinge=['屈髋，像往后坐在凳子上','双脚站稳，膝盖微弯，臀部向后送。背部自然伸展，双手垂在肩膀下方。']
const base={
 trialGoal:2,workGoal:6,version:1,
 choice:'先慢慢站直，放松双臂。如果能稳住身体、全程没有不适，可以继续空手，或选能轻松控制的轻哑铃。'
}
export const catalog=[
 {
  ...base,id:'bent-over-row',name:'俯身哑铃划船',target:'背部',view:'side',createEngine:()=>new Row(),
  video:'./vendor/row.mp4',bytes:353855,poster:'./vendor/row.jpg',
  capability:'节奏跟练 · 侧面相机试验',
  setup:'示范用斜前方展示。相机计数时请侧对手机，镜头约在髋部高度，近侧肩、肘、腕、髋都要入镜。',
  limit:'只看近侧手臂拉起和放回。无法比较双臂，也看不出肌肉发力或腰背是否安全。遮挡时会暂停计数。',
  labels:['俯身','拉起','还原'],up:'呼气，肘往后拉',down:'吸气，慢慢放回',
  lessons:[
   [...hinge,.55],
   ['手像钩子，双肘往后拉','沿着身体两侧把肘拉向下肋，感受背部中间向内靠拢。停稳，别借起身的力。',2.95],
   ['慢慢松开，手回到肩下','保持身体不动，像慢慢放长两根绳子。肩膀别往前掉，手臂自然垂下再开始下一次。',4.25]
  ],
  stepAt:t=>t<1||t>5.2?0:t<3.1?1:2,
  feels:['背部中间在用力','主要是手臂累','腰背很难稳住'],
  responses:[
   ['记住双肘向后走的路线','下次保持同样的幅度，慢慢放回，不急着加重。'],
   ['下次先空手，试试用肘带动','手像两个钩子，把肘沿身体两侧向后拉。不必追求酸胀感。'],
   ['先放下哑铃，休息一下','下次先空手练习屈髋，能稳住身体再拉。如果仍不舒服，停止练习。'],responses[3]
  ]
 },
 {
  ...base,id:'reverse-fly',name:'俯身反向飞鸟',target:'肩后侧',view:null,
  video:'./vendor/fly.mp4',bytes:326201,poster:'./vendor/fly.jpg',
  capability:'节奏跟练 · 手动计数',
  setup:'把手机放在方便听到口令的位置，双臂两侧留足空间。跟练时不用抬头看屏幕。',
  limit:'不开相机，不判断动作。跟随语音或字幕，结束后自己确认次数。',
  labels:['俯身','展开','还原'],up:'呼气，向两侧打开',down:'吸气，慢慢收回',
  lessons:[
   [...hinge,.55],
   ['像展开一对翅膀','手肘微弯，弯曲角度基本不变。用肘带着双臂向两侧打开，感受肩后侧用力，别向后划。',2.85],
   ['稳住上身，缓缓收回','像慢慢把翅膀合起来，双手回到肩膀下方。别借甩动开始下一次。',3.85]
  ],
  stepAt:t=>t<1||t>4.3?0:t<3.1?1:2,
  feels:['肩膀后侧在用力','脖子紧，肩膀往上跑','像在用手拉哑铃'],
  responses:[
   ['记住肩后侧的感觉','下次也让肘带着手向两侧展开，保持相同节奏。'],
   ['先放松颈部','下次空手试试小一点的幅度，让肩膀远离耳朵。'],
   ['把双臂想成翅膀','肘微弯，保持这个角度向两侧展开。下次先空手感受。'],responses[3]
  ]
 },
 {
  ...lateral,name:'哑铃侧平举',target:'肩外侧',poster:'./vendor/raise.jpg',
  capability:'正面计数 · 动作提示',
  setup:'手机固定在胸口高度，正对身体，相距约两米。双臂展开时双手和腰胯都要入镜。',
  limit:'正面估计两臂高低、侧摆、疑似耸肩、屈肘、抬起过高和放下速度。无法判断肌肉发力、哑铃重量或前后晃动。',
  labels:['站好','抬起','放下'],up:'呼气，双肘外抬',down:'吸气，慢慢放回',
  lessons,stepAt,responses,feels:['肩膀外侧在用力','脖子或肩膀上方更累','主要是手臂累，肩膀没感觉'],
  choice:'先放松双臂。如果肩膀外侧有用力感，动作也能控制，可以继续空手，或选择能轻松控制的轻哑铃。'
 }
]

// Only an explicit confirmation advances the Course. Rhythm ticks never call step.
export class Manual {
 count=0
 reset(){}
 step({confirmed}){
  if(confirmed!==true)return {ignored:true}
  this.count++
  return {result:{counted:true}}
 }
}
