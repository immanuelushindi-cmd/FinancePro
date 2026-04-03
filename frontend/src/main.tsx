import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieIcon, Plus, X, ArrowUpRight, ArrowDownRight, Wallet, LogOut, Target, BarChart2, CreditCard, AlertTriangle } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import './styles/globals.css'

/* ── Auth ────────────────────────────────────────── */
let _u: any = JSON.parse(localStorage.getItem('fp3_u') || 'null')
let _t = localStorage.getItem('fp3_t') || ''
const _ls: (() => void)[] = []
const auth = {
  get user() { return _u }, get isAuth() { return !!_t },
  setAuth(u: any) { _u = u; _t = 'demo'; localStorage.setItem('fp3_u', JSON.stringify(u)); localStorage.setItem('fp3_t', 'demo'); _ls.forEach(l => l()) },
  logout() { _u = null; _t = ''; localStorage.removeItem('fp3_u'); localStorage.removeItem('fp3_t'); _ls.forEach(l => l()) },
  sub(f: () => void) { _ls.push(f); return () => { const i = _ls.indexOf(f); if (i > -1) _ls.splice(i, 1) } }
}
function useAuth() { const [, s] = useState(0); useEffect(() => auth.sub(() => s(t => t + 1)), []); return { user: auth.user, isAuth: auth.isAuth, logout: auth.logout } }

/* ── Types ───────────────────────────────────────── */
interface Transaction { id: number; description: string; amount: number; category: string; date: string; type: 'income' | 'expense' }
interface Goal { id: number; name: string; target: number; saved: number; deadline: string; icon: string }
interface Budget { id: number; category: string; limit: number; spent: number }

const SEED_TX: Transaction[] = [
  { id: 1, description: 'Salary Deposit', amount: 185000, category: 'Income', date: '2026-03-01', type: 'income' },
  { id: 2, description: 'Nairobi Water Bill', amount: 4200, category: 'Utilities', date: '2026-03-03', type: 'expense' },
  { id: 3, description: 'Woolworths Westgate', amount: 12800, category: 'Groceries', date: '2026-03-05', type: 'expense' },
  { id: 4, description: 'Uber — CBD to Karen', amount: 1850, category: 'Transport', date: '2026-03-07', type: 'expense' },
  { id: 5, description: 'Netflix Subscription', amount: 1200, category: 'Entertainment', date: '2026-03-08', type: 'expense' },
  { id: 6, description: 'Freelance Project — TechCo', amount: 45000, category: 'Income', date: '2026-03-10', type: 'income' },
  { id: 7, description: 'Zara — Junction Mall', amount: 8900, category: 'Shopping', date: '2026-03-12', type: 'expense' },
  { id: 8, description: 'KCB SACCO Contribution', amount: 15000, category: 'Savings', date: '2026-03-14', type: 'expense' },
  { id: 9, description: 'Carrefour — Village Market', amount: 9400, category: 'Groceries', date: '2026-03-16', type: 'expense' },
  { id: 10, description: 'Safaricom Monthly Bundle', amount: 2500, category: 'Utilities', date: '2026-03-17', type: 'expense' },
]
const SEED_GOALS: Goal[] = [
  { id: 1, name: 'Emergency Fund', target: 300000, saved: 185000, deadline: '2026-09-01', icon: '🛡️' },
  { id: 2, name: 'Machakos Plot', target: 1200000, saved: 340000, deadline: '2027-06-01', icon: '🏡' },
  { id: 3, name: 'Study Abroad Fund', target: 500000, saved: 95000, deadline: '2026-12-01', icon: '🎓' },
]
const SEED_BUDGETS: Budget[] = [
  { id: 1, category: 'Groceries', limit: 25000, spent: 22200 },
  { id: 2, category: 'Transport', limit: 12000, spent: 1850 },
  { id: 3, category: 'Entertainment', limit: 5000, spent: 1200 },
  { id: 4, category: 'Shopping', limit: 15000, spent: 8900 },
  { id: 5, category: 'Utilities', limit: 10000, spent: 6700 },
]

const CAT_COLORS: Record<string, string> = {
  Groceries: '#10B981', Transport: '#3B82F6', Entertainment: '#8B5CF6',
  Shopping: '#F59E0B', Utilities: '#EF4444', Savings: '#06B6D4', Income: '#10B981'
}

const MONTHLY = [
  { m: 'Sep', income: 195000, expenses: 78000 }, { m: 'Oct', income: 185000, expenses: 91000 },
  { m: 'Nov', income: 210000, expenses: 82000 }, { m: 'Dec', income: 230000, expenses: 135000 },
  { m: 'Jan', income: 185000, expenses: 74000 }, { m: 'Feb', income: 185000, expenses: 69000 },
  { m: 'Mar', income: 230000, expenses: 61450 },
]

/* ── Auth Page ───────────────────────────────────── */
function AuthPage() {
  const [name, setName] = useState(''); const navigate = useNavigate()
  const submit = (e: React.FormEvent) => { e.preventDefault(); auth.setAuth({ name: name.trim() || 'Investor' }); navigate('/dashboard') }
  return (
    <div className="auth-screen">
      <div className="auth-left">
        <div className="fp-logo"><TrendingUp size={20} style={{ color: '#10B981' }} /><span>FinancePro</span></div>
        <div className="auth-hero">
          <h1>Your money,<br /><span className="hero-accent">understood.</span></h1>
          <p>Track income, spending, goals and budgets — all in one clean dashboard built for Kenyans.</p>
        </div>
        <div className="auth-feature-list">
          {['Multi-account balance tracking', 'Spending breakdown by category', 'Savings goal tracker with timelines', 'Budget alerts before you overspend'].map(f => (
            <div key={f} className="auth-feature"><span className="auth-feature-dot" />{f}</div>
          ))}
        </div>
        <div className="auth-balance-preview">
          <p className="preview-label">Net Worth</p>
          <p className="preview-value">KES 620,000</p>
          <p className="preview-change">↑ 12.4% this quarter</p>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-box">
          <h2>Get started</h2>
          <p className="auth-sub">Enter your name to open your dashboard</p>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="fg"><label>Your Name</label><input className="fp-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. David Njoroge" autoFocus /></div>
            <motion.button type="submit" className="btn-emerald btn-full" whileHover={{ scale: 1.01 }} whileTap={{ scale: .98 }}>
              Open Dashboard →
            </motion.button>
            <p className="demo-note">Demo mode · all data is local to your browser</p>
          </form>
        </div>
      </div>
    </div>
  )
}

/* ── Sidebar ─────────────────────────────────────── */
function Sidebar() {
  const { user, logout } = useAuth(); const navigate = useNavigate(); const location = useLocation()
  const links = [
    { to: '/dashboard', icon: <BarChart2 size={16} />, l: 'Dashboard' },
    { to: '/transactions', icon: <CreditCard size={16} />, l: 'Transactions' },
    { to: '/budgets', icon: <PieIcon size={16} />, l: 'Budgets' },
    { to: '/goals', icon: <Target size={16} />, l: 'Goals' },
  ]
  return (
    <aside className="fp-sidebar">
      <div className="fp-sidebar-logo"><TrendingUp size={18} style={{ color: '#10B981' }} /><span>FinancePro</span></div>
      <div className="fp-sidebar-user">
        <div className="user-avatar">{(user?.name || 'U')[0]}</div>
        <div><p className="user-name">{user?.name}</p><p className="user-tag">Personal Finance</p></div>
      </div>
      <nav className="fp-nav">
        {links.map(l => <Link key={l.to} to={l.to} className={`fp-nav-link ${location.pathname === l.to ? 'active' : ''}`}>{l.icon}<span>{l.l}</span></Link>)}
      </nav>
      <button className="fp-logout" onClick={() => { logout(); navigate('/') }}><LogOut size={13} /> Sign out</button>
    </aside>
  )
}

/* ── Dashboard ───────────────────────────────────── */
function Dashboard({ transactions }: { transactions: Transaction[] }) {
  const { user } = useAuth()
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance = income - expenses
  const savings = ((income - expenses) / income * 100).toFixed(1)

  const catSpend = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount; return acc
  }, {} as Record<string, number>)
  const pieData = Object.entries(catSpend).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 5)

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="fp-page">
      <div className="fp-page-header">
        <div><h1 className="fp-page-title">{greeting}, {user?.name?.split(' ')[0]} 👋</h1><p className="fp-page-sub">Here is your financial snapshot for March 2026</p></div>
      </div>
      <div className="kpi-grid">
        {[
          { label: 'Total Income', value: `KES ${income.toLocaleString()}`, change: '+8.2%', up: true, icon: <ArrowUpRight size={16} />, color: '#10B981' },
          { label: 'Total Expenses', value: `KES ${expenses.toLocaleString()}`, change: '-3.1%', up: false, icon: <ArrowDownRight size={16} />, color: '#EF4444' },
          { label: 'Net Balance', value: `KES ${balance.toLocaleString()}`, change: '+12.4%', up: true, icon: <Wallet size={16} />, color: '#3B82F6' },
          { label: 'Savings Rate', value: `${savings}%`, change: 'of income', up: true, icon: <Target size={16} />, color: '#8B5CF6' },
        ].map((k, i) => (
          <motion.div key={k.label} className="kpi-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .07 }}>
            <div className="kpi-top"><span className="kpi-label">{k.label}</span><span className="kpi-icon" style={{ color: k.color }}>{k.icon}</span></div>
            <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
            <div className={`kpi-change ${k.up ? 'up' : 'down'}`}>{k.change}</div>
          </motion.div>
        ))}
      </div>
      <div className="dash-charts">
        <div className="fp-card" style={{ flex: 2 }}>
          <h3 className="card-title-sm">Income vs Expenses — Last 7 Months</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY} barGap={4}>
              <XAxis dataKey="m" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8, fontSize: 12, color: '#F1F5F9' }} />
              <Bar dataKey="income" fill="#10B981" radius={[3, 3, 0, 0]} name="Income" />
              <Bar dataKey="expenses" fill="#EF4444" radius={[3, 3, 0, 0]} name="Expenses" opacity={.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="fp-card" style={{ flex: 1 }}>
          <h3 className="card-title-sm">Spending by Category</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={Object.values(CAT_COLORS)[i % Object.values(CAT_COLORS).length]} />)}
              </Pie>
              <Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8, fontSize: 12, color: '#F1F5F9' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {pieData.map((d, i) => (
              <div key={d.name} className="pie-legend-row">
                <span className="pie-dot" style={{ background: Object.values(CAT_COLORS)[i % Object.values(CAT_COLORS).length] }} />
                <span className="pie-name">{d.name}</span>
                <span className="pie-val">KES {d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="fp-card">
        <h3 className="card-title-sm">Recent Transactions</h3>
        {transactions.slice(0, 5).map(t => (
          <div key={t.id} className="tx-row">
            <div className="tx-dot" style={{ background: CAT_COLORS[t.category] || '#8B5CF6' }} />
            <div className="tx-info"><p className="tx-desc">{t.description}</p><p className="tx-meta">{t.category} · {t.date}</p></div>
            <span className={`tx-amount ${t.type}`}>{t.type === 'income' ? '+' : '-'} KES {t.amount.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Transactions ────────────────────────────────── */
function TransactionsPage({ transactions, setTransactions }: { transactions: Transaction[]; setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>> }) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ description: '', amount: '', category: 'Groceries', type: 'expense' as 'income' | 'expense', date: new Date().toISOString().split('T')[0] })

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const id = Math.max(0, ...transactions.map(t => t.id)) + 1
    setTransactions(ts => [{ id, ...form, amount: Number(form.amount) }, ...ts])
    setForm({ description: '', amount: '', category: 'Groceries', type: 'expense', date: new Date().toISOString().split('T')[0] })
    setModal(false)
  }
  const del = (id: number) => setTransactions(ts => ts.filter(t => t.id !== id))

  return (
    <div className="fp-page">
      <div className="fp-page-header">
        <div><h1 className="fp-page-title">Transactions</h1><p className="fp-page-sub">{transactions.length} transactions this month</p></div>
        <button className="btn-emerald" onClick={() => setModal(true)}><Plus size={14} /> Add Transaction</button>
      </div>
      <div className="fp-card">
        {transactions.map((t, i) => (
          <motion.div key={t.id} className="tx-row" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .03 }}>
            <div className="cat-badge" style={{ background: `${CAT_COLORS[t.category] || '#8B5CF6'}18`, color: CAT_COLORS[t.category] || '#8B5CF6' }}>{t.category}</div>
            <div className="tx-info"><p className="tx-desc">{t.description}</p><p className="tx-meta">{t.date}</p></div>
            <span className={`tx-amount ${t.type}`}>{t.type === 'income' ? '+' : '-'} KES {t.amount.toLocaleString()}</span>
            <button className="tx-del" onClick={() => del(t.id)}><X size={13} /></button>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {modal && (
          <div className="modal-overlay" onClick={() => setModal(false)}>
            <motion.div className="fp-modal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={e => e.stopPropagation()}>
              <div className="modal-head"><h3>Add Transaction</h3><button onClick={() => setModal(false)}><X size={16} /></button></div>
              <form onSubmit={save} className="modal-form">
                <div className="fg"><label>Description</label><input className="fp-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="e.g. Carrefour — Village Market" required /></div>
                <div className="fg-row">
                  <div className="fg"><label>Amount (KES)</label><input type="number" className="fp-input" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0" required /></div>
                  <div className="fg"><label>Type</label>
                    <select className="fp-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as 'income' | 'expense' }))}>
                      <option value="income">Income</option><option value="expense">Expense</option>
                    </select>
                  </div>
                </div>
                <div className="fg-row">
                  <div className="fg"><label>Category</label>
                    <select className="fp-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                      {Object.keys(CAT_COLORS).map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="fg"><label>Date</label><input type="date" className="fp-input" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></div>
                </div>
                <div className="modal-actions"><button type="button" className="btn-ghost-fp" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="btn-emerald">Save</button></div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Budgets ─────────────────────────────────────── */
function BudgetsPage({ budgets }: { budgets: Budget[] }) {
  return (
    <div className="fp-page">
      <div className="fp-page-header">
        <div><h1 className="fp-page-title">Budgets</h1><p className="fp-page-sub">Monthly spending limits</p></div>
      </div>
      <div className="budget-grid">
        {budgets.map((b, i) => {
          const pct = Math.min((b.spent / b.limit) * 100, 100)
          const over = b.spent > b.limit
          const color = over ? '#EF4444' : pct > 80 ? '#F59E0B' : '#10B981'
          return (
            <motion.div key={b.id} className="fp-card budget-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .07 }}>
              <div className="budget-top">
                <span className="budget-cat">{b.category}</span>
                {over && <span className="over-badge"><AlertTriangle size={10} /> Over budget</span>}
              </div>
              <div className="budget-vals">
                <span className="budget-spent" style={{ color }}>KES {b.spent.toLocaleString()}</span>
                <span className="budget-limit">of KES {b.limit.toLocaleString()}</span>
              </div>
              <div className="budget-track">
                <motion.div className="budget-fill" style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: .8, delay: i * .07 }} />
              </div>
              <p className="budget-note" style={{ color }}>{pct.toFixed(0)}% used · {over ? `KES ${(b.spent - b.limit).toLocaleString()} over` : `KES ${(b.limit - b.spent).toLocaleString()} remaining`}</p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Goals ───────────────────────────────────────── */
function GoalsPage({ goals, setGoals }: { goals: Goal[]; setGoals: React.Dispatch<React.SetStateAction<Goal[]>> }) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ name: '', target: '', saved: '', deadline: '', icon: '🎯' })

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const id = Math.max(0, ...goals.map(g => g.id)) + 1
    setGoals(gs => [...gs, { id, name: form.name, target: Number(form.target), saved: Number(form.saved), deadline: form.deadline, icon: form.icon }])
    setModal(false)
  }

  return (
    <div className="fp-page">
      <div className="fp-page-header">
        <div><h1 className="fp-page-title">Savings Goals</h1><p className="fp-page-sub">{goals.length} active goals</p></div>
        <button className="btn-emerald" onClick={() => setModal(true)}><Plus size={14} /> New Goal</button>
      </div>
      <div className="goals-grid">
        {goals.map((g, i) => {
          const pct = Math.min((g.saved / g.target) * 100, 100)
          const remaining = g.target - g.saved
          return (
            <motion.div key={g.id} className="fp-card goal-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .08 }}>
              <div className="goal-icon">{g.icon}</div>
              <h3 className="goal-name">{g.name}</h3>
              <div className="goal-amounts">
                <div><p className="goal-saved">KES {g.saved.toLocaleString()}</p><p className="goal-label">saved</p></div>
                <div style={{ textAlign: 'right' }}><p className="goal-target">KES {g.target.toLocaleString()}</p><p className="goal-label">target</p></div>
              </div>
              <div className="goal-track">
                <motion.div className="goal-fill" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: .9, delay: i * .08 }} />
              </div>
              <div className="goal-footer">
                <span className="goal-pct">{pct.toFixed(0)}% complete</span>
                <span className="goal-deadline">Due {g.deadline.slice(0, 7)}</span>
              </div>
              <div className="goal-remaining">KES {remaining.toLocaleString()} to go</div>
            </motion.div>
          )
        })}
      </div>
      <AnimatePresence>
        {modal && (
          <div className="modal-overlay" onClick={() => setModal(false)}>
            <motion.div className="fp-modal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={e => e.stopPropagation()}>
              <div className="modal-head"><h3>New Savings Goal</h3><button onClick={() => setModal(false)}><X size={16} /></button></div>
              <form onSubmit={save} className="modal-form">
                <div className="fg-row">
                  <div className="fg" style={{ flex: '0 0 64px' }}><label>Icon</label><input className="fp-input" value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} /></div>
                  <div className="fg"><label>Goal Name</label><input className="fp-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Mombasa Holiday" required /></div>
                </div>
                <div className="fg-row">
                  <div className="fg"><label>Target (KES)</label><input type="number" className="fp-input" value={form.target} onChange={e => setForm(f => ({ ...f, target: e.target.value }))} required /></div>
                  <div className="fg"><label>Already Saved</label><input type="number" className="fp-input" value={form.saved} onChange={e => setForm(f => ({ ...f, saved: e.target.value }))} /></div>
                </div>
                <div className="fg"><label>Deadline</label><input type="date" className="fp-input" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} required /></div>
                <div className="modal-actions"><button type="button" className="btn-ghost-fp" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="btn-emerald">Save Goal</button></div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="fp-shell"><Sidebar /><main className="fp-main">{children}</main></div>
}
function Protected({ children }: { children: React.ReactNode }) {
  const { isAuth } = useAuth(); return isAuth ? <>{children}</> : <Navigate to="/" replace />
}

function App() {
  const { isAuth } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>(SEED_TX)
  const [goals, setGoals] = useState<Goal[]>(SEED_GOALS)
  const [budgets] = useState<Budget[]>(SEED_BUDGETS)
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuth ? <Navigate to="/dashboard" /> : <AuthPage />} />
        <Route path="/dashboard" element={<Protected><Shell><Dashboard transactions={transactions} /></Shell></Protected>} />
        <Route path="/transactions" element={<Protected><Shell><TransactionsPage transactions={transactions} setTransactions={setTransactions} /></Shell></Protected>} />
        <Route path="/budgets" element={<Protected><Shell><BudgetsPage budgets={budgets} /></Shell></Protected>} />
        <Route path="/goals" element={<Protected><Shell><GoalsPage goals={goals} setGoals={setGoals} /></Shell></Protected>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
