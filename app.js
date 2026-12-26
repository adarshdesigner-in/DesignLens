const el = id => document.getElementById(id)
const {ratio, suggest} = DesignLens
const fields = [['fg','ink'], ['bg','paper']]
const rules = [['Normal',4.5,7], ['Large',3,4.5]]
let report, previous
const format = r => (Math.floor(r*100)/100).toFixed(2)
function hex(value) {
  let v = value.trim().replace(/^#/,'')
  if (/^[a-f0-9]{3}$/i.test(v)) v = [...v].map(x=>x+x).join('')
  return /^[a-f0-9]{6}$/i.test(v) ? '#'+v.toUpperCase() : null
}
function render() {
  const [a,b] = fields.map(([id,picker])=>{
    const field = el(id), v = hex(field.value)
    field.setAttribute('aria-invalid',!v)
    if(v) el(picker).value = v
    return v
  })
  const invalid = !a || !b
  el('save').disabled = invalid
  el('fix').hidden = true
  el('undo').hidden = !previous
  el('checks').replaceChildren()
  el('preview').hidden = invalid
  el('checks').closest('table').hidden = invalid
  el('error').textContent = invalid ? 'Enter 3 or 6 hex digits for '+(!a?'text':'background')+', e.g. #5540CB.' : ''
  if(invalid) {
    for(const id of ['score','verdict','hint']) el(id).textContent = ''
    el('verdict').className = ''
    return
  }
  const r = ratio(a,b), score = format(r)+':1'
  el('score').textContent = score
  const verdict = el('verdict')
  verdict.className = r>=4.5?'pass':'fail'
  verdict.textContent = r>=7?'✓ AAA normal text':r>=4.5?'✓ AA normal text':'× Fails AA normal'
  verdict.setAttribute('aria-label', score+' '+verdict.textContent)
  Object.assign(el('preview').style,{color:a,backgroundColor:b})
  report = ['DesignLens · WCAG 2.2 text contrast','Text '+a,'Background '+b,'Contrast '+score]
  for(const [label,...limits] of rules) {
    const row = el('checks').insertRow()
    const heading = document.createElement('th')
    heading.scope = 'row'
    heading.textContent = label
    row.append(heading)
    limits.forEach((min,i)=>{
      const badge = document.createElement('span')
      badge.textContent = r>=min?'✓ Pass':'× Fail'
      badge.className = r>=min?'pass':'fail'
      const cell = row.insertCell()
      cell.append(badge, ' '+min+':1')
      report.push(label+' '+(i?'AAA':'AA')+' ≥ '+min+':1 '+badge.textContent)
    })
  }
  const target = r<4.5?4.5:7, next = suggest(a,b,target)
  el('hint').textContent = r>=7?'Meets AAA for normal and large text.':next?'Suggested text color · '+format(ratio(next,b))+':1 with this background.':'Try another background to reach AAA for normal text.'
  if(next && r<7) {
    const fix = el('fix')
    fix.hidden = false
    fix.textContent = 'Apply '+next.toUpperCase()+' for '+(target===7?'AAA':'AA')
    fix.onclick = ()=>{
      previous = a
      el('fg').value = next.toUpperCase()
      render()
      el('undo').focus()
    }
  }
}
el('undo').onclick = ()=>{
  el('fg').value = previous
  previous = null
  render()
  el('fix').focus()
}
for(const [id,picker] of fields) {
  el(id).oninput = ()=>{previous=null; render()}
  el(id).onblur = ()=>{el(id).value=hex(el(id).value)||el(id).value}
  el(picker).oninput = ()=>{el(id).value=el(picker).value.toUpperCase();el(id).oninput()}
}
el('swap').onclick = ()=>{
  const x=el('fg'), y=el('bg')
  ;[x.value,y.value]=[y.value,x.value]
  previous=null
  render()
}
for(const id of ['type','ui']) el(id).onclick = ()=>{
  el('preview').classList.toggle('interface',id==='ui')
  for(const choice of ['type','ui']) el(choice).setAttribute('aria-pressed',choice===id)
}
for(let i=0;i<18;i++){
  const petal = document.createElementNS('http://www.w3.org/2000/svg','ellipse')
  for(const [key,value] of Object.entries({cy:-51,rx:11,ry:45,transform:'rotate('+i*20+')'})) petal.setAttribute(key,value)
  el('bloom').append(petal)
}
el('copy').oninput = ()=>el('headline').textContent=el('copy').value
el('copy').oninput()
render()
el('save').onclick = ()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([report.join('\n')],{type:'text/plain'}))
  link.download='designlens-contrast.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
