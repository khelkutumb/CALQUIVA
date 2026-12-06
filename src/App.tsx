import { useEffect, useState } from 'react'
import type { ReactNode, FormEvent } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Receipt,
  Calculator, Check,
  Copy, Menu, RotateCcw, Search, ShieldCheck,
  SlidersHorizontal, X, Sun, Moon, HeartPulse, Percent, CalendarDays, Wallet, Ruler, BriefcaseBusiness, ArrowDownUp, Grid2X2, Sigma, Landmark, Activity, Zap, Shield, Star, Globe, Clock, PiggyBank, House, Calculator as CalcIcon, Layers, TrendingUp, Banknote
} from 'lucide-react'
import { calculators, calculate } from './lib/math'
import { FeaturedCarousel } from './Component'

function NativeAd() {
  useEffect(() => {
    const script = document.createElement('script')
    script.async = true
    script.setAttribute('fetchpriority', 'high')
    script.setAttribute('data-cfasync', 'false')
    script.src = 'https://bauval.org/21/2855f4e3b1f5e0520426ab8a8aa5e4e7'
    const host = document.getElementById('container-2855f4e3b1f5e0520426ab8a8aa5e4e7')
    if (host && !host.dataset.loaded) {
      host.dataset.loaded = 'true'
      host.parentElement?.insertBefore(script, host)
    }
  }, [])
  return <aside className="ad-slot ad-native" aria-label="Advertisement">
    <span className="ad-disclosure">Advertisement</span>
    <div id="container-2855f4e3b1f5e0520426ab8a8aa5e4e7" />
  </aside>
}

function IframeAd({ adKey, height, width, placement }: { adKey: string; height: number; width: number; placement: string }) {
  useEffect(() => {
    const w = window as typeof window & { atOptions?: Record<string, unknown> }
    w.atOptions = { key: adKey, format: 'iframe', height, width, params: {} }
    const host = document.getElementById('calcrekha-ad-' + placement)
    if (host && !host.dataset.loaded) {
      host.dataset.loaded = 'true'
      const script = document.createElement('script')
      script.setAttribute('data-cfasync', 'false')
      script.src = 'https://bauval.org/22/' + adKey
      host.parentElement?.insertBefore(script, host)
    }
  }, [adKey, height, width, placement])
  return <aside className={'ad-slot ad-iframe-ad ad-banner-' + placement} aria-label="Advertisement">
    <span className="ad-disclosure">Advertisement</span>
    <div id={'calcrekha-ad-' + placement} />
  </aside>
}

function LeaderboardAd() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const update = () => setMobile(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return mobile
    ? <IframeAd adKey="dd46e65cecb7465c186af350b58286bf" height={50} width={320} placement="leaderboard-mobile" />
    : <IframeAd adKey="f7eb31cab8b8104b07196ebfbef32e31" height={90} width={728} placement="leaderboard" />
}

function Seo({ title, description }: { title: string; description: string }) {
  const location = useLocation()
  useEffect(() => {
    document.title = title
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`)
      if (!el) { el = document.createElement('meta'); el.setAttribute('name', name); document.head.appendChild(el) }
      el.setAttribute('content', content)
    }
    setMeta('description', description)
    setMeta('robots', 'index,follow,max-image-preview:large')
    const baseUrl = 'https://calcrekha.pages.dev'
    const canonicalPath = location.pathname === '/' ? '/' : location.pathname.replace(/\\/+$/u, '') + '/'
    const canonicalUrl = baseUrl + canonicalPath
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel','canonical'); document.head.appendChild(canonical) }
    canonical.setAttribute('href', canonicalUrl)
    const setProperty = (property:string, content:string) => {
      let el = document.querySelector(`meta[property="${property}"]`)
      if (!el) { el=document.createElement('meta');el.setAttribute('property',property);document.head.appendChild(el) }
      el.setAttribute('content',content)
    }
    setProperty('og:type','website')
    setProperty('og:site_name','Calcrekha')
    setProperty('og:title',title)
    setProperty('og:description',description)
    setProperty('og:url',canonicalUrl)
    setProperty('og:image','https://calcrekha.pages.dev/favicon-96.png')
    setMeta('twitter:card','summary')
    setMeta('twitter:title',title)
    setMeta('twitter:description',description)
    const schemaId = 'calcrekha-page-schema'
    document.getElementById(schemaId)?.remove()
    const schema = document.createElement('script')
    schema.id = schemaId
    schema.type = 'application/ld+json'
    schema.textContent = JSON.stringify(location.pathname.startsWith('/calculator/')
      ? { '@context':'https://schema.org', '@type':'SoftwareApplication', name:title.split(' | ')[0], applicationCategory:'UtilitiesApplication', operatingSystem:'Any', description, offers:{ '@type':'Offer', price:'0', priceCurrency:'INR' }, url:canonicalUrl, publisher:{ '@type':'Organization', name:'Calcrekha', email:'khelkutumb@gmail.com' } }
      : { '@context':'https://schema.org', '@type':'WebPage', name:title, description, url:canonicalUrl, isPartOf:{ '@type':'WebSite', name:'Calcrekha', url:baseUrl } })
    document.head.appendChild(schema)
  }, [title, description, location.pathname])
  return null
}

function Header() {
  const [dark,setDark] = useState(() => (localStorage.getItem('calcrekha-theme')) !== 'light')
  const [open,setOpen] = useState(false)
  const [search,setSearch] = useState('')
  const location=useLocation()
  useEffect(() => { document.documentElement.dataset.theme=dark?'dark':'light'; localStorage.setItem('calcrekha-theme',dark?'dark':'light') },[dark])
  const updateSearch=(value:string)=>{setSearch(value);window.dispatchEvent(new CustomEvent('calcrekha-search',{detail:value}))}
  const navClass=(path:string)=>location.pathname===path?'active':''
  return <header className="site-header">
    <Link to="/" className="brand" aria-label="Calcrekha home"><span className="brand-symbol"><Calculator size={20} strokeWidth={2.4} aria-hidden="true" /></span><span>Calcrekha</span></Link>
    <nav className={open?'nav nav-open':'nav'} aria-label="Main navigation">
      <Link to="/calculators" className={navClass('/calculators')} onClick={()=>setOpen(false)}>Calculators</Link>
      <Link to="/about" className={navClass('/about')} onClick={()=>setOpen(false)}>About</Link>
      <Link to="/contact" className={navClass('/contact')} onClick={()=>setOpen(false)}>Contact</Link>
    </nav>
    <div className="header-actions">
      <label className="header-search"><Search size={17}/><input value={search} onChange={e=>updateSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')window.location.href='/calculators?q='+encodeURIComponent(search)}} placeholder="Search calculators..." aria-label="Search calculators"/>{search&&<button type="button" onClick={()=>updateSearch('')} aria-label="Clear search"><X size={14}/></button>}</label>
      <span className="header-separator"/>
      <button className="theme-toggle" type="button" onClick={()=>setDark(!dark)} aria-label={dark?'Switch to light mode':'Switch to dark mode'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
      <button className="icon-button mobile-menu" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    </div>
  </header>
}
function Footer(){return <footer className="site-footer">
  <div className="footer-main"><Link to="/" className="brand"><span className="brand-symbol">C</span><span>Calcrekha</span></Link></div>
  <div className="footer-links"><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/disclaimer">Disclaimer</Link><a href="mailto:khelkutumb@gmail.com?subject=Calcrekha%20support">Email support</a></div>
  <a className="footer-sponsored-link" href="https://araplhn.org/4/43a9aae40d7ab1e93abd87a2b0e1001c" target="_blank" rel="nofollow sponsored noopener noreferrer">Sponsored link</a>
  <span className="footer-copy">© {new Date().getFullYear()} Calcrekha</span>
</footer>}

const popularSlugs=['age','bmi','emi','percentage','gst','loan-eligibility','sip','discount']
const cardIcon=(slug:string)=>{
 const map:Record<string,any>={age:CalendarDays,bmi:HeartPulse,emi:House,percentage:Percent,gst:Receipt, 'loan-eligibility':Landmark,sip:TrendingUp,discount:Percent, 'simple-interest':Banknote,'compound-interest':PiggyBank,temperature:Activity,length:Ruler,weight:Layers, 'date-difference':Clock, 'profit-loss':TrendingUp, 'break-even':BriefcaseBusiness}
 return map[slug]??Calculator
}
function Home() {
 const popular=popularSlugs.map(slug=>calculators.find(c=>c.slug===slug)).filter(Boolean) as typeof calculators
 return <>
  <Seo title="Calcrekha | Free Online Calculators" description="Free online calculators for maths, finance, education, business and everyday life. Calculate percentages, loans, savings, conversions and more with Calcrekha."/>
  <main className="home-page">
   <section className="hero">
    <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
    <div className="hero-copy-block">
     <span className="hero-pill">✦ &nbsp; Fast · Accurate · Free</span>
     <h1>Calculate<br/>Smarter with<br/><em>Calcrekha</em></h1>
     <p>Premium calculators for everyday needs | students, professionals and everyone.</p>
     <div className="hero-actions"><Link to="/calculators" className="button-primary">Explore Calculators <ArrowRight size={17}/></Link><Link to="/about" className="button-outline">Learn More <ArrowUpRight size={16}/></Link></div>
    </div>
    <FeaturedCarousel/>
    <div className="hero-bottom-curve"/>
   </section>
   <LeaderboardAd/>
   <section className="popular-section">
    <div className="popular-heading"><div><span className="section-kicker">QUICK ACCESS</span><h2>Popular Calculators</h2><p>Quick access to our most used calculators</p></div><Link to="/calculators" className="button-outline">View All Calculators <ArrowRight size={15}/></Link></div>
    <div className="popular-grid">{popular.map(c=>{const Icon=cardIcon(c.slug);return <Link to={'/calculator/'+c.slug} className={'popular-card tone-'+(popular.indexOf(c)%6)} key={c.slug}><Icon size={32}/><span><strong>{c.title}</strong><small>{c.description}</small></span><i><ArrowRight size={17}/></i></Link>})}</div>
   </section>
   <section className="trust-strip"><div><Zap/><span><b>Instant Results</b><small>Get accurate answers instantly</small></span></div><div><Shield/><span><b>100% Free</b><small>No hidden charges</small></span></div><div><ShieldCheck/><span><b>Your Privacy Matters</b><small>Your data stays on your device</small></span></div><div><Star/><span><b>Easy to Use</b><small>Simple and intuitive</small></span></div></section>
  </main><Footer/>
 </>
}

const directoryGroups=[
 {name:'All Calculators',icon:Grid2X2,match:()=>true},
 {name:'Financial Calculators',icon:Wallet,match:(c:any)=>['Finance'].includes(c.category)},
 {name:'Math Calculators',icon:Sigma,match:(c:any)=>['Everyday maths','Scientific'].includes(c.category)},
 {name:'Business Calculators',icon:BriefcaseBusiness,match:(c:any)=>c.category==='Business'},
 {name:'Health Calculators',icon:HeartPulse,match:(c:any)=>c.category==='Health & Fitness'},
 {name:'Conversion Calculators',icon:ArrowDownUp,match:(c:any)=>c.category==='Unit converters'},
 {name:'Utility Calculators',icon:Zap,match:(c:any)=>['Household','Date & Time','Career & Salary'].includes(c.category)},
 {name:'Others',icon:Layers,match:(c:any)=>['Education'].includes(c.category)}
]
function DirectoryPage(){
 const location=useLocation()
 const params=new URLSearchParams(location.search)
 const [query,setQuery]=useState(params.get('q')??'')
 const [group,setGroup]=useState('All Calculators')
 const [page,setPage]=useState(1)
 const [sort,setSort]=useState('Popular')
 const pageSize=12
 const active=directoryGroups.find(g=>g.name===group)??directoryGroups[0]
 const filtered=calculators.filter(c=>active.match(c)&&(c.title+' '+c.description+' '+c.category).toLowerCase().includes(query.toLowerCase()))
 const sorted=[...filtered].sort((a,b)=>sort==='A–Z'?a.title.localeCompare(b.title):sort==='Z–A'?b.title.localeCompare(a.title):0)
 const pageCount=Math.max(1,Math.ceil(sorted.length/pageSize))
 const shown=sorted.slice((page-1)*pageSize,page*pageSize)
 useEffect(()=>setPage(1),[query,group,sort])
 return <main className="directory-page">
  <Seo title="All Calculators | Calcrekha" description="Browse and search all Calcrekha calculators by category."/>
  <section className="directory-hero"><div><span className="hero-pill">Explore our calculators</span><h1>All Calculators</h1><p>Find the right calculator for your needs | fast, free and easy to use.</p></div><div className="directory-hero-art"><CalcIcon size={100}/><span>0</span></div></section>
  <div className="directory-toolbar"><label className="directory-search"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search for calculators..." aria-label="Search all calculators"/>{query&&<button onClick={()=>setQuery('')}><X size={16}/></button>}</label><div className="directory-pills">{directoryGroups.map(g=>{const Icon=g.icon;return <button key={g.name} className={group===g.name?'active':''} onClick={()=>setGroup(g.name)}><Icon size={15}/>{g.name.replace(' Calculators','')}</button>})}</div></div>
  <NativeAd/>
  <div className="directory-layout"><aside className="category-sidebar"><h3><Layers size={18}/> Categories</h3>{directoryGroups.map(g=>{const Icon=g.icon;return <button key={g.name} className={group===g.name?'active':''} onClick={()=>setGroup(g.name)}><Icon size={17}/><span>{g.name}</span><small>{calculators.filter(g.match).length}</small></button>})}<div className="sidebar-help"><Zap/><b>Need something specific?</b><p>Use search or explore the categories above.</p></div><IframeAd adKey="8492bca11a2eb59126ccf85bbda99514" height={600} width={160} placement="banner-160x600"/></aside>
   <section className="directory-results"><div className="results-meta"><span>Showing {sorted.length?((page-1)*pageSize+1):0}–{Math.min(page*pageSize,sorted.length)} of {sorted.length} calculators</span><label>Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option>Popular</option><option>A–Z</option><option>Z–A</option></select></label></div>
    <div className="directory-cards">{shown.map((c,i)=>{const Icon=cardIcon(c.slug);return <Link to={'/calculator/'+c.slug} className={'directory-card tone-'+(i%6)} key={c.slug}><Icon size={34}/><span><strong>{c.title}</strong><small>{c.description}</small></span><i><ArrowRight size={18}/></i></Link>})}</div>
    {shown.length===0&&<div className="empty-state">No calculators found. Try a different search.</div>}
    {pageCount>1&&<div className="pagination"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}><ArrowLeft size={17}/></button>{Array.from({length:pageCount},(_,i)=>i+1).map(n=><button key={n} className={page===n?'active':''} onClick={()=>setPage(n)}>{n}</button>)}<button disabled={page===pageCount} onClick={()=>setPage(p=>p+1)}><ArrowRight size={17}/></button></div>}
   </section>
  </div><Footer/>
 </main>
}
const sliderProfiles:Record<string,Record<string,{min:number;max:number;step:number}>>={
  emi:{principal:{min:100000,max:10000000,step:50000},rate:{min:1,max:20,step:.25},months:{min:12,max:360,step:6}},
  sip:{monthly:{min:500,max:50000,step:500},rate:{min:1,max:20,step:.25},years:{min:1,max:40,step:1}},
  discount:{price:{min:100,max:100000,step:100},rate:{min:0,max:90,step:1}},
  gst:{price:{min:100,max:100000,step:100},rate:{min:0,max:28,step:1}},
  'electricity-bill':{units:{min:0,max:1000,step:10},rate:{min:1,max:20,step:.5},fixed:{min:0,max:1000,step:10}},
  'fuel-cost':{distance:{min:1,max:2000,step:10},efficiency:{min:5,max:40,step:.5},price:{min:70,max:150,step:1}},
  'bill-split':{total:{min:100,max:50000,step:100},people:{min:1,max:20,step:1},tip:{min:0,max:20,step:1}},
  'percentage':{part:{min:0,max:1000,step:10},whole:{min:1,max:1000,step:10}},
  fd:{principal:{min:10000,max:10000000,step:10000},rate:{min:1,max:12,step:.1},years:{min:1,max:10,step:1}},
  ppf:{annual:{min:500,max:150000,step:500},rate:{min:5,max:9,step:.1},years:{min:1,max:15,step:1}},
  bmi:{weight:{min:30,max:200,step:1},height:{min:120,max:220,step:1}},
  'salary-hike':{salary:{min:10000,max:300000,step:1000},rate:{min:0,max:50,step:1}},
  cagr:{start:{min:1000,max:10000000,step:1000},end:{min:1000,max:20000000,step:1000},years:{min:1,max:40,step:1}},
  'loan-eligibility':{income:{min:10000,max:500000,step:5000},existing:{min:0,max:200000,step:1000},foir:{min:20,max:75,step:1},rate:{min:5,max:20,step:.25},months:{min:12,max:360,step:6}}
}
const moneySlugs=new Set(['emi','discount','simple-interest','compound-interest','gst','sip','lump-sum','inflation','fuel-cost','bill-split','electricity-bill','daily-wage','commission','profit-loss','markup','fd','rd','ppf','swp','loan-eligibility','salary-hike','tip'])
function numericValues(definition:typeof calculators[number],values:Record<string,string>){
  return Object.fromEntries(definition.fields.map(f=>[f.key,values[f.key]?.trim()===''?NaN:f.type==='date'?Date.parse(values[f.key]+'T00:00:00Z'):Number(values[f.key])])) as Record<string,number>
}
function formatNumber(value:number){return new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(value)}
function displayResult(slug:string,result:{value:number;label?:string;details?:string[]}) {
  if(slug==='ratio'&&result.details?.[0])return result.details[0].replace(':',' : ')
  const suffix=['marks-percentage','attendance','profit-margin','percentage','percentage-change','cgpa','cagr'].includes(slug)?'%':slug==='work-hours'?' hours':slug==='bmr'?' kcal/day':''
  const prefix=moneySlugs.has(slug)?'₹':''
  return prefix+formatNumber(result.value)+suffix
}
function sliderText(key:string,value:string){if(key==='months')return value+' months';if(key==='years')return value+' years';if(key==='rate'||key==='tip'||key==='foir')return value+'%';if(key==='principal'||key==='monthly'||key==='price'||key==='total'||key==='fixed'||key==='wage'||key==='annual'||key==='salary'||key==='income'||key==='existing'||key==='start'||key==='end'||key==='bill'||key==='withdrawal')return '₹'+formatNumber(Number(value));if(key==='units')return value+' kWh';if(key==='distance')return value+' km';if(key==='efficiency')return value+' km/L';return value}

function CalculatorPage(){
  const {slug=''}=useParams()
  const definition=calculators.find(c=>c.slug===slug)
  const [values,setValues]=useState<Record<string,string>>({})
  const [result,setResult]=useState<{value:number;label?:string;details?:string[]}|null>(null)
  const [error,setError]=useState('')
  const [copied,setCopied]=useState(false)
  const [scenarioTouched,setScenarioTouched]=useState(false)
  useEffect(()=>{if(definition){const initial=Object.fromEntries(definition.fields.map(f=>[f.key,f.defaultValue]));setValues(initial);setResult(null);setError('');setCopied(false);setScenarioTouched(false)}},[slug])
  if(!definition)return <NotFound/>
  const profile=sliderProfiles[definition.slug]
  const CalculatorIcon=cardIcon(definition.slug)
  const runWith=(next:Record<string,string>)=>{try{setResult(calculate(definition,numericValues(definition,next)));setError('')}catch(e){setResult(null);setError(e instanceof Error?e.message:'Please check your inputs.')}}
  const update=(key:string,value:string,live=false)=>{const next={...values,[key]:value};setValues(next);if(live){setScenarioTouched(true);runWith(next)}}
  const run=()=>runWith(values)
  const reset=()=>{const initial=Object.fromEntries(definition.fields.map(f=>[f.key,f.defaultValue]));setValues(initial);setResult(null);setError('');setScenarioTouched(false)}
  const copyResult=async()=>{if(!result)return;try{await navigator.clipboard.writeText(definition.title+': '+displayResult(definition.slug,result));setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setError('Copy is unavailable in this browser. You can select the result text instead.')}}
  return <main className="calculator-page">
    <Seo title={definition.title+' | Free Online Calculator | Calcrekha'} description={definition.description+' See the formula, understand the assumptions and calculate instantly with Calcrekha.'}/>
    <div className="calculator-breadcrumb"><Link to="/#calculators"><ArrowLeft size={15}/> All calculators</Link><span>/</span><span>{definition.category}</span></div>
    <div className="calculator-intro"><div className="calculator-page-icon"><CalculatorIcon size={54}/></div><div className="calculator-intro-copy"><span className="tool-category-label">{definition.category}</span><h1>{definition.title}</h1><p>{definition.description}</p><div className="calculator-assurances"><span><Check size={14}/> Instant calculation</span><span><ShieldCheck size={14}/> Private by default</span></div></div></div>

    <div className="calculator-detail-layout">
    <div className="calculator-main-column">
    <div className="calculator-workspace">
      <section className="input-surface">
        <div className="surface-heading"><div><h2>Your numbers</h2></div><button className="reset-button" type="button" onClick={reset}><RotateCcw size={14}/> Reset</button></div>
        <form className="calculator-form" onSubmit={e=>{e.preventDefault();run()}}>
          {definition.fields.map(field=>{const range=profile?.[field.key];return <label className="field-control" key={field.key}><span className="field-label"><span>{field.label}</span></span><input className="value-input" type={field.type??'number'} inputMode={field.type==='date'?undefined:'decimal'} step={field.type==='date'?undefined:'any'} aria-invalid={Boolean(error)} aria-describedby={error?'calculator-error':undefined} value={values[field.key]??field.defaultValue} onChange={e=>update(field.key,e.target.value)}/>{range&&<span className="range-control"><input aria-label={'Adjust '+field.label} type="range" min={range.min} max={range.max} step={range.step} value={Math.min(range.max,Math.max(range.min,Number(values[field.key]??field.defaultValue)||range.min))} onChange={e=>update(field.key,e.target.value,true)}/><span className="range-limits"><span>{sliderText(field.key,String(range.min))}</span><span>{sliderText(field.key,String(range.max))}</span></span></span>}</label>})}
          <div className="form-actions"><button className="button-primary calculate-button" type="submit">Calculate result <ArrowRight size={17}/></button><span className="form-note">Press Enter to calculate</span></div>
        </form>
        {profile&&<div className="scenario-note"><SlidersHorizontal size={16}/><p><strong>Explore a what-if.</strong> Move any slider to see the result update as your assumptions change.</p></div>}
      </section>

      <section className="result-surface">
        <div className="result-top"><span className="surface-overline">{scenarioTouched?'LIVE RESULT':'RESULT'}</span><span className="result-status"><i/> {result?'Calculated':'Ready'}</span></div>
        {result?<><div className="result-name">{result.label??'Calculated result'}</div><strong className="result-figure" role="status" aria-live="polite">{displayResult(definition.slug,result)}</strong><div className="result-divider"/><div className="result-details">{result.details?.length?result.details.map(detail=><div key={detail}><Check size={15}/><span>{detail}</span></div>):<p>Calculated from the values you entered.</p>}</div><div className="result-inputs"><span>VALUES USED</span>{definition.fields.map(field=><div key={field.key}><small>{field.label}</small><strong>{field.label.includes('₹')?'₹':''}{values[field.key]??field.defaultValue}{field.label.includes('(%)')?'%':''}</strong></div>)}</div><button className="copy-button" type="button" onClick={copyResult}><Copy size={15}/>{copied?'Copied':'Copy result'}</button></>:<div className="result-empty"><div className="result-symbol"><Calculator size={25}/></div><h3>Your result</h3><p>Enter your values to calculate.</p></div>}
        {error&&<p className="error-message" id="calculator-error" role="alert">{error}</p>}
        <div className="result-footnote"><ShieldCheck size={14}/> Calculated on this device. Your inputs stay in this browser.</div>
      </section>
    </div>

    <NativeAd/>
    <section className="calculator-about"><h2>About {definition.title}</h2><p>{definition.description} Use the fields above to enter your values and calculate a result. The formula below shows the method used by this tool.</p><div className="calculator-about-points"><span><Check/> Quick and easy</span><span><Check/> Clear result</span><span><Check/> Private by default</span></div></section>
    </div>
    <aside className="calculator-reference-column">
      <section className="reference-card formula-reference"><h2><BookOpen/> Formula</h2><p>{definition.formula}</p></section>
      <section className="reference-card steps-reference"><h2><Layers/> How It Works</h2><ol><li><span>1</span> Enter the required values.</li><li><span>2</span> Select Calculate result.</li><li><span>3</span> Review the result and breakdown.</li></ol></section>
      <section className="reference-card privacy-reference"><h2><ShieldCheck/> Private by default</h2><p>Your calculation runs in this browser. Inputs are not saved to a personal history.</p></section>
      <IframeAd adKey="3311201c09b4a4885e9701336961f6b1" height={250} width={300} placement="banner-300x250"/>
    </aside>
    </div>

    <section className="related-section"><div><h2>Related calculators</h2></div><div className="related-list">{calculators.filter(c=>c.category===definition.category&&c.slug!==definition.slug).slice(0,4).map(c=><Link to={'/calculator/'+c.slug} key={c.slug}><span>{c.title}</span><ArrowUpRight size={17}/></Link>)}</div></section>
    <Footer/>
  </main>
}

function ContentPage({title,children}:{title:string;children:ReactNode}){
 return <main className="content-page"><Seo title={title+' | Calcrekha'} description={title+' information for Calcrekha users.'}/><Link to="/" className="back-link"><ArrowLeft size={15}/> Home</Link><div className="content-page-heading"><h1>{title}</h1></div><div className="content-copy">{children}</div>{title === 'Privacy policy' && <IframeAd adKey="dd46e65cecb7465c186af350b58286bf" height={50} width={320} placement="banner-320x50"/>}<Footer/></main>
}
function ContactPage(){
 const [name,setName]=useState('')
 const [email,setEmail]=useState('')
 const [message,setMessage]=useState('')
 const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const subject=encodeURIComponent('Calcrekha website enquiry');const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+message);window.location.href='mailto:khelkutumb@gmail.com?subject='+subject+'&body='+body}
 return <main className="contact-page"><Seo title="Contact Calcrekha" description="Contact Calcrekha with feedback, corrections or support requests."/><section className="contact-panel"><div><span className="hero-pill">We’re here to help</span><h1>Contact Us</h1><p>Have a question or spotted something that needs fixing? Send us a message.</p><div className="contact-direct"><span>EMAIL</span><a href="mailto:khelkutumb@gmail.com">khelkutumb@gmail.com</a></div></div><form onSubmit={submit}><label>Your Name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/></label><label>Your Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Your Message<textarea required rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="How can we help?"/></label><button className="button-primary" type="submit">Send Message <ArrowRight size={16}/></button><small>This opens your email app to send the message.</small></form></section><IframeAd adKey="1068756850ce7960dd5663f63481fd34" height={60} width={468} placement="banner-468x60"/><Footer/></main>
}
function AboutPage(){
 return <main className="about-page"><Seo title="About Calcrekha" description="Learn about Calcrekha's free, privacy-conscious calculator platform."/>
  <section className="about-hero"><div className="about-copy"><span className="hero-pill">About Calcrekha</span><h1>Numbers made<br/><em>understandable.</em></h1><p>Calcrekha is a modern calculator platform built to make everyday calculations simpler, clearer and more accessible.</p><Link to="/calculators" className="button-primary">Explore Calculators <ArrowRight size={16}/></Link></div><div className="about-art"><div className="about-art-orbit"/><CalcIcon size={150}/><span>0</span></div><div className="about-benefits">{[{icon:Zap,title:'Instant Results',body:'Get clear answers in seconds.'},{icon:ShieldCheck,title:'100% Free',body:'No hidden charges or paywalls.'},{icon:Shield,title:'Your Privacy',body:'Calculations run in your browser.'},{icon:Globe,title:'Worldwide Access',body:'Use Calcrekha wherever you are.'}].map((item,i)=>{const Icon=item.icon;return <div className={'about-benefit tone-'+i} key={item.title}><Icon/><b>{item.title}</b><p>{item.body}</p></div>})}</div></section>
  <section className="about-lower"><div className="about-faq"><h2><BookOpen/> Frequently Asked Questions</h2>{[['Is Calcrekha free to use?','Yes. The calculator tools are free to use.'],['Do I need an account?','No account is required to use the calculators.'],['Are calculations private?','Calculator inputs are processed in your browser and are not sent to a Calcrekha account database.'],['Can I use Calcrekha on mobile?','Yes. The site is designed to work across desktop, tablet and mobile screens.']].map(([q,a])=><details key={q}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div><div className="about-contact"><h2>Contact Us</h2><p>Have a question, correction or suggestion? We’d like to hear from you.</p><Link to="/contact" className="button-primary">Get in touch <ArrowRight size={16}/></Link></div><div className="about-quick"><h2>Quick Links</h2><Link to="/privacy">Privacy Policy <ArrowRight size={15}/></Link><Link to="/terms">Terms & Conditions <ArrowRight size={15}/></Link><Link to="/disclaimer">Disclaimer <ArrowRight size={15}/></Link><Link to="/contact">Report a Problem <ArrowRight size={15}/></Link></div></section><IframeAd adKey="0d884c1a1de435b473315f8336c48389" height={300} width={160} placement="banner-160x300"/><Footer/>
 </main>
}
function NotFound(){return <ContentPage title="Page not found"><p>That page isn’t here. Browse the calculator directory to find the tool you need.</p><Link to="/" className="button-primary">Browse calculators <ArrowRight size={16}/></Link></ContentPage>}
function Pages(){return <Routes><Route path="/" element={<Home/>}/><Route path="/calculators" element={<DirectoryPage/>}/><Route path="/calculator/:slug" element={<CalculatorPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/privacy" element={<ContentPage title="Privacy policy"><p>Calcrekha calculator inputs are processed locally in your browser. The calculator tools do not require an account and do not send calculation inputs to our database.</p><p>Calcrekha displays third-party advertising provided by Adsterra, including banner, native, social-bar and popunder formats, and may include clearly labelled sponsored links. Adsterra and its partners may process technical information such as IP address, browser and device details, page and referrer URLs, ad views and interactions, and identifiers stored through cookies or similar technologies to deliver, measure and protect advertising. Their processing is governed by their own privacy terms. Calcrekha does not intentionally include calculator inputs or calculation results in advertising requests or URLs.</p><p>Contact: <a href="mailto:khelkutumb@gmail.com">khelkutumb@gmail.com</a>.</p></ContentPage>}/><Route path="/terms" element={<ContentPage title="Terms of use"><p>You may use Calcrekha for lawful personal and business purposes. You are responsible for checking input values, units, assumptions and outputs before relying on a result.</p><p>Calcrekha may display third-party advertisements and clearly labelled sponsored links. Advertisers and linked services operate independently and are responsible for their own content, offers, privacy practices and terms. An advertisement is not an endorsement by Calcrekha.</p><p>We may update, improve or discontinue tools. The service is provided for general informational use and does not guarantee uninterrupted availability or suitability for a particular purpose.</p></ContentPage>}/><Route path="/disclaimer" element={<ContentPage title="Disclaimer"><p>Calcrekha provides general-purpose calculations and educational information. Outputs may depend on simplified assumptions and may not reflect every tax rule, lender method, institutional grading policy, fee or local regulation.</p><p>Financial outputs are estimates, not financial, tax, legal or investment advice. Confirm important decisions with the relevant institution or a qualified professional.</p></ContentPage>}/><Route path="*" element={<NotFound/>}/></Routes>}
export default function App(){return <><Header/><Pages/></>}
