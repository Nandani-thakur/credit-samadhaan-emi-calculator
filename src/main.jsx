import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, ShieldCheck, TrendingUp } from 'lucide-react';
import './styles.css';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, tenureMonths) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) {
    const emi = principal / tenureMonths;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const emi = principal * monthlyRate * factor / (factor - 1);
  const totalPayment = emi * tenureMonths;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10.5');
  const [years, setYears] = useState('5');
  const [touched, setTouched] = useState(false);

  const principal = Number(amount);
  const annualRate = Number(rate);
  const tenureYears = Number(years);
  

const rawTenureMonths = tenureYears * 12;
const tenureMonths = Math.round(rawTenureMonths);

const validTenureMonths =
  Math.abs(rawTenureMonths - tenureMonths) < 1e-8;

const errors = {
  amount:
    amount.trim() === '' ||
    !Number.isFinite(principal) ||
    principal <= 0 ||
    principal > 100000000,

  rate:
    rate.trim() === '' ||
    !Number.isFinite(annualRate) ||
    annualRate < 0 ||
    annualRate > 100,

  years:
    years.trim() === '' ||
    !Number.isFinite(tenureYears) ||
    tenureYears <= 0 ||
    tenureYears > 30 ||
    !validTenureMonths,
};

  const isValid = !Object.values(errors).some(Boolean);
  const result = useMemo(() => isValid ? calculateEmi(principal, annualRate, tenureMonths) : null,
    [isValid, principal, annualRate, tenureMonths]);

  const update = (setter) => (event) => {
    setter(event.target.value);
    setTouched(true);
  };
  const reset = () => {
    setAmount('500000'); setRate('10.5'); setYears('5'); setTouched(false);
  };

  const showError = (key) => touched && errors[key];

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Credit Samadhaan home">
          <span className="brand-mark"><TrendingUp size={21} strokeWidth={2.5} /></span>
          <span>credit <strong>samadhaan</strong><small>WE FIX CREDIT SCORE</small></span>
        </a>
        <span className="secure-note"><ShieldCheck size={16} /> Simple. Transparent. Secure.</span>
      </header>

      <section className="intro" id="home">
        <div className="eyebrow"><span /> SMART FINANCIAL PLANNING</div>
        <h1>Loan EMI <span>Calculator</span></h1>
        <p>Plan your repayments with clarity. Adjust the loan details to see your monthly EMI and total borrowing cost.</p>
      </section>

      <section className="calculator-card" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="section-heading">
            <div className="heading-icon"><Calculator size={20} /></div>
            <div><h2>Calculate your EMI</h2><p>Enter your loan details below</p></div>
          </div>

         

<div className="field-group">
  <label htmlFor="amount">Loan amount</label>

  <div className={`input-wrap ${showError('amount') ? 'invalid' : ''}`}>
    <IndianRupee size={18} className="field-icon" />

    <input
      id="amount"
      type="number"
      min="1"
      max="100000000"
      step="1000"
      value={amount}
      onChange={update(setAmount)}
      onBlur={() => setTouched(true)}
      placeholder="e.g. 500000"
      aria-invalid={showError('amount')}
      aria-describedby={showError('amount') ? 'amount-error' : undefined}
    />

    <span className="input-suffix">INR</span>
  </div>

  <div className="field-foot">
    <span>Minimum ₹1 · Maximum ₹10 crore</span>

    {showError('amount') && (
      <span id="amount-error" className="error" role="alert">
        Enter a valid loan amount.
      </span>
    )}
  </div>
</div>


         

<div className="field-group">
  <label htmlFor="rate">Annual interest rate</label>

  <div className={`input-wrap ${showError('rate') ? 'invalid' : ''}`}>
    <Percent size={18} className="field-icon" />

    <input
      id="rate"
      type="number"
      min="0"
      max="100"
      step="0.1"
      value={rate}
      onChange={update(setRate)}
      onBlur={() => setTouched(true)}
      placeholder="e.g. 10.5"
      aria-invalid={showError('rate')}
      aria-describedby={showError('rate') ? 'rate-error' : undefined}
    />

    <span className="input-suffix">% p.a.</span>
  </div>

  <div className="field-foot">
    <span>Enter 0 to calculate an interest-free loan</span>

    {showError('rate') && (
      <span id="rate-error" className="error" role="alert">
        Rate must be between 0 and 100%.
      </span>
    )}
  </div>
</div>

         

<div className="field-group">
  <label htmlFor="years">Loan tenure</label>

  <div className={`input-wrap ${showError('years') ? 'invalid' : ''}`}>
    <CalendarDays size={18} className="field-icon" />

    <input
      id="years"
      type="number"
      min="0.0833333333"
      max="30"
      step="0.5"
      value={years}
      onChange={update(setYears)}
      onBlur={() => setTouched(true)}
      placeholder="e.g. 5"
      aria-invalid={showError('years')}
      aria-describedby={showError('years') ? 'years-error' : undefined}
    />

    <span className="input-suffix">Years</span>
  </div>

  <div className="field-foot">
    <span>Maximum tenure: 30 years</span>

    {showError('years') && (
      <span id="years-error" className="error" role="alert">
        Enter a valid tenure up to 30 years in whole months.
      </span>
    )}
  </div>
</div>

          <button className="reset-button" type="button" onClick={reset}><RotateCcw size={15} /> Reset values</button>
        </div>

        <aside className="result-panel" aria-live="polite">
          <div className="result-kicker">YOUR ESTIMATED MONTHLY EMI</div>
          {result ? <>
            <div className="emi-value">{currency.format(result.emi)}</div>
            <div className="per-month">per month for {tenureMonths.toLocaleString('en-IN')} months</div>
            <div className="result-divider" />
            <div className="summary-row"><span>Loan amount</span><strong>{currency.format(principal)}</strong></div>
            <div className="summary-row"><span>Total interest</span><strong>{currency.format(result.totalInterest)}</strong></div>
            <div className="summary-row total-row"><span>Total repayment</span><strong>{currency.format(result.totalPayment)}</strong></div>
            <div className="distribution" aria-label="Principal and interest breakdown">
              <div className="distribution-bar"><span style={{ width: `${principal / result.totalPayment * 100}%` }} /></div>
              <div className="legend"><span><i className="principal-dot" /> Principal</span><span><i className="interest-dot" /> Interest</span></div>
            </div>
          </> : <div className="empty-result"><Calculator size={30} /><strong>Enter valid loan details</strong><span>Your EMI and repayment summary will appear here.</span></div>}
          <p className="disclaimer">This is an estimate based on a fixed annual interest rate and monthly reducing balance. Actual lender calculations may vary.</p>
        </aside>
      </section>

      <footer className="footer"><span>© {new Date().getFullYear()} Credit Samadhaan · Loan EMI Calculator</span><span>For illustration only · Not a loan offer</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
