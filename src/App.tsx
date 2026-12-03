import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Banknote, BookOpen,
  Calculator, CalendarDays, Check, ChevronLeft, ChevronRight,
  Copy, GraduationCap, Menu, Moon, Percent, RotateCcw, Search, ShieldCheck,
  SlidersHorizontal, Sun, TrendingUp, Wallet, X, HeartPulse, BriefcaseBusiness, Clock3
} from 'lucide-react'
import { calculators, categories, calculate } from './lib/math'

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
    setMeta('robots', 'index,follow')
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel','canonical'); document.head.appendChild(canonical) }
    canonical.setAttribute('href', window.location.origin + location.pathname)
    let og = document.querySelector('meta[property="og:title"]')
    if (!og) { og=document.createElement('meta');og.setAttribute('property','og:title');document.head.appendChild(og) }
    og.setAttribute('content',title)
    let ogd = document.querySelector('meta[property="og:description"]')
    if (!ogd) { ogd=document.createElement('meta');ogd.setAttribute('property','og:description');document.head.appendChild(ogd) }
    ogd.setAttribute('content',description)
  }, [title, description, location.pathname])
  return null
}

function Header() {
  const [dark,setDark] = useState(() => localStorage.getItem('calquiva-theme') === 'dark')
  const [open,setOpen] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme=dark?'dark':'light'; localStorage.setItem('calquiva-theme',dark?'dark':'light') },[dark])
  return <header className="site-header">
    <Link to="/" className="brand" aria-label="CALQUIVA home"><span className="brand-symbol"><Calculator size={19}/></span><span>calquiva<span className="brand-period">.</span></span></Link>
    <nav className={open?'nav nav-open':'nav'} aria-label="Main navigation">
      <Link to="/#calculators" onClick={()=>setOpen(false)}>Explore tools</Link>
      <Link to="/#why-calquiva" onClick={()=>setOpen(false)}>Why CALQUIVA</Link>
      <Link to="/about" onClick={()=>setOpen(false)}>About</Link>
    </nav>
    <div className="header-actions">
      <button className="icon-button" aria-label="Toggle colour theme" onClick={()=>setDark(!dark)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
      <button className="icon-button mobile-menu" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    </div>
  </header>
}

function Footer(){return <footer className="site-footer">
  <div className="footer-main"><Link to="/" className="brand"><span className="brand-symbol"><Calculator size={17}/></span><span>calquiva<span className="brand-period">.</span></span></Link><p>Numbers, with the working shown.</p></div>
  <div className="footer-links"><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/disclaimer">Disclaimer</Link></div>
  <span className="footer-copy">© {new Date().getFullYear()} CALQUIVA</span>
</footer>}

const popularSlugs = ['emi','bmi','sip','gst','fd','percentage','age','ppf','salary-hike','cagr']
const iconFor = (slug:string) => {
  if (['emi','sip','lump-sum','simple-interest','compound-interest','inflation','fd','rd','ppf','cagr','swp','loan-eligibility'].includes(slug)) return Banknote
  if (['gst','discount','percentage','percentage-change','profit-margin','commission'].includes(slug)) return Percent
  if (['marks-percentage','attendance','weighted-average','cgpa'].includes(slug)) return GraduationCap
  if (['bmi','bmr'].includes(slug)) return HeartPulse
  if (['salary-hike'].includes(slug)) return BriefcaseBusiness
  if (['work-hours','age','date-difference'].includes(slug)) return Clock3
  if (['profit-loss','break-even','markup'].includes(slug)) return TrendingUp
  if (['bill-split','electricity-bill','daily-wage','fuel-cost','tip'].includes(slug)) return Wallet
  return Calculator
}

function QuickPercent() {
  const [amount,setAmount]=useState('2500')
  const [rate,setRate]=useState('18')
  const value=(Number(amount)||0)*(Number(rate)||0)/100
  return <div className="quick-calc">
    <div className="quick-topline"><span>QUICK CALC</span><span className="live-dot">LIVE</span></div>
    <div className="quick-title">Find a percentage</div>
    <div className="quick-fields">
      <label><span>Amount</span><div className="quick-input"><span>₹</span><input aria-label="Amount" inputMode="decimal" value={amount} onChange={e=>setAmount(e.target.value)} /></div></label>
      <label><span>Rate</span><div className="quick-input"><input aria-label="Percentage rate" inputMode="decimal" value={rate} onChange={e=>setRate(e.target.value)}/><b>%</b></div></label>
    </div>
    <div className="quick-answer"><div><span>YOUR ANSWER</span><strong>₹{new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(value)}</strong></div><ArrowUpRight size={23}/></div>
    <Link to="/calculator/percentage" className="quick-link">Open full percentage calculator <ArrowRight size={15}/></Link>
  </div>
}

function ToolSlide({item,index}:{item:typeof calculators[number];index:number}) {
  const Icon=iconFor(item.slug)
  return <Link className={index===0?'tool-slide tool-slide-featured':'tool-slide'} to={'/calculator/'+item.slug}>
    <div className="slide-meta"><span>{item.category}</span><span>{String(index+1).padStart(2,'0')}</span></div>
    <div className="slide-icon"><Icon size={22}/></div>
    <div className="slide-content"><h3>{item.title}</h3><p>{item.description}</p></div>
    <span className="slide-action">Explore calculator <ArrowUpRight size={16}/></span>
    <span className="slide-corner-mark" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
  </Link>
}

function Home() {
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('All')
  const railRef=useRef<HTMLDivElement>(null)
  const popular=popularSlugs.map(slug=>calculators.find(c=>c.slug===slug)).filter((c):c is typeof calculators[number]=>Boolean(c))
  const visible=useMemo(()=>calculators.filter(c=>(category!=='All'||query.trim()!==''||!popularSlugs.includes(c.slug))&&(category==='All'||c.category===category)&&(c.title+' '+c.description+' '+c.category).toLowerCase().includes(query.toLowerCase())),[query,category])
  const grouped=categories.slice(1).map(name=>({name,items:visible.filter(c=>c.category===name)})).filter(g=>g.items.length)
  const showFeatured=category==='All'&&!query.trim()
  const slide=(direction:number)=>railRef.current?.scrollBy({left:direction*320,behavior:'smooth'})
  return <>
    <Seo title="CALQUIVA — Calculators that show the working" description="Free online calculators for finance, GST, education, everyday maths and more. Explore transparent formulas, adjustable scenarios and private browser-based calculations."/>
    <main>
      <section className="hero">
        <div className="hero-copy-block">
          <div className="hero-kicker"><span/> CALCULATE WITH CONTEXT</div>
          <h1>A number is easy.<br/><em>Understanding it</em><br/>is everything.</h1>
          <p>Calculators that do more than return an answer. See the formula, understand the result and explore what changes when your numbers do.</p>
          <div className="hero-actions"><a href="#calculators" className="button-primary">Explore calculators <ArrowRight size={17}/></a><span className="hero-assurance"><ShieldCheck size={15}/> Free · No sign-up · Private</span></div>
        </div>
        <div className="hero-demo"><QuickPercent/><div className="demo-caption"><span>01 / TRY IT NOW</span><span>Updates as you type</span></div></div>
        <div className="hero-index">CALQUIVA / 2026</div>
      </section>

      {showFeatured&&<section className="popular-section">
        <div className="section-topline"><div><span className="section-overline">START WITH THE ESSENTIALS</span><h2>Useful from the first tap.</h2></div><div className="rail-controls"><button onClick={()=>slide(-1)} aria-label="Previous calculators"><ChevronLeft size={19}/></button><button onClick={()=>slide(1)} aria-label="Next calculators"><ChevronRight size={19}/></button></div></div>
        <div className="tool-rail" ref={railRef} aria-label="Popular calculators">{popular.map((item,i)=><ToolSlide key={item.slug} item={item} index={i}/>)}</div>
        <div className="rail-hint"><span>SWIPE OR SCROLL TO EXPLORE</span><span className="rail-line"/></div>
      </section>}

      <section className="directory-section" id="calculators">
        <div className="directory-heading"><div><span className="section-overline">THE FULL TOOLKIT</span><h2>Find the right tool.</h2><p>Search by task, or browse a category. Every calculator has its own purpose and explanation.</p></div><div className="tool-count"><strong>{visible.length+(category==='All'&&!query.trim()?popular.length:0)}</strong><span>unique tools available</span></div></div>
        <div className="directory-controls"><label className="directory-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search calculators, topics or tasks…" aria-label="Search calculators"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}</label></div>
        <div className="category-strip" aria-label="Filter by category">{categories.map(c=><button key={c} className={category===c?'category-tab active':'category-tab'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        {grouped.length===0?<p className="empty-state">No tools found for “{query}”. Try another search.</p>:<div className="directory-groups">{grouped.map(group=><section className="directory-group" key={group.name}><div className="directory-group-head"><h3>{group.name}</h3><span>{group.items.length.toString().padStart(2,'0')} tools</span></div><div className="directory-list">{group.items.map(item=>{const Icon=iconFor(item.slug);return <Link className="directory-row" key={item.slug} to={'/calculator/'+item.slug}><span className="directory-row-icon"><Icon size={17}/></span><span className="directory-row-main"><strong>{item.title}</strong><small>{item.description}</small></span><ArrowUpRight size={17} className="directory-arrow"/></Link>})}</div></section>)}</div>}
      </section>

      <section className="difference-section" id="why-calquiva">
        <div className="difference-heading"><span className="section-overline">NOT JUST AN ANSWER</span><h2>Know the number.<br/><em>Know why it matters.</em></h2></div>
        <div className="difference-list">
          <article><span className="difference-number">01</span><div><h3>Show the working.</h3><p>Every tool puts its formula and key assumptions in reach. No mystery number you have to take on faith.</p></div><BookOpen size={22}/></article>
          <article><span className="difference-number">02</span><div><h3>Explore the what-ifs.</h3><p>For supported calculators, move the sliders and see how a different rate, term or amount changes the outcome.</p></div><SlidersHorizontal size={22}/></article>
          <article><span className="difference-number">03</span><div><h3>Your numbers stay yours.</h3><p>Calculations run in your browser. No account is needed to use the tools, and your entries aren't sent to a calculation server.</p></div><ShieldCheck size={22}/></article>
        </div>
      </section>
      <section className="closing-strip"><div><span>CALQUIVA</span><h2>Make better sense<br/>of your numbers.</h2></div><a href="#calculators" className="button-light">Find a calculator <ArrowUpRight size={17}/></a></section>
    </main>
    <Footer/>
  </>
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
  const suffix=['marks-percentage','attendance','profit-margin','percentage','percentage-change','cgpa'].includes(slug)?'%':''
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
  const runWith=(next:Record<string,string>)=>{try{setResult(calculate(definition,numericValues(definition,next)));setError('')}catch(e){setResult(null);setError(e instanceof Error?e.message:'Please check your inputs.')}}
  const update=(key:string,value:string,live=false)=>{const next={...values,[key]:value};setValues(next);if(live){setScenarioTouched(true);runWith(next)}}
  const run=()=>runWith(values)
  const reset=()=>{const initial=Object.fromEntries(definition.fields.map(f=>[f.key,f.defaultValue]));setValues(initial);setResult(null);setError('');setScenarioTouched(false)}
  const copyResult=async()=>{if(!result)return;try{await navigator.clipboard.writeText(definition.title+': '+displayResult(definition.slug,result));setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setError('Copy is unavailable in this browser. You can select the result text instead.')}}
  return <main className="calculator-page">
    <Seo title={definition.title+' — Free Online Calculator | CALQUIVA'} description={definition.description+' See the formula, understand the assumptions and calculate instantly with CALQUIVA.'}/>
    <div className="calculator-breadcrumb"><Link to="/#calculators"><ArrowLeft size={15}/> All calculators</Link><span>/</span><span>{definition.category}</span></div>
    <div className="calculator-intro"><div className="calculator-intro-copy"><span className="tool-category-label">{definition.category}</span><h1>{definition.title}</h1><p>{definition.description}</p><div className="calculator-assurances"><span><Check size={14}/> Instant calculation</span><span><ShieldCheck size={14}/> Private by default</span></div></div><div className="calculator-index">CALQUIVA<br/><strong>{String(calculators.findIndex(c=>c.slug===slug)+1).padStart(2,'0')}</strong><span>/ {String(calculators.length).padStart(2,'0')}</span></div></div>

    <div className="calculator-workspace">
      <section className="input-surface">
        <div className="surface-heading"><div><span className="surface-overline">YOUR INPUTS</span><h2>Set your numbers</h2></div><button className="reset-button" type="button" onClick={reset}><RotateCcw size={14}/> Reset</button></div>
        <form className="calculator-form" onSubmit={e=>{e.preventDefault();run()}}>
          {definition.fields.map((field,index)=>{const range=profile?.[field.key];return <label className="field-control" key={field.key}><span className="field-label"><span>{field.label}</span><span className="field-number">{String(index+1).padStart(2,'0')}</span></span><input className="value-input" type={field.type??'number'} inputMode={field.type==='date'?undefined:'decimal'} step={field.type==='date'?undefined:'any'} value={values[field.key]??field.defaultValue} onChange={e=>update(field.key,e.target.value)}/>{range&&<span className="range-control"><input aria-label={'Adjust '+field.label} type="range" min={range.min} max={range.max} step={range.step} value={Math.min(range.max,Math.max(range.min,Number(values[field.key]??field.defaultValue)||range.min))} onChange={e=>update(field.key,e.target.value,true)}/><span className="range-limits"><span>{sliderText(field.key,String(range.min))}</span><span>{sliderText(field.key,String(range.max))}</span></span></span>}</label>})}
          <div className="form-actions"><button className="button-primary calculate-button" type="submit">Calculate result <ArrowRight size={17}/></button><span className="form-note">Press Enter to calculate</span></div>
        </form>
        {profile&&<div className="scenario-note"><SlidersHorizontal size={16}/><p><strong>Explore a what-if.</strong> Move any slider to see the result update as your assumptions change.</p></div>}
      </section>

      <section className="result-surface" aria-live="polite">
        <div className="result-top"><span className="surface-overline">{scenarioTouched?'LIVE SCENARIO':'YOUR RESULT'}</span><span className="result-status"><i/> {result?'Calculated':'Ready'}</span></div>
        {result?<><div className="result-name">{result.label??'Calculated result'}</div><strong className="result-figure">{displayResult(definition.slug,result)}</strong><div className="result-divider"/><div className="result-details">{result.details?.length?result.details.map(detail=><div key={detail}><Check size={15}/><span>{detail}</span></div>):<p>Calculated from the values you entered.</p>}</div><div className="result-inputs"><span>VALUES USED</span>{definition.fields.map(field=><div key={field.key}><small>{field.label}</small><strong>{field.label.includes('₹')?'₹':''}{values[field.key]??field.defaultValue}{field.label.includes('(%)')?'%':''}</strong></div>)}</div><button className="copy-button" type="button" onClick={copyResult}><Copy size={15}/>{copied?'Copied':'Copy result'}</button></>:<div className="result-empty"><div className="result-symbol"><Calculator size={25}/></div><h3>Your answer<br/>starts here.</h3><p>Enter your values, then calculate. We’ll show the result and the details behind it.</p></div>}
        {error&&<p className="error-message" role="alert">{error}</p>}
        <div className="result-footnote"><ShieldCheck size={14}/> Calculated on this device. Your inputs stay in this browser.</div>
      </section>
    </div>

    <section className="explain-section">
      <div className="explain-heading"><span className="section-overline">UNDERSTAND THE RESULT</span><h2>The maths, made clear.</h2><p>See exactly which relationship the calculator uses. Check the formula and compare it with your inputs.</p></div>
      <div className="formula-card"><div className="formula-card-top"><span>FORMULA</span><span>01 / METHOD</span></div><p>{definition.formula}</p><div className="formula-divider"/><div className="formula-card-bottom"><span>Always check units and assumptions before relying on an estimate.</span><BookOpen size={18}/></div></div>
    </section>

    <section className="related-section"><div><span className="section-overline">NEXT STEP</span><h2>Keep the calculation going.</h2></div><div className="related-list">{calculators.filter(c=>c.category===definition.category&&c.slug!==definition.slug).slice(0,4).map(c=><Link to={'/calculator/'+c.slug} key={c.slug}><span>{c.title}</span><ArrowUpRight size={17}/></Link>)}</div></section>
    <Footer/>
  </main>
}

function ContentPage({title,children}:{title:string;children:ReactNode}){
 return <main className="content-page"><Seo title={title+' | CALQUIVA'} description={title+' information for CALQUIVA users.'}/><Link to="/" className="back-link"><ArrowLeft size={15}/> Home</Link><div className="content-page-heading"><span className="section-overline">CALQUIVA / INFORMATION</span><h1>{title}</h1></div><div className="content-copy">{children}</div><Footer/></main>
}
function NotFound(){return <ContentPage title="Page not found"><p>That page isn’t here. Browse the calculator directory to find the tool you need.</p><Link to="/" className="button-primary">Browse calculators <ArrowRight size={16}/></Link></ContentPage>}
function Pages(){return <Routes><Route path="/" element={<Home/>}/><Route path="/calculator/:slug" element={<CalculatorPage/>}/><Route path="/about" element={<ContentPage title="About CALQUIVA"><p>CALQUIVA is a practical collection of online calculators for everyday maths, education, finance, business and more. We believe a useful calculator should do more than return a number: it should make the method understandable.</p><p>Calculations run in your browser. You can use the tools without creating an account, and the formulas are available alongside the results.</p></ContentPage>}/><Route path="/contact" element={<ContentPage title="Contact"><p>For feedback, corrections or support, email <a href="mailto:hello@calquiva.com">hello@calquiva.com</a>. Include the calculator URL and the steps that produced an unexpected result. Do not email passwords or sensitive personal information.</p></ContentPage>}/><Route path="/privacy" element={<ContentPage title="Privacy policy"><p>CALQUIVA calculator inputs are processed locally in your browser. The calculator tools do not require an account and do not send calculation inputs to our database.</p><p>If account features, analytics or advertising are introduced, this policy will need to identify the data collected, purposes, providers, retention and available user choices before those features go live.</p><p>Contact: <a href="mailto:hello@calquiva.com">hello@calquiva.com</a>.</p></ContentPage>}/><Route path="/terms" element={<ContentPage title="Terms of use"><p>You may use CALQUIVA for lawful personal and business purposes. You are responsible for checking input values, units, assumptions and outputs before relying on a result.</p><p>We may update, improve or discontinue tools. The service is provided for general informational use and does not guarantee uninterrupted availability or suitability for a particular purpose.</p></ContentPage>}/><Route path="/disclaimer" element={<ContentPage title="Disclaimer"><p>CALQUIVA provides general-purpose calculations and educational information. Outputs may depend on simplified assumptions and may not reflect every tax rule, lender method, institutional grading policy, fee or local regulation.</p><p>Financial outputs are estimates, not financial, tax, legal or investment advice. Confirm important decisions with the relevant institution or a qualified professional.</p></ContentPage>}/><Route path="*" element={<NotFound/>}/></Routes>}
export default function App(){return <><Header/><Pages/></>}
