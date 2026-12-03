import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calculator, Check, Menu, Moon, Search, Sun } from 'lucide-react'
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
  return <header className="site-header"><Link to="/" className="brand"><span className="brand-mark"><Calculator size={19}/></span>calquiva<span className="brand-dot">.</span></Link><nav className={open?'nav nav-open':'nav'}><Link to="/#calculators" onClick={()=>setOpen(false)}>Calculators</Link><Link to="/about" onClick={()=>setOpen(false)}>About</Link><Link to="/contact" onClick={()=>setOpen(false)}>Contact</Link></nav><div className="header-actions"><button className="icon-button" aria-label="Toggle colour theme" onClick={()=>setDark(!dark)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={()=>setOpen(!open)}><Menu size={19}/></button></div></header>
}

function Footer(){return <footer><Link to="/" className="brand">calquiva<span className="brand-dot">.</span></Link><span>Less guesswork. More clarity.</span><div><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/disclaimer">Disclaimer</Link></div></footer>}

function Home() {
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('All')
  const visible=useMemo(()=>calculators.filter(c=>(category==='All'||c.category===category)&&(c.title+' '+c.description+' '+c.category).toLowerCase().includes(query.toLowerCase())),[query,category])
  const grouped=categories.slice(1).map(categoryName=>({category:categoryName,items:visible.filter(c=>c.category===categoryName)})).filter(g=>g.items.length)
  return <><Seo title="CALQUIVA — Free Online Calculators for Maths, Finance & More" description="Free, easy-to-use calculators for everyday maths, education, finance, business and unit conversions. Clear formulas, instant results and no sign-up."/><section className="hero"><div className="eyebrow"><span className="eyebrow-dot"/> A CLEARER WAY TO CALCULATE</div><h1>Make the numbers<br/><em>make sense.</em></h1><p className="hero-copy">From quick everyday maths to bigger money decisions, get clear answers with calculators that show their working—not just a number.</p><div className="search-wrap"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="What do you want to calculate?" aria-label="Search calculators"/></div><div className="hero-note">Free, always <span>·</span> Private by design <span>·</span> Clear formulas</div></section><section className="section" id="calculators"><div className="section-heading"><div><div className="eyebrow">THE CALQUIVA TOOLBOX</div><h2>What are we working out today?</h2></div><span className="muted">{visible.length} calculators</span></div><div className="category-filter">{categories.map(c=><button key={c} className={category===c?'filter-chip active':'filter-chip'} onClick={()=>setCategory(c)}>{c}</button>)}</div>{grouped.length===0?<p className="empty-state">No calculators match that search. Try another term.</p>:grouped.map(group=><section className="group-section" key={group.category}><h3 className="group-title">{group.category}</h3><div className="tool-grid">{group.items.map((item,i)=><Link className="tool-card" key={item.slug} to={'/calculator/'+item.slug}><span className="tool-index">{String(i+1).padStart(2,'0')}</span><strong>{item.title}</strong><span className="tool-description">{item.description}</span><ArrowRight size={16}/></Link>)}</div></section>)}</section><section className="trust-section"><div><div className="eyebrow">MATH YOU CAN TRUST</div><h2>Less guesswork.<br/><em>More clarity.</em></h2></div><p>Every calculator is designed to make the process understandable. Your inputs stay in your browser, formulas are visible, and results come with context you can actually use.</p></section><Footer/></>
}

function CalculatorPage(){
  const {slug=''}=useParams()
  const definition=calculators.find(c=>c.slug===slug)
  const [values,setValues]=useState<Record<string,string>>({})
  const [result,setResult]=useState<{value:number;label?:string;details?:string[]}|null>(null)
  const [error,setError]=useState('')
  useEffect(()=>{if(definition){setValues(Object.fromEntries(definition.fields.map(f=>[f.key,f.defaultValue])));setResult(null);setError('')}},[slug,definition])
  if(!definition)return <NotFound/>
  const update=(key:string,value:string)=>setValues(old=>({...old,[key]:value}))
  const run=()=>{try{const numbers=Object.fromEntries(definition.fields.map(f=>[f.key,values[f.key]?.trim()===''?NaN:f.type==='date'?Date.parse(values[f.key]+'T00:00:00Z'):Number(values[f.key])])) as Record<string,number>;setResult(calculate(definition,numbers));setError('')}catch(e){setResult(null);setError(e instanceof Error?e.message:'Please check your inputs.')}}
  const reset=()=>{setValues(Object.fromEntries(definition.fields.map(f=>[f.key,f.defaultValue])));setResult(null);setError('')}
  const formatted=(value:number)=>new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(value)
  return <main className="calculator-page"><Seo title={definition.title+' — Free Online Calculator | CALQUIVA'} description={definition.description+' Use CALQUIVA’s free '+definition.title.toLowerCase()+' with a clear formula and instant result.'}/><Link to="/" className="back-link"><ArrowLeft size={15}/> All calculators</Link><div className="eyebrow">{definition.category.toUpperCase()}</div><h1>{definition.title}</h1><p className="page-intro">{definition.description} Runs in your browser · No account required</p><div className="calculator-panel"><form className="fields" onSubmit={e=>{e.preventDefault();run()}}>{definition.fields.map(field=><label key={field.key}>{field.label}<input type={field.type??"number"} inputMode={field.type==="date"?undefined:"decimal"} step={field.type==="date"?undefined:"any"} value={values[field.key]??field.defaultValue} onChange={e=>update(field.key,e.target.value)} /></label>)}<div className="form-actions"><button className="primary-button" type="submit">Calculate <ArrowRight size={16}/></button><button className="secondary-button" type="button" onClick={reset}>Reset</button></div></form><div className="result-panel"><span className="result-label">YOUR RESULT</span>{result?<><strong className="result-value">{formatted(result.value)}</strong><p>{result.label??'Calculated result'}</p>{result.details?.map(detail=><p className="result-detail" key={detail}><Check size={14}/>{detail}</p>)}</>:<><strong className="result-placeholder">—</strong><p>Enter your values and calculate to see a clear breakdown.</p></>}{error&&<p className="error-text" role="alert">{error}</p>}</div></div><section className="formula-note"><h2>Formula</h2><p className="formula-text">{definition.formula}</p><h3>How it works</h3><p>Enter each value using the unit shown, then select Calculate. The result is computed on your device. Check your inputs and the assumptions before using the result for a decision.</p><h3>Frequently asked questions</h3><details><summary>Is this calculator free?</summary><p>Yes. It is free to use and does not require an account.</p></details><details><summary>Are my calculations uploaded?</summary><p>No. This calculator runs in your browser; the values you enter are not sent to CALQUIVA servers.</p></details><details><summary>Can I use the result for official or financial decisions?</summary><p>Use the formula and assumptions as a guide and verify important results against the applicable official rules or a qualified professional.</p></details></section><div className="related"><h2>Keep calculating</h2><div className="related-links">{calculators.filter(c=>c.category===definition.category&&c.slug!==definition.slug).slice(0,4).map(c=><Link to={'/calculator/'+c.slug} key={c.slug}>{c.title}<ArrowRight size={14}/></Link>)}</div></div><Footer/></main>
}

function ContentPage({title,children}:{title:string;children:ReactNode}){
 return <main className="content-page"><Seo title={title+' | CALQUIVA'} description={title+' information for CALQUIVA users.'}/><Link to="/" className="back-link"><ArrowLeft size={15}/> Home</Link><div className="eyebrow">CALQUIVA</div><h1>{title}</h1><div className="content-copy">{children}</div><Footer/></main>
}
function NotFound(){return <ContentPage title="Page not found"><p>We couldn't find that page. Browse the calculator directory to find the tool you need.</p><Link to="/" className="primary-button">Browse calculators</Link></ContentPage>}
function Pages(){return <Routes><Route path="/" element={<Home/>}/><Route path="/calculator/:slug" element={<CalculatorPage/>}/><Route path="/about" element={<ContentPage title="About CALQUIVA"><p>CALQUIVA is a practical collection of online calculators for everyday maths, education, finance, business and unit conversions. Our goal is to make calculations understandable through clear inputs, transparent formulas and useful explanations.</p><p>Calculations are performed in your browser. You can use the tools without creating an account.</p></ContentPage>}/><Route path="/contact" element={<ContentPage title="Contact"><p>For feedback, corrections or support, email <a href="mailto:hello@calquiva.com">hello@calquiva.com</a>. Please include the calculator URL and the values or steps that produced an unexpected result. Do not email passwords or sensitive personal information.</p></ContentPage>}/><Route path="/privacy" element={<ContentPage title="Privacy policy"><p>CALQUIVA calculators process entered values locally in your browser. The calculator tools do not require an account and do not send calculation inputs to our database.</p><p>If account features, analytics or advertising are introduced, this policy must be updated to identify the data collected, purposes, providers, retention and available user choices before those features go live.</p><p>Contact: <a href="mailto:hello@calquiva.com">hello@calquiva.com</a>.</p></ContentPage>}/><Route path="/terms" element={<ContentPage title="Terms of use"><p>You may use CALQUIVA for lawful personal and business purposes. You are responsible for checking input values, units, assumptions and outputs before relying on a result.</p><p>We may update, improve or discontinue tools. The service is provided for general informational use and does not guarantee uninterrupted availability or suitability for a particular purpose.</p></ContentPage>}/><Route path="/disclaimer" element={<ContentPage title="Disclaimer"><p>CALQUIVA provides general-purpose calculations and educational information. Outputs may depend on simplified assumptions and may not reflect every tax rule, lender method, institutional grading policy, fee, or local regulation.</p><p>Financial outputs are estimates, not financial, tax, legal or investment advice. Confirm important decisions with the relevant institution or a qualified professional.</p></ContentPage>}/><Route path="*" element={<NotFound/>}/></Routes>}
export default function App(){return <><Header/><Pages/></>}
