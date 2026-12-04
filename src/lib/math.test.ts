import { describe, expect, it, vi } from 'vitest'
import { calculators, calculate } from './math'

const run = (slug:string, values:Record<string,number>) => {
  const definition=calculators.find(c=>c.slug===slug)
  if(!definition) throw new Error('Missing calculator '+slug)
  return calculate(definition,values)
}

describe('CALQUIVA calculator catalogue',()=>{
  it('has unique slugs',()=>{
    const slugs=calculators.map(c=>c.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs.length).toBeGreaterThanOrEqual(20)
  })
})
describe('everyday maths',()=>{
  it('calculates percentage',()=>expect(run('percentage',{part:45,whole:60}).value).toBe(75))
  it('rejects a zero percentage denominator',()=>expect(()=>run('percentage',{part:1,whole:0})).toThrow())
  it('calculates discount final price',()=>expect(run('discount',{price:1000,rate:15}).value).toBe(850))
  it('rejects discount above 100%',()=>expect(()=>run('discount',{price:100,rate:120})).toThrow())
  it('calculates average',()=>expect(run('average',{sum:250,count:5}).value).toBe(50))
  it('simplifies ratio',()=>expect(run('ratio',{a:24,b:36}).details?.[0]).toBe('2:3'))
  it('calculates percentage change',()=>expect(run('percentage-change',{old:80,new:100}).value).toBe(25))
})
describe('finance and business',()=>{
  it('calculates zero-rate EMI',()=>expect(run('emi',{principal:12000,rate:0,months:12}).value).toBe(1000))
  it('calculates standard EMI',()=>expect(run('emi',{principal:100000,rate:12,months:12}).value).toBeCloseTo(8884.8789,3))
  it('calculates simple interest',()=>expect(run('simple-interest',{principal:50000,rate:7,years:3}).value).toBe(10500))
  it('calculates GST inclusive amount',()=>expect(run('gst',{price:1000,rate:18}).value).toBe(1180))
  it('calculates profit margin',()=>expect(run('profit-margin',{revenue:150000,cost:90000}).value).toBe(40))
  it('calculates break-even units rounded up',()=>expect(run('break-even',{fixed:100000,price:500,variable:300}).value).toBe(500))
})
describe('education and conversions',()=>{
  it('calculates attendance',()=>expect(run('attendance',{attended:42,total:50}).value).toBe(84))
  it('calculates marks percentage',()=>expect(run('marks-percentage',{marks:420,total:500}).value).toBe(84))
  it('converts Celsius to Fahrenheit',()=>expect(run('temperature',{celsius:25}).value).toBe(77))
  it('converts kilometres to miles',()=>expect(run('length',{km:10}).value).toBeCloseTo(6.213711922,6))
  it('converts kilograms to pounds',()=>expect(run('weight',{kg:70}).value).toBeCloseTo(154.3235835,5))
  it('uses the user-supplied CGPA multiplier',()=>expect(run('cgpa',{cgpa:8,multiplier:9.5}).value).toBe(76))
  it('calculates fuel cost',()=>expect(run('fuel-cost',{distance:180,efficiency:18,price:100}).value).toBe(1000))
  it('splits a bill evenly',()=>expect(run('bill-split',{total:2400,people:4,tip:0}).value).toBe(600))
  it('calculates factorial',()=>expect(run('factorial',{value:5}).value).toBe(120))
  it('rejects invalid logarithm base',()=>expect(()=>run('logarithm',{value:10,base:1})).toThrow())
  it('calculates date difference in days',()=>expect(run('date-difference',{startDate:Date.parse('2026-01-01T00:00:00Z'),endDate:Date.parse('2026-01-11T00:00:00Z')}).value).toBe(10))
  it('estimates electricity charges from entered tariff',()=>expect(run('electricity-bill',{units:100,rate:7,fixed:50}).value).toBe(750))
})

describe('new high-demand calculators',()=>{
  it('calculates BMI with the metric formula',()=>expect(run('bmi',{weight:70,height:170}).value).toBeCloseTo(24.2215,3))
  it('calculates fixed deposit maturity',()=>expect(run('fd',{principal:100000,rate:7,years:1,frequency:4}).value).toBeCloseTo(107185.9,0))
  it('calculates recurring deposit estimate',()=>expect(run('rd',{monthly:1000,rate:0,months:12}).value).toBe(12000))
  it('projects PPF balance for a zero-rate assumption',()=>expect(run('ppf',{annual:1000,rate:0,years:15}).value).toBe(15000))
  it('calculates CAGR',()=>expect(run('cagr',{start:100,end:121,years:2}).value).toBeCloseTo(10,6))
  it('calculates revised salary after a hike',()=>expect(run('salary-hike',{salary:50000,rate:10}).value).toBe(55000))
  it('calculates work hours across midnight',()=>expect(run('work-hours',{start:22,end:6,break:1}).value).toBe(7))
  it('calculates tip and per-person share',()=>expect(run('tip',{bill:1800,rate:10,people:3}).value).toBe(660))
  it('estimates loan eligibility with zero interest',()=>expect(run('loan-eligibility',{income:50000,existing:5000,foir:50,rate:0,months:120}).value).toBe(2400000))
  it('calculates remaining SWP balance with zero return',()=>expect(run('swp',{principal:100000,withdrawal:1000,rate:0,months:12}).value).toBe(88000))
  it('calculates Mifflin St Jeor BMR',()=>expect(run('bmr',{weight:70,height:170,age:30,constant:5}).value).toBe(1617.5))
})


describe('all 47 calculators: default inputs and boundary conditions',()=>{
  it('defines exactly 47 calculators with unique slugs',()=>{
    expect(calculators).toHaveLength(47)
    expect(new Set(calculators.map(c=>c.slug)).size).toBe(47)
  })

  it.each(calculators.map(c=>[c.slug,c] as const))('%s returns a finite result for its published defaults',(_slug,definition)=>{
    const values=Object.fromEntries(definition.fields.map(field=>[
      field.key,
      field.type==='date'?Date.parse(field.defaultValue+'T00:00:00Z'):Number(field.defaultValue),
    ]))
    const result=calculate(definition,values)
    expect(Number.isFinite(result.value)).toBe(true)
    expect(result.label).toBeTruthy()
  })

  it('handles percentage zero and negative values without hiding the sign',()=>{
    expect(run('percentage',{part:0,whole:10}).value).toBe(0)
    expect(run('percentage',{part:-5,whole:10}).value).toBe(-50)
    expect(run('percentage-change',{old:-100,new:-80}).value).toBe(20)
  })

  it('handles 0% and 100% discount boundaries',()=>{
    expect(run('discount',{price:100,rate:0}).value).toBe(100)
    expect(run('discount',{price:100,rate:100}).value).toBe(0)
  })

  it('handles zero-return investment cases',()=>{
    expect(run('sip',{monthly:5000,rate:0,years:10}).value).toBe(600000)
    expect(run('lump-sum',{principal:10000,rate:0,years:5}).value).toBe(10000)
    expect(run('swp',{principal:1000,withdrawal:1000,rate:0,months:12}).value).toBe(0)
  })

  it('handles scientific identities and domain boundaries',()=>{
    expect(run('square-root',{value:0}).value).toBe(0)
    expect(run('factorial',{value:0}).value).toBe(1)
    expect(run('logarithm',{value:1,base:10}).value).toBe(0)
    expect(run('trigonometry',{angle:90}).value).toBeCloseTo(1,12)
    expect(()=>run('factorial',{value:171})).toThrow()
    expect(()=>run('power',{base:10,exponent:1000})).toThrow()
  })

  it('handles date-only calendar days independently of local daylight-saving offsets',()=>{
    const jan1=Date.parse('2026-01-01T00:00:00Z')
    const jan2=Date.parse('2026-01-02T00:00:00Z')
    expect(run('date-difference',{startDate:jan1,endDate:jan2}).value).toBe(1)
    expect(run('date-difference',{startDate:jan2,endDate:jan1}).value).toBe(1)
  })

  it('handles unit-conversion reference points',()=>{
    expect(run('temperature',{celsius:0}).value).toBe(32)
    expect(run('length',{km:1}).value).toBe(0.62137119)
    expect(run('weight',{kg:1}).value).toBe(2.20462262)
  })

  it('handles a zero-interest loan eligibility estimate',()=>{
    expect(run('loan-eligibility',{income:50000,existing:5000,foir:50,rate:0,months:120}).value).toBe(2400000)
  })

  it('rejects invalid non-finite values and invalid shift breaks',()=>{
    expect(()=>run('percentage',{part:Number.NaN,whole:10})).toThrow()
    expect(()=>run('work-hours',{start:9,end:10,break:2})).toThrow()
  })
})


describe('input validation fixes',()=>{
  it('requires the average count to be a positive whole number',()=>{
    expect(()=>run('average',{sum:10,count:2.5})).toThrow(/whole number/i)
    expect(run('average',{sum:10,count:2}).value).toBe(5)
  })

  it('rejects negative weighted-average weights',()=>{
    expect(()=>run('weighted-average',{score1:80,weight1:-1,score2:90,weight2:2})).toThrow(/non-negative/i)
    expect(run('weighted-average',{score1:80,weight1:1,score2:90,weight2:1}).value).toBe(85)
  })
})


describe('age calculator local calendar handling',()=>{
  it('does not treat a same-day birthday as future in India before 05:30 IST',()=>{
    const previousTimezone=process.env.TZ
    vi.useFakeTimers()
    process.env.TZ='Asia/Kolkata'
    vi.setSystemTime(new Date('2026-12-04T22:30:00.000Z'))
    try {
      const birthdayToday=Date.parse('2000-12-05T00:00:00Z')
      expect(run('age',{birthDate:birthdayToday}).value).toBe(26)
      const birthdayTomorrow=Date.parse('2000-12-06T00:00:00Z')
      expect(()=>run('age',{birthDate:birthdayTomorrow})).toThrow(/future/i)
    } finally {
      vi.useRealTimers()
      if(previousTimezone===undefined) delete process.env.TZ
      else process.env.TZ=previousTimezone
    }
  })
})
