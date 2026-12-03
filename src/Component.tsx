import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl'
import { useEffect, useRef, useState } from 'react'

export type GalleryItem = { image: string; text: string; href: string }
type Props = {
  items: GalleryItem[]
  bend?: number
  textColor?: string
  borderRadius?: number
  font?: string
  scrollSpeed?: number
  scrollEase?: number
  className?: string
  onItemClick?: (index: number) => void
}

const vertex = `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uSpeed;
varying vec2 vUv;
void main(){
  vUv=uv;
  vec3 p=position;
  p.z=(sin(p.x*4.0+uTime)*1.2+cos(p.y*2.0+uTime)*1.2)*(0.08+uSpeed*0.4);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
}`
const fragment = `
precision highp float;
uniform sampler2D tMap;
uniform vec2 uImageSizes;
uniform vec2 uPlaneSizes;
uniform float uBorderRadius;
varying vec2 vUv;
float roundedBoxSDF(vec2 p,vec2 b,float r){
  vec2 d=abs(p)-b;
  return length(max(d,vec2(0.0)))+min(max(d.x,d.y),0.0)-r;
}
void main(){
  vec2 ratio=vec2(min((uPlaneSizes.x/uPlaneSizes.y)/(uImageSizes.x/uImageSizes.y),1.0),min((uPlaneSizes.y/uPlaneSizes.x)/(uImageSizes.y/uImageSizes.x),1.0));
  vec2 uv=vec2(vUv.x*ratio.x+(1.0-ratio.x)*0.5,vUv.y*ratio.y+(1.0-ratio.y)*0.5);
  vec4 color=texture2D(tMap,uv);
  float d=roundedBoxSDF(vUv-0.5,vec2(0.5-uBorderRadius),uBorderRadius);
  float alpha=1.0-smoothstep(-0.002,0.002,d);
  gl_FragColor=vec4(color.rgb,alpha);
}`

function makeCardTexture(gl:any,item:GalleryItem,index:number,font:string){
  const canvas=document.createElement('canvas')
  canvas.width=800;canvas.height=600
  const ctx=canvas.getContext('2d')!
  const tones=['#e8e8e8','#dcdcdc','#f0f0f0','#d2d2d2','#e3e3e3']
  ctx.fillStyle=tones[index%tones.length];ctx.fillRect(0,0,800,600)
  ctx.strokeStyle='#c4c4c4';ctx.lineWidth=2
  for(let n=-600;n<1200;n+=90){ctx.beginPath();ctx.moveTo(n,600);ctx.lineTo(n+520,0);ctx.stroke()}
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=3
  ctx.beginPath();ctx.arc(400,245,148,0,Math.PI*2);ctx.fill();ctx.stroke()
  const initials=item.text.split(/\\s+/).slice(0,2).map(part=>part[0]||'').join('').toUpperCase()
  ctx.fillStyle='#111';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='700 112px Inter,Arial,sans-serif';ctx.fillText(initials,400,250)
  ctx.font=font;ctx.fillText(item.text,400,505,730)
  ctx.strokeStyle='#777';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(70,70);ctx.lineTo(210,70);ctx.moveTo(70,95);ctx.lineTo(160,95);ctx.stroke()
  const texture=new Texture(gl,{generateMipmaps:false});texture.image=canvas
  return texture
}

export function CircularGallery({items,bend=2.2,textColor='#111111',borderRadius=.045,font='600 24px Inter, sans-serif',scrollSpeed=1.6,scrollEase=.055,className='',onItemClick}:Props){
  const host=useRef<HTMLDivElement>(null)
  const [fallback,setFallback]=useState(false)
  const [reduced,setReduced]=useState(false)
  const [compact,setCompact]=useState(false)
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const small=window.matchMedia('(max-width: 680px)')
    const update=()=>{setReduced(media.matches);setCompact(small.matches)}
    update(); media.addEventListener?.('change',update);small.addEventListener?.('change',update)
    return()=>{media.removeEventListener?.('change',update);small.removeEventListener?.('change',update)}
  },[])
  useEffect(()=>{
    if(!host.current||reduced||compact||items.length===0)return
    const el=host.current
    let renderer:any
    let raf=0
    let destroyed=false
    let down=false
    let startX=0
    let startScroll=0
    let scroll={current:0,target:0,last:0}
    let medias:any[]=[]
    let camera:any,scene:any,geometry:any,gl:any
    const cleanups:(()=>void)[]=[]
    try{
      renderer=new Renderer({alpha:true,antialias:true,dpr:Math.min(window.devicePixelRatio||1,1.6)})
      gl=renderer.gl as WebGLRenderingContext
      el.appendChild(gl.canvas as HTMLCanvasElement)
      camera=new Camera(gl); camera.fov=45; camera.position.z=20
      scene=new Transform()
      geometry=new Plane(gl,{widthSegments:40,heightSegments:24})
      const repeated=items
      const imagePromises=repeated.map((item,index)=>new Promise<void>(resolve=>{
        const texture=new Texture(gl,{generateMipmaps:true})
        const img=new Image(); img.decoding='async'; img.src=item.image
        img.onload=()=>{texture.image=img}
        img.onerror=()=>{texture.image=makeLabel(gl,item.text,'#777','600 20px sans-serif')}
        const labelTexture=makeLabel(gl,item.text,textColor,font)
        const labelProgram=new Program(gl,{vertex:`
          attribute vec3 position; attribute vec2 uv; uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; varying vec2 vUv;
          void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
        `,fragment:`
          precision highp float; uniform sampler2D tMap; varying vec2 vUv;
          void main(){vec4 c=texture2D(tMap,vUv);gl_FragColor=c;}
        `,uniforms:{tMap:{value:labelTexture}},transparent:true,depthTest:false})
        const mesh=new Mesh(gl,{geometry,program:new Program(gl,{vertex,fragment,uniforms:{tMap:{value:texture},uImageSizes:{value:[800,600]},uPlaneSizes:{value:[1,1]},uBorderRadius:{value:borderRadius},uTime:{value:index*.7},uSpeed:{value:0}},transparent:true,depthTest:false,depthWrite:false})})
        const label=new Mesh(gl,{geometry:new Plane(gl),program:labelProgram})
        label.scale.set(2.0,.27,1); label.position.y=-1.4; label.setParent(mesh)
        mesh.setParent(scene)
        medias.push({mesh,texture,imageSize:[800,600],x:0,width:0,extra:0,label})
        img.onload=()=>{texture.image=img;medias[index].imageSize=[img.naturalWidth,img.naturalHeight];resolve()}
        img.onerror=()=>resolve()
      }))
      const resize=()=>{
        const w=el.clientWidth,h=el.clientHeight
        renderer.setSize(w,h); camera.perspective({aspect:w/h})
        const fov=camera.fov*Math.PI/180
        const vh=2*Math.tan(fov/2)*camera.position.z
        const vw=vh*camera.aspect
        const cardH=vh*.72, cardW=cardH*.79, gap=vh*.12
        medias.forEach((m,i)=>{
          m.width=cardW+gap; m.x=m.width*i
          m.mesh.scale.set(cardW,cardH,1)
          m.mesh.program.uniforms.uPlaneSizes.value=[cardW,cardH]
        })
        ;(scene as any).__viewport={w,h,vw,vh,cardW,cardH}
      }
      const wheel=(e:WheelEvent)=>{scroll.target+=e.deltaY*scrollSpeed*.008; e.preventDefault()}
      const pointerDown=(e:PointerEvent)=>{down=true;startX=e.clientX;startScroll=scroll.target;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)}
      const pointerMove=(e:PointerEvent)=>{if(down)scroll.target=startScroll+(startX-e.clientX)*scrollSpeed*.012}
      const pointerUp=()=>{down=false}
      const click=(e:MouseEvent)=>{
        const rect=el.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
        const v=(scene as any).__viewport;if(!v)return
        let best=-1,bestDist=Infinity
        medias.forEach((m,i)=>{
          const px=rect.width/2+(m.mesh.position.x/v.vw)*rect.width
          const py=rect.height/2-(m.mesh.position.y/v.vh)*rect.height
          const pw=m.mesh.scale.x/v.vw*rect.width,ph=m.mesh.scale.y/v.vh*rect.height
          if(Math.abs(x-px)<=pw/2&&Math.abs(y-py)<=ph/2){const d=Math.abs(x-px);if(d<bestDist){best=i;bestDist=d}}
        })
        if(best>=0)onItemClick?.(best%items.length)
      }
      el.addEventListener('wheel',wheel,{passive:false});el.addEventListener('pointerdown',pointerDown);el.addEventListener('pointermove',pointerMove);el.addEventListener('pointerup',pointerUp);el.addEventListener('pointercancel',pointerUp);el.addEventListener('click',click)
      cleanups.push(()=>el.removeEventListener('wheel',wheel),()=>el.removeEventListener('pointerdown',pointerDown),()=>el.removeEventListener('pointermove',pointerMove),()=>el.removeEventListener('pointerup',pointerUp),()=>el.removeEventListener('pointercancel',pointerUp),()=>el.removeEventListener('click',click))
      const onResize=()=>resize();window.addEventListener('resize',onResize);cleanups.push(()=>window.removeEventListener('resize',onResize))
      resize()
      const animate=()=>{
        if(destroyed)return
        scroll.current+=(scroll.target-scroll.current)*scrollEase
        scroll.last=scroll.current
        const v=(scene as any).__viewport
        if(v)medias.forEach(m=>{
          let x=m.x-scroll.current
          const half=v.vw/2
          const period=m.width*medias.length
          while(x < -half-m.width) x+=period
          while(x > half+m.width) x-=period
          const bendAbs=Math.abs(bend),R=(half*half+bendAbs*bendAbs)/(2*bendAbs||1)
          const dx=Math.min(Math.abs(x),half)
          const arc=bend===0?0:R-Math.sqrt(Math.max(0,R*R-dx*dx))
          m.mesh.position.x=x
          m.mesh.position.y=bend===0?0:(bend>0?-arc:arc)
          m.mesh.rotation.z=bend===0?0:-Math.sign(x)*Math.asin(Math.min(.95,dx/R))*Math.sign(bend)
          m.mesh.program.uniforms.uTime.value+=.012
          m.mesh.program.uniforms.uSpeed.value=Math.min(2,Math.abs(scroll.target-scroll.current)*.2)
        })
        renderer.render({scene,camera});raf=requestAnimationFrame(animate)
      }
      Promise.all(imagePromises).then(()=>{if(!destroyed)animate()})
    }catch{setFallback(true)}
    return()=>{
      destroyed=true;cancelAnimationFrame(raf);cleanups.forEach(fn=>fn())
      medias.forEach(m=>{m.mesh.program.uniforms.tMap.value?.dispose?.()})
      if(renderer){renderer.gl.getExtension('WEBGL_lose_context')?.loseContext();(renderer.gl.canvas as HTMLCanvasElement).remove()}
    }
  },[items,bend,textColor,borderRadius,font,scrollSpeed,scrollEase,reduced,compact,onItemClick])
  if(reduced||compact||fallback)return <div className={'circular-gallery-fallback '+className}>{items.map((item,i)=><a href={item.href} key={item.href} className="gallery-fallback-card"><span>{String(i+1).padStart(2,'0')}</span><strong>{item.text}</strong><span aria-hidden="true">↗</span></a>)}</div>
  return <div className={'circular-gallery '+className} ref={host} role="group" aria-label="Interactive calculator gallery" tabIndex={0}><span className="gallery-hint" aria-hidden="true">DRAG OR SCROLL TO EXPLORE · SELECT A CARD</span></div>
}
