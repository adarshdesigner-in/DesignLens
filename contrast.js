(function(root){
  function rgb(hex){
    if(!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error('Use #RRGGBB')
    return hex.slice(1).match(/../g).map(v=>parseInt(v,16))
  }
  function luminance(hex){
    const [r,g,b]=rgb(hex).map(n=>{
      const c=n/255
      return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4
    })
    return .2126*r+.7152*g+.0722*b
  }
  function ratio(a,b){
    const x=luminance(a),y=luminance(b)
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
  }
  function suggest(a,b,target=4.5){
    if(ratio(a,b)>=target) return a
    const base=rgb(a)
    for(let i=1;i<=255;i++){
      for(const end of [0,255]){
        const hex='#'+base.map(x=>Math.round(x+(end-x)*i/255).toString(16).padStart(2,'0')).join('')
        if(ratio(hex,b)>=target) return hex
      }
    }
    return null
  }
  root.DesignLens={ratio,suggest}
})(globalThis)
