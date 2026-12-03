import { describe, expect, it } from 'vitest'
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
