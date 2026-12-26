require('./contrast.js')
const {ratio,suggest}=globalThis.DesignLens
const assert=require('node:assert/strict')
const w='#ffffff',k='#000000'
assert.equal(ratio(w,k),21)
assert.equal(ratio(k,k),1)
assert.equal(ratio('#ff0000',w),ratio(w,'#ff0000'))
assert.ok(ratio('#777777',w)<4.5)
assert.ok(ratio('#767676',w)>4.5)
assert.equal(suggest('#777777','#777777',7),null)
assert.throws(()=>ratio('invalid',w))
for(let n=0;n<256;n++){
  const bg='#'+n.toString(16).padStart(2,'0').repeat(3)
  assert.ok(ratio(suggest(bg,bg),bg)>=4.5)
}
console.log('Contrast checks passed, including 256 gray backgrounds')
