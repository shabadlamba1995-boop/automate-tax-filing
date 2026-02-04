const workflowSteps = [
  {
    title: "Identity + residency setup",
    detail:
      "Confirm SIN, province of residence on Dec 31, marital status, and CRA My Account access to enable slips auto-import."
  },
  {
    title: "Slip ingestion",
    detail:
      "Import T4s, T4A, T5, RL-1 (if applicable), and verify employer info, CPP/QPP, EI, and income tax withheld."
  },
  {
    title: "Credits & deductions",
    detail:
      "Capture union dues, RRSP receipts, tuition slips, moving expenses, medical claims, and donations with receipt storage."
  },
  {
    title: "Optimization & validation",
    detail:
      "Run scenario checks for missing slips, overlapping claims with spouse, and benefit eligibility before filing."
  },
  {
    title: "E-file + post-file",
    detail:
      "NETFILE submission with confirmation, notice of assessment tracking, and refund status monitoring."
  }
];

const edgeCases = [
  {
    title: "Multiple employers or mid-year job changes",
    detail:
      "Detect missing T4s, combine employer pension adjustments, and validate cumulative CPP/EI overpayments for refunds."
  },
  {
    title: "Marital status changes",
    detail:
      "Handle marriage, separation, or common-law changes, update dependant claims, and split eligible credits correctly."
  },
  {
    title: "Students or tuition transfers",
    detail:
      "Support T2202 tuition credits, transfers to parents or spouse, and carry-forward balances."
  },
  {
    title: "RRSP contributions timing",
    detail:
      "Track March 1 deadline, link contributions to the correct tax year, and optimize deductions vs. future carry-forward."
  },
  {
    title: "Medical expense windows",
    detail:
      "Allow any 12-month period ending in the tax year, group family claims, and compare optimal date ranges."
  },
  {
    title: "Moving for work or school",
    detail:
      "Validate 40 km distance rule, eligible expenses, and matching income from the new location."
  },
  {
    title: "Work-from-home and employment expenses",
    detail:
      "Handle flat-rate vs. detailed method, T2200/T2200S requirements, and conflict checks with employer reimbursements."
  },
  {
    title: "Pension adjustments and employer benefits",
    detail:
      "Reconcile pension adjustments, group insurance benefits, and taxable benefits like parking or meals."
  },
  {
    title: "Disability and caregiver credits",
    detail:
      "Ensure T2201 approvals, transfer unused disability amounts, and validate eligible dependant caregiving."
  },
  {
    title: "Foreign income and taxes",
    detail:
      "Collect foreign slips, convert currency at CRA annual rates, and claim foreign tax credits correctly."
  }
];

const refundPaths = [
  {
    title: "Over-withheld income tax",
    detail:
      "Identify excessive payroll withholding, CPP/EI overpayments, and ensure all T4s are included."
  },
  {
    title: "Credits that reduce tax",
    detail:
      "Maximize basic personal amount, spousal amount, disability, tuition, medical, and donations."
  },
  {
    title: "Ontario-specific benefits",
    detail:
      "Check Ontario Trillium Benefit, Ontario sales tax credit, and energy/property tax credits."
  },
  {
    title: "Federal benefits",
    detail:
      "Validate GST/HST credit, Canada Workers Benefit, and child benefit recalculations."
  },
  {
    title: "RRSP + pension strategy",
    detail:
      "Recommend contribution splits to keep taxable income within optimal brackets."
  }
];

const requiredInputs = [
  "Personal profile: SIN, DOB, address history, residency status",
  "Income slips: all T4s, T4A, T5, RL-1 if applicable",
  "Deductions: RRSP receipts, union dues, childcare, moving, student loan interest",
  "Credits: tuition (T2202), medical receipts, donations, disability approval",
  "Family data: spouse/common-law, dependants, childcare provider details",
  "Prior-year data: carry-forward losses or credits, unused tuition, RRSP room"
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Ontario · Employed Individuals</p>
          <h1>Automate tax filing with a guided, compliant workflow.</h1>
          <p className="lead">
            Build a Next.js experience that collects slips, validates edge cases, and
            optimizes refunds for Ontario employees while staying NETFILE-ready.
          </p>
          <div className="hero-actions">
            <button className="primary">Start filing workflow</button>
            <button className="ghost">Review eligibility checklist</button>
          </div>
        </div>
        <div className="card highlight">
          <h2>Automation Goals</h2>
          <ul>
            <li>Zero missed slips or credits with CRA auto-import + manual capture.</li>
            <li>Explain every claim with receipts, forms, and audit-ready records.</li>
            <li>Surface refund opportunities before submission.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>End-to-end workflow</h2>
        <div className="grid">
          {workflowSteps.map((step) => (
            <article key={step.title} className="card">
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="split">
          <div>
            <h2>Required inputs for accurate filing</h2>
            <p>
              Capture these items with document upload, CRA My Account sync, or
              integrated employer/payroll connections.
            </p>
            <ul className="checklist">
              {requiredInputs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card accent">
            <h3>Validation checkpoints</h3>
            <ul>
              <li>Compare CRA slip data vs. user uploads to catch discrepancies.</li>
              <li>Ensure province of residence matches Dec 31 address history.</li>
              <li>Flag negative tax owing scenarios or instalment requirements.</li>
              <li>Verify NETFILE eligibility and confirmation tracking.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Edge cases and scenarios to cover</h2>
        <p className="muted">
          Automate checks for these scenarios to file correctly and avoid missed
          deductions or reassessments.
        </p>
        <div className="grid">
          {edgeCases.map((edge) => (
            <article key={edge.title} className="card">
              <h3>{edge.title}</h3>
              <p>{edge.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Refund maximization paths</h2>
        <div className="grid">
          {refundPaths.map((path) => (
            <article key={path.title} className="card">
              <h3>{path.title}</h3>
              <p>{path.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card callout">
          <h2>Submission and audit readiness</h2>
          <p>
            Maintain an audit trail with timestamped uploads, receipts, and CRA
            confirmation numbers. Provide a downloadable filing packet with all
            slips, forms, and calculations in one place.
          </p>
          <div className="pill-row">
            <span>NETFILE-ready checklist</span>
            <span>Receipt vault</span>
            <span>Refund tracker</span>
          </div>
        </div>
      </section>
    </main>
  );
}
