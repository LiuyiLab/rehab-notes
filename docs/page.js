const $=q=>document.querySelector(q)
const video=$('video'),play=$('.play'),toc=$('#toc'),toggle=$('#toc-switch'),jumps=$('#jumps')
const chapters=Array.from(toc.querySelectorAll('button'))
const pins=Array.from(jumps.querySelectorAll('button'))
const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')
let activeChapter=-1
function markTime(){
 let index=0
 chapters.forEach((b,i)=>{if(video.currentTime+.035>=Number(b.dataset.seek))index=i})
 if(activeChapter===index)return
 activeChapter=index
 chapters.forEach((b,i)=>i===index?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))
 pins.forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(Number(b.dataset.seek)-Number(chapters[index].dataset.seek))<.1)))
 $('#chapter-label').textContent=chapters[index].lastChild.textContent
}
function directory(open){
 toggle.setAttribute('aria-expanded',String(open))
 toc.hidden=!open
 jumps.hidden=open
}
function showMovie(){
 const bounds=video.getBoundingClientRect()
 if(bounds.top<0||bounds.bottom>window.innerHeight)$('#demo').scrollIntoView({block:'start',behavior:'instant'})
}
const message=$('#video-message')
let attempt=0,delay,requested=null
function clearMessage(){
 clearTimeout(delay)
 message.textContent=''
}
function showLoading(){
 clearTimeout(delay)
 delay=setTimeout(()=>{if(!video.paused||video.seeking)message.textContent='正在加载视频…'},450)
}
video.addEventListener('waiting',showLoading)
video.addEventListener('seeking',showLoading)
video.addEventListener('playing',clearMessage)
video.addEventListener('pause',clearMessage)
video.addEventListener('seeked',clearMessage)
video.addEventListener('loadedmetadata',()=>{
 if(requested!==null&&Math.abs(video.currentTime-requested)>.3)video.currentTime=requested
 requested=null
})

async function start(at){
 const seq=++attempt
 clearMessage()
 if(video.error)video.load()
 requested=at==null?null:Number(at)
 if(at!=null){
  directory(false)
  if(video.readyState>0){video.currentTime=requested;requested=null}
  markTime()
 }
 play.hidden=true
 video.controls=true
 showMovie()
 showLoading()
 try{await video.play()}
 catch(e){
  if(seq!==attempt||e.name==='AbortError')return
  play.hidden=false
  clearMessage()
  message.textContent='视频加载失败，请点播放重试或下载观看。'
 }
}
$('.watch').hidden=false
play.hidden=false
video.controls=false
toggle.onclick=()=>directory(toc.hidden)
play.onclick=()=>start(video.ended?0:null)
for(const b of [...chapters,...pins])b.onclick=()=>start(b.dataset.seek)
video.addEventListener('timeupdate',markTime)
video.addEventListener('seeked',markTime)
video.addEventListener('play',()=>{play.hidden=true;video.controls=true})
video.addEventListener('ended',()=>{play.hidden=false;video.controls=false})
markTime()
const tour=[
 {
  "img": "start",
  "title": "打开示范库",
  "hint": "在「患者管理」左栏找到「示范库」。点击图中的蓝圈，看看里面有哪些虚构病例。",
  "action": "示范库",
  "x": 257,
  "y": 521,
  "time": 7.566666666666666
 },
 {
  "img": "picker",
  "title": "选择脑卒中恢复期",
  "hint": "在展开的列表里选择「脑卒中恢复期（18 床）」。请在独立演示环境试用，避免把示范资料混入工作档案。",
  "action": "选 18 床",
  "x": 168,
  "y": 652,
  "time": 7.566666666666666
 },
 {
  "img": "overview",
  "title": "核对 18 床档案",
  "hint": "核对床号、姓名「示范甲」和主要诊断。这里已有 2 条病程，点击「前往每日病程」。",
  "action": "每日病程",
  "x": 580,
  "y": 324,
  "time": 35.9
 },
 {
  "img": "daily",
  "title": "录入今天的查房所见",
  "hint": "点「本次查房」输入框，演示会填入下方虚构记录。在软件中跟做时，可直接复制这段文字。",
  "action": "填入示例",
  "x": 440,
  "y": 423,
  "time": 40.86666666666667
 },
 {
  "img": "type16",
  "title": "生成一份可编辑的草稿",
  "hint": "核对左右侧、肌力等级和巴氏指数，再点「整理并生成」。右侧将出现病程草稿。",
  "action": "整理并生成",
  "x": 524,
  "y": 598,
  "time": 48.86666666666667
 },
 {
  "img": "comparison",
  "title": "找到前次记录",
  "hint": "向下看，草稿下方列出两项变化。点「对照与复核」，查看各项记录的日期和内容。",
  "action": "对照与复核",
  "x": 904,
  "y": 747,
  "time": 55.5
 },
 {
  "img": "review",
  "title": "核实肌力变化",
  "hint": "左下肢肌力由 3+ 级变为 4 级。核对依据后关闭窗口，演示会补上「转移时需要口头提示」。",
  "action": "关闭对照",
  "x": 1019,
  "y": 87,
  "time": 59.666666666666664
 },
 {
  "img": "toSave14",
  "title": "修改后再保存",
  "hint": "确认补写的句子已出现在正文中。医生逐项复核后点「保存病程」，再从本机重新打开 18 床。",
  "action": "保存病程",
  "x": 1044,
  "y": 790,
  "time": 63.666666666666664
 },
 {
  "img": "history",
  "title": "重开档案，连续阅读",
  "hint": "病程已从 2 条变成 3 条。点击左侧「连续」，把首程和已保存的病程放在一起读。",
  "action": "连续",
  "x": 251,
  "y": 259,
  "time": 70.7
 },
 {
  "img": "read",
  "title": "把新记录排在前面",
  "hint": "点「倒序」，从最近一次查房开始读。这里的排序只改变阅读顺序。",
  "action": "倒序",
  "x": 805,
  "y": 235,
  "time": 70.7
 },
 {
  "img": "desc",
  "title": "确认补写内容还在",
  "hint": "查看第一条病程，找出「转移时需要口头提示」。此处「导出 Word」得到 .doc。要导出完整 .docx，请回到「患者管理」。",
  "action": "患者管理",
  "x": 81,
  "y": 95,
  "time": 75.76666666666667
 },
 {
  "img": "archive",
  "title": "导出住院病历",
  "hint": "点「导出完整 .docx」即可保存住院档案，无需办理出院。继续演示会定位到页面下方的出院栏。",
  "action": "导出完整 .docx",
  "x": 732,
  "y": 382,
  "time": 130.2
 },
 {
  "img": "detail_beforeDc",
  "title": "预览出院小结",
  "hint": "在「档案 · 首程 · 出院」下方，点「办理出院」打开预览。只有确实需要归档时才在软件里确认出院。",
  "action": "办理出院",
  "x": 1159,
  "y": 629,
  "time": 134.6
 },
 {
  "img": "leave",
  "title": "核对小结并归档",
  "hint": "核对日期、出院情况和小结正文。确认后软件将归档并下载完整 .docx。这里仅演示结果，不操作真实档案。",
  "action": "确认出院",
  "x": 514,
  "y": 774,
  "time": 138.53333333333333
 },
 {
  "img": "left2",
  "title": "在已出院列表核对",
  "hint": "18 床已归入「已出院」。打开导出的文件，可以核对出院小结、首次病程和 3 条日常病程。",
  "action": "",
  "x": 0,
  "y": 0,
  "time": 143.16666666666666
 }
]
const nav=Array.from(document.querySelectorAll('[data-step]'))
const im=$('#current'),spot=$('#spot'),next=$('.next'),prev=$('.prev'),replay=$('#replay')
const modal=$('dialog'),big=$('dialog img')
let current=0,loading=0
function preview(i){
 const entry=tour[i]
 current=i
 const seq=++loading
 const stage=nav.filter(b=>Number(b.dataset.step)<=i).pop()
 nav.forEach(b=>b.setAttribute('aria-pressed',String(b===stage)))
 $('#counter').textContent='第 '+(i+1)+' 步  /  共 '+tour.length+' 步'
 $('#lesson').textContent=entry.title
 $('#directions').textContent=entry.hint
 next.textContent=i===tour.length-1?'再练一次 ↻':'下一步 →'
 prev.disabled=i===0
 replay.textContent='▶  看这一步  '+clock(entry.time)
 spot.hidden=true
 im.alt=entry.title+'（18 床虚构病例）'
 const path='media/tour/small/'+entry.img+'.webp'
 im.classList.add('pending')
 im.onload=()=>{
  if(seq!==loading)return
  im.classList.remove('pending')
  spot.style.left=(entry.x/1440*100)+'%'
  spot.style.top=(entry.y/840*100)+'%'
  spot.setAttribute('aria-label','模拟点击「'+entry.action+'」')
  spot.title=entry.action
  spot.hidden=!entry.action
  if(i>0&&i+1<tour.length){const buffer=new Image();buffer.fetchPriority='low';buffer.src='media/tour/small/'+tour[i+1].img+'.webp'}
 }
 im.onerror=()=>{
  if(seq!==loading)return
  if(im.src.includes('/small/')){im.src='media/tour/'+entry.img+'.webp';return}
  im.classList.remove('pending')
  im.alt='截图加载失败，可点「下一步」继续，或点击对应的视频片段。'
 }
 im.src=path
}
function practice(i){
 video.pause()
 preview((i+tour.length)%tour.length)
}
$('.tour-nav').hidden=false
$('.walk').hidden=false
for(const b of nav)b.onclick=()=>practice(Number(b.dataset.step))
next.onclick=spot.onclick=()=>practice(current+1)
prev.onclick=()=>practice(current-1)
$('#reset').onclick=()=>practice(0)
replay.onclick=()=>start(tour[current].time)
function loadLarge(){
 const i=current
 big.alt=im.alt
 big.src=im.src
 const hi=new Image()
 hi.onload=()=>{if(modal.open&&current===i)big.src=hi.src}
 hi.src='media/tour/'+tour[i].img+'.webp'
}
function showLarge(){
 big.classList.remove('zoom')
 loadLarge()
 if(!modal.showModal){window.open(im.src,'_blank','noopener');return}
 modal.showModal()
 modal.scrollTo(0,0)
}
$('#full').onclick=$('#zoom').onclick=showLarge
modal.querySelector('button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
big.onclick=e=>{
 const box=big.getBoundingClientRect(),x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height
 const zoom=big.classList.toggle('zoom')
 modal.scrollTo(zoom?x*big.clientWidth-modal.clientWidth/2:0,zoom?y*big.clientHeight-modal.clientHeight/2:0)
}
modal.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  practice(current+(e.key==='ArrowRight'?1:-1))
  big.classList.remove('zoom');loadLarge();modal.scrollTo(0,0)
 }
})
preview(0)
function copier(button,target,message,success){
 button.hidden=false
 button.onclick=async()=>{
  try{await navigator.clipboard.writeText(target.textContent);message.textContent=success}
  catch{
   const selection=window.getSelection()
   if(selection){selection.removeAllRanges();selection.selectAllChildren(target)}
   message.textContent='已选中文字，请手动复制。'
  }
 }
}
copier($('#copy-example'),$('#example'),$('#example-status'),'已复制，请粘贴到「每日病程」的「本次查房」。')
copier($('#copy-outline'),$('#outline-text'),$('#copy-status'),'已复制，可粘贴后填写。')
