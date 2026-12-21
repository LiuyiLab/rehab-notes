const video=document.querySelector('video'),play=document.querySelector('.play')
video.controls=false
play.onclick=async()=>{
  play.hidden=true
  video.controls=true
  try { await video.play() } catch { play.hidden=false }
}
video.onended=()=>{play.hidden=false;video.controls=false}
const steps=document.querySelector('.steps'),buttons=[...steps.querySelectorAll('button')]
const info=document.createElement('div')
info.className='explain'
info.setAttribute('aria-live','polite')
steps.append(info)
const full=document.getElementById('full'),current=document.getElementById('current'),modal=document.querySelector('dialog'),big=modal.querySelector('img')
function view(button){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  current.src='media/'+button.dataset.img+'.webp?v=555'
  full.href='media/'+button.dataset.img+'.png?v=555'
  current.alt=button.dataset.title+'（虚构病例）'
  info.textContent=button.querySelector('small').textContent
}
buttons.forEach(b=>b.onclick=()=>view(b))
view(buttons[0])
full.onclick=e=>{
  if(!modal.showModal)return
  e.preventDefault()
  big.classList.remove('zoom')
  big.src=current.src
  const large=new Image()
  large.onload=()=>{if(modal.open && full.href===large.src)big.src=large.src}
  large.src=full.href
  big.alt=current.alt
  modal.showModal()
  modal.scrollTo(0,0)
}
modal.querySelector('button').onclick=()=>modal.close()
big.onclick=()=>big.classList.toggle('zoom')
modal.onclick=e=>{if(e.target===modal)modal.close()}

const copyOutline = document.getElementById('copy-outline')
const outline = document.getElementById('outline-text')
const statusText = document.getElementById('copy-status')
if (copyOutline && outline && statusText) {
  copyOutline.hidden = false
  copyOutline.onclick = async () => {
    try {
      await navigator.clipboard.writeText(outline.textContent)
      statusText.textContent = '已复制，可粘贴后填写。'
    } catch {
      const selection = window.getSelection()
      if (selection) selection.selectAllChildren(outline)
      statusText.textContent = '请手动复制上方提纲。'
    }
  }
}
