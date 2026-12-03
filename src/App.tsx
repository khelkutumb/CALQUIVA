import { useMemo, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import { ArrowRight, Calculator, ChevronDown, Command, Menu, Moon, Search, Sun } from 'lucide-react'
import { calculateEmi, discountPrice, percentage } from './lib/math'

const groups = [
  { name: 'Everyday maths', description: 'Quick answers for the numbers you use every day.', items: ['Basic calculator', 'Percentage calculator', 'Discount calculator', 'Average calculator', 'Ratio calculator'] },
  { name: 'Education', description: 'Understand marks, grades and study progress.', items: ['Percentage of marks', 'CGPA calculator', 'Attendance calculator', 'Required marks calculator'] },
  { name: 'Finance', description: 'Plan payments, interest and savings with clear breakdowns.', items: ['EMI calculator', 'Simple interest calculator', 'Compound interest calculator', 'GST calculator', 'SIP calculator'] },
  { name: 'Business', description: 'Make pricing, margin and business calculations easier.', items: ['Profit margin calculator', 'Markup calculator', 'Break-even calculator'] },
  { name: 'Date & time', description: 'Calculate ages, dates and durations.', items: ['Age calculator', 'Date difference calculator'] },
  { name: 'Unit converters', description: 'Convert common measurements accurately.', items: ['Length converter', 'Weight converter', 'Temperature converter'] },
]
const slug = (name: string) => name.toLowerCase().replace(/ calculator$/, '').replaceAll(' ', '-')

function Header() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  return <header className="site-header"><Link to="/" className="brand"><span className="brand-mark"><Calculator size={19}/></span>calquiva<span className="brand-dot">.</span></Link><nav className={open ? 'nav nav-open' : 'nav'}><a href="#calculators" onClick={() => setOpen(false)}>Calculators</a><a href="#about" onClick={() => setOpen(false)}>About</a><a href="#help" onClick={() => setOpen(false)}>Help</a></nav><div className="header-actions"><button className="icon-button" aria-label="Toggle colour theme" onClick={() => { setDark(!dark); document.documentElement.dataset.theme = dark ? 'light' : 'dark' }}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}><Menu size={19}/></button></div></header>
}

function Home() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => groups.map(group => ({ ...group, items: group.items.filter(item => item.toLowerCase().includes(query.toLowerCase())) })).filter(group => group.items.length), [query])
  return <><section className="hero"><div className="eyebrow"><span className="eyebrow-dot"/> CALCULATE WITH CLARITY</div><h1>Good answers<br/><em>start with</em> good math.</h1><p className="hero-copy">Useful calculators for everyday decisions, learning and work. Clear inputs, accurate results, no sign-up required.</p><div className="search-wrap"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="What do you want to calculate?" aria-label="Search calculators"/><kbd><Command size={12}/> K</kbd></div><div className="hero-note">Free to use <span>·</span> Results in your browser <span>·</span> Built for clarity</div></section><section className="section" id="calculators"><div className="section-heading"><div><div className="eyebrow">THE TOOLKIT</div><h2>Find your calculator</h2></div><span className="muted">{filtered.reduce((n,g)=>n+g.items.length,0)} tools</span></div><div className="category-grid">{filtered.map((group,i)=><article className="category-card" key={group.name}><div className="card-top"><span className="category-number">0{i+1}</span><ArrowRight size={17}/></div><h3>{group.name}</h3><p>{group.description}</p><div className="tool-links">{group.items.map(item=><Link key={item} to={'/calculator/'+slug(item)}>{item}<ArrowRight size={14}/></Link>)}</div></article>)}</div></section><section className="trust-section" id="about"><div><div className="eyebrow">MADE TO BE USEFUL</div><h2>Simple tools.<br/><em>Transparent math.</em></h2></div><p>Every calculator is designed to show its working, explain the formula and help you understand the result — not just give you a number.</p></section><footer id="help"><Link to="/" className="brand">calquiva<span className="brand-dot">.</span></Link><span>Useful math, made clear.</span><div><a href="mailto:hello@calquiva.com">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a></div></footer></>
}

function CalculatorPage() {
  const { name = '' } = useParams()
  const title = name.split('-').map(x => x.charAt(0).toUpperCase()+x.slice(1)).join(' ') + ' calculator'
  const [first,setFirst] = useState('250')
  const [second,setSecond] = useState('15')
  const [third,setThird] = useState('12')
  const [result,setResult] = useState<number | null>(null)
  const [error,setError] = useState('')
  const format = (n:number) => new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(n)
  function run() {
    try {
      const a=Number(first), b=Number(second), c=Number(third)
      let answer: number
      if (name.includes('emi')) answer=calculateEmi(a,b,c)
      else if (name.includes('discount')) answer=discountPrice(a,b)
      else if (name.includes('percentage') || name.includes('marks')) answer=percentage(a,b)
      else throw new Error('This calculator is being built. Please choose Percentage, Discount or EMI for now.')
      setResult(answer); setError('')
    } catch(e) { setResult(null); setError(e instanceof Error ? e.message : 'Please check your inputs.') }
  }
  return <main className="calculator-page"><Link to="/" className="back-link">← All calculators</Link><div className="eyebrow">CALCULATOR</div><h1>{title}</h1><p className="page-intro">Enter your values to calculate. Your numbers are processed locally in your browser.</p><div className="calculator-panel"><div className="fields"><label>{name.includes('emi')?'Loan amount (₹)':name.includes('discount')?'Original price (₹)':'Value'}<input type="number" value={first} onChange={e=>setFirst(e.target.value)} /></label><label>{name.includes('emi')?'Annual interest rate (%)':name.includes('discount')?'Discount (%)':'Total'}<input type="number" value={second} onChange={e=>setSecond(e.target.value)} /></label>{name.includes('emi')&&<label>Loan term (months)<input type="number" value={third} onChange={e=>setThird(e.target.value)} /></label>}<button className="primary-button" onClick={run}>Calculate <ArrowRight size={16}/></button></div><div className="result-panel"><span className="result-label">YOUR RESULT</span>{result===null?<><strong className="result-placeholder">—</strong><p>Your answer will appear here.</p></>:<><strong className="result-value">{format(result)}{(name.includes('percentage')||name.includes('marks'))?'%':name.includes('emi')?' / month':name.includes('discount')?'':' '}</strong><p>Calculated from the values you entered.</p></>}{error&&<p className="error-text">{error}</p>}</div></div><section className="formula-note"><h2>About this calculation</h2><p>Check that your inputs use the units shown. CALQUIVA keeps calculations in your browser and does not require an account.</p></section></main>
}

function NotFound(){return <main className="calculator-page"><h1>Page not found</h1><p>That page isn't available yet.</p><Link to="/" className="primary-button">Browse calculators</Link></main>}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/calculator/:name" element={<CalculatorPage/>}/><Route path="*" element={<NotFound/>}/></Routes></>}
