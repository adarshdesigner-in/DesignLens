const el=id=>document.getElementById(id)
const {ratio,suggest}=DesignLens
const fields=[['fg','ink'],['bg','paper']]
const rules=[['AA · Normal text',4.5],['AA · Large text',3],['AAA · Normal text',7],['AAA · Large text',4.5]]
let report
function render(){
  const [a,b]=fields.map(([id,picker])=>{
    const field=el(id),v=field.value.trim()
    const valid=/^#[a-f0-9]{6}$/i.test(v)
    field.setAttribute('aria-invalid',!valid)
    if(valid) el(picker).value=v
    return valid?v:null
  })
  const invalid=!a||!b
  el('save').disabled=invalid
  el('fix').hidden=true
  el('checks').replaceChildren()
  el('preview').style.visibility=invalid?'hidden':'visible'
  if(invalid){
    el('score').textContent='—'
    el('hint').textContent='Enter a six-digit hex color such as #123456.'
    return
  }
  const r=ratio(a,b),score=(Math.floor(r*100)/100).toFixed(2)+':1'
  el('score').textContent=score
  Object.assign(el('preview').style,{color:a,backgroundColor:b})
  report=['DesignLens · WCAG 2.2 text contrast','Text '+a,'Background '+b,'Contrast '+score]
  for(const [label,min] of rules){
    const row=document.createElement('div'),badge=document.createElement('strong')
    row.textContent=label+'  ('+min+':1)'
    badge.textContent=r>=min?'Pass':'Fail'
    badge.className=r>=min?'pass':'fail'
    row.append(badge)
    el('checks').append(row)
    report.push(row.firstChild.textContent+' '+badge.textContent)
  }
  const target=r<4.5?4.5:7
  const next=suggest(a,b,target)
  el('hint').textContent=r>=7?'Meets AAA for normal text.':next?'Try this text color for '+(target===7?'AAA':'AA')+' normal text.':'Change the background to reach AAA for normal text.'
  if(next&&r<7){
    el('fix').hidden=false
    el('fix').textContent='Apply '+next.toUpperCase()+' →'
    el('fix').onclick=()=>{el('fg').value=next.toUpperCase();render()}
  }
}
for(const [id,picker] of fields){
  el(id).oninput=render
  el(picker).oninput=()=>{el(id).value=el(picker).value.toUpperCase();render()}
  el(picker).oninput()
}
el('swap').onclick=()=>{
  const x=el('fg'),y=el('bg')
  ;[x.value,y.value]=[y.value,x.value]
  render()
}
el('copy').oninput=()=>el('headline').textContent=el('copy').value
el('copy').oninput()
el('save').onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([report.join('\n')],{type:'text/plain'}))
  link.download='designlens-contrast.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
