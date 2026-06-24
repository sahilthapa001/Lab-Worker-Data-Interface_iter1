import { useState } from "react";
import {
  FlaskConical,
  TestTube,
  Microscope,
  Database,
  ChevronRight,
  Save,
  X,
  User,
  LogOut,
  Bell,
  Activity,
} from "lucide-react";

type Section = "samples" | "experiments" | "results" | "compounds";

const LAB_WORKER = { name: "Dr. Elena Vasquez", id: "LW-2847", role: "Senior Research Associate" };

const ALLERGENS = ["House Dust Mite", "Cat Dander", "Dog Dander", "Pollen (Birch)", "Pollen (Grass)", "Pollen (Ragweed)", "Mold (Aspergillus)", "Mold (Alternaria)", "Cockroach", "Shrimp", "Peanut", "Tree Nut", "Egg", "Milk", "Wheat", "Latex"];
const DRUG_COMPOUNDS = ["ALG-4521", "ALG-4522", "ALG-4523", "ALG-5001", "ALG-5002", "CTRL-PLACEBO"];
const SAMPLE_TYPES = ["Serum", "Plasma", "Whole Blood", "Nasal Lavage", "Bronchoalveolar Lavage", "Skin Biopsy"];

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const NAV = [
  { id: "samples", label: "Sample Registration", Icon: TestTube },
  { id: "experiments", label: "Experiment Log", Icon: FlaskConical },
  { id: "results", label: "Test Results", Icon: Microscope },
  { id: "compounds", label: "Compound Records", Icon: Database },
];

function Sidebar({ active, onNav }: { active: Section; onNav: (s: Section) => void }) {
  return (
    <aside className="flex flex-col w-60 shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border h-full">
      <div className="px-6 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-sidebar-primary flex items-center justify-center">
            <FlaskConical className="w-4 h-4 text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold tracking-tight leading-none">AllerGen Labs</p>
            <p className="text-sidebar-foreground text-[10px] mt-0.5 font-mono tracking-widest uppercase opacity-60">Research Division</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => onNav(id as Section)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors text-left",
              active === id
                ? "bg-sidebar-accent text-white"
                : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-white"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
            {active === id && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-50" />}
          </button>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sidebar-primary/30 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-sidebar-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">{LAB_WORKER.name}</p>
            <p className="text-sidebar-foreground text-[10px] font-mono opacity-60">{LAB_WORKER.id}</p>
          </div>
          <button className="ml-auto text-sidebar-foreground hover:text-white transition-colors">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ─── Field ────────────────────────────────────────────────────────────────────

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}{required && <span className="text-destructive ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass = "w-full px-3 py-2 text-sm bg-input-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-colors font-mono placeholder:font-sans placeholder:text-muted-foreground";
const selectClass = "w-full px-3 py-2 text-sm bg-input-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-colors appearance-none cursor-pointer";

// ─── Sample Registration ───────────────────────────────────────────────────────
// Missing vs final: no drug compound linkage, no collection time, no physical
// properties (volume, concentration, pH, storage temp), no collected-by field.

function SampleRegistration() {
  const [form, setForm] = useState({
    patientId: "", collectionDate: "", sampleType: "", allergen: "",
    volume: "", storageTemp: "", notes: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm({ patientId: "", collectionDate: "", sampleType: "", allergen: "", volume: "", storageTemp: "", notes: "" });
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Sample Registration</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Register a new biological sample for allergen testing</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Patient & Collection</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Patient ID" required>
              <input className={inputClass} placeholder="PT-XXXX" value={form.patientId} onChange={set("patientId")} required />
            </Field>
            <Field label="Sample Type" required>
              <select className={selectClass} value={form.sampleType} onChange={set("sampleType")} required>
                <option value="">Select type…</option>
                {SAMPLE_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Collection Date" required>
              <input type="date" className={inputClass} value={form.collectionDate} onChange={set("collectionDate")} required />
            </Field>
            <Field label="Target Allergen" required>
              <select className={selectClass} value={form.allergen} onChange={set("allergen")} required>
                <option value="">Select allergen…</option>
                {ALLERGENS.map(a => <option key={a}>{a}</option>)}
              </select>
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Physical Properties</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Volume (mL)" required>
              <input type="number" step="0.01" className={inputClass} placeholder="0.00" value={form.volume} onChange={set("volume")} required />
            </Field>
            <Field label="Storage Temp (°C)" required>
              <input type="number" step="0.5" className={inputClass} placeholder="-80" value={form.storageTemp} onChange={set("storageTemp")} required />
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</h2>
          <textarea
            className={cn(inputClass, "h-24 resize-none font-sans")}
            placeholder="Any observations, anomalies, or special handling instructions…"
            value={form.notes}
            onChange={set("notes")}
          />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
            <Save className="w-4 h-4" />
            Register Sample
          </button>
          <button type="button" onClick={() => setForm({ patientId: "", collectionDate: "", sampleType: "", allergen: "", volume: "", storageTemp: "", notes: "" })}
            className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-secondary-foreground text-sm rounded hover:bg-secondary/70 transition-colors">
            <X className="w-4 h-4" />
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Experiment Log ───────────────────────────────────────────────────────────
// Missing vs final: no dose concentration, no control/treatment group fields,
// no environmental conditions, no hypothesis, no primary endpoint.

function ExperimentLog() {
  const [form, setForm] = useState({
    title: "", protocol: "", compound: "", allergen: "", startDate: "", endDate: "", notes: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const PROTOCOLS = ["IgE Immunoassay (ELISA)", "Basophil Activation Test", "Skin Prick Test Correlation", "Nasal Provocation", "Bronchial Challenge", "Double-Blind Placebo-Controlled", "ISAC Microarray", "Custom Protocol"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm({ title: "", protocol: "", compound: "", allergen: "", startDate: "", endDate: "", notes: "" });
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Experiment Log</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Document experimental procedures and parameters</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Experiment Identity</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Experiment Title" required>
              <input className={cn(inputClass, "font-sans")} placeholder="e.g. ALG-4521 Dose-Response in Cat Dander" value={form.title} onChange={set("title")} required />
            </Field>
            <Field label="Protocol" required>
              <select className={selectClass} value={form.protocol} onChange={set("protocol")} required>
                <option value="">Select protocol…</option>
                {PROTOCOLS.map(p => <option key={p}>{p}</option>)}
              </select>
            </Field>
            <Field label="Start Date" required>
              <input type="date" className={inputClass} value={form.startDate} onChange={set("startDate")} required />
            </Field>
            <Field label="Projected End Date">
              <input type="date" className={inputClass} value={form.endDate} onChange={set("endDate")} />
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Drug & Allergen</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Drug Compound" required>
              <select className={selectClass} value={form.compound} onChange={set("compound")} required>
                <option value="">Select compound…</option>
                {DRUG_COMPOUNDS.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Allergen Challenge" required>
              <select className={selectClass} value={form.allergen} onChange={set("allergen")} required>
                <option value="">Select allergen…</option>
                {ALLERGENS.map(a => <option key={a}>{a}</option>)}
              </select>
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</h2>
          <textarea className={cn(inputClass, "h-24 resize-none font-sans")} placeholder="Observations, deviations from protocol, special conditions…" value={form.notes} onChange={set("notes")} />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
            <Save className="w-4 h-4" />
            Log Experiment
          </button>
          <button type="button" onClick={() => setForm({ title: "", protocol: "", compound: "", allergen: "", startDate: "", endDate: "", notes: "" })}
            className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-secondary-foreground text-sm rounded hover:bg-secondary/70 transition-colors">
            <X className="w-4 h-4" />
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Test Results ─────────────────────────────────────────────────────────────
// Missing vs final: no quantitative measurements at all (IgE, histamine,
// inhibition %, cytokine, cell viability). Outcome is free text, not a
// structured select. No confidence level. No experiment linkage.

function TestResults() {
  const [form, setForm] = useState({
    sampleId: "", testDate: "", testMethod: "", operator: LAB_WORKER.name, outcome: "", notes: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const METHODS = ["ELISA (IgE)", "ELISA (IgG4)", "FACS / Flow Cytometry", "Luminex Multiplex", "Western Blot", "RAST Score", "SPT Wheal Measurement", "PBMC Stimulation Assay"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm({ sampleId: "", testDate: "", testMethod: "", operator: LAB_WORKER.name, outcome: "", notes: "" });
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Test Results Entry</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Record immunological assay results for a registered sample</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">References</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Sample ID" required>
              <input className={inputClass} placeholder="SMP-YYYYMMDD-XXX" value={form.sampleId} onChange={set("sampleId")} required />
            </Field>
            <Field label="Test Date" required>
              <input type="date" className={inputClass} value={form.testDate} onChange={set("testDate")} required />
            </Field>
            <Field label="Test Method" required>
              <select className={selectClass} value={form.testMethod} onChange={set("testMethod")} required>
                <option value="">Select method…</option>
                {METHODS.map(m => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Operator">
              <input className={cn(inputClass, "font-sans")} value={form.operator} onChange={set("operator")} />
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Outcome</h2>
          <Field label="Result Summary" required>
            <textarea
              className={cn(inputClass, "h-20 resize-none font-sans")}
              placeholder="Describe the result — e.g. strong IgE reduction observed, no adverse reaction…"
              value={form.outcome}
              onChange={set("outcome")}
              required
            />
          </Field>
          <Field label="Additional Notes">
            <textarea
              className={cn(inputClass, "h-20 resize-none font-sans")}
              placeholder="Any anomalies, next steps, or comments…"
              value={form.notes}
              onChange={set("notes")}
            />
          </Field>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
            <Save className="w-4 h-4" />
            Submit Results
          </button>
          <button type="button" onClick={() => setForm({ sampleId: "", testDate: "", testMethod: "", operator: LAB_WORKER.name, outcome: "", notes: "" })}
            className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-secondary-foreground text-sm rounded hover:bg-secondary/70 transition-colors">
            <X className="w-4 h-4" />
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Compound Records ─────────────────────────────────────────────────────────
// Missing vs final: no CAS number, no molecular formula/weight, no purity,
// no lot/manufacturer/expiry tracking, no mechanism of action, no phase.

function CompoundRecords() {
  const [form, setForm] = useState({
    compoundId: "", name: "", solubility: "", storageConditions: "", targetAllergen: "", notes: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm({ compoundId: "", name: "", solubility: "", storageConditions: "", targetAllergen: "", notes: "" });
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Compound Records</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Add or update drug compound entries in the database</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Compound Identity</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Internal ID" required>
              <input className={inputClass} placeholder="ALG-XXXX" value={form.compoundId} onChange={set("compoundId")} required />
            </Field>
            <Field label="Name" required>
              <input className={cn(inputClass, "font-sans")} placeholder="IUPAC or common name" value={form.name} onChange={set("name")} required />
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Properties & Storage</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Solubility (mg/mL)">
              <input type="number" step="0.001" className={inputClass} placeholder="0.000" value={form.solubility} onChange={set("solubility")} />
            </Field>
            <Field label="Storage Conditions">
              <input className={cn(inputClass, "font-sans")} placeholder="e.g. -20°C, protect from light" value={form.storageConditions} onChange={set("storageConditions")} />
            </Field>
            <Field label="Target Allergen Class">
              <select className={selectClass} value={form.targetAllergen} onChange={set("targetAllergen")}>
                <option value="">Select target…</option>
                <option>Inhalant Allergens (broad)</option>
                <option>Food Allergens (broad)</option>
                {ALLERGENS.map(a => <option key={a}>{a}</option>)}
              </select>
            </Field>
          </div>
        </div>

        <div className="bg-card border border-border rounded p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</h2>
          <textarea className={cn(inputClass, "h-24 resize-none font-sans")} placeholder="Observed effects, known interactions, handling notes…" value={form.notes} onChange={set("notes")} />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
            <Save className="w-4 h-4" />
            Add to Database
          </button>
          <button type="button" onClick={() => setForm({ compoundId: "", name: "", solubility: "", storageConditions: "", targetAllergen: "", notes: "" })}
            className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-secondary-foreground text-sm rounded hover:bg-secondary/70 transition-colors">
            <X className="w-4 h-4" />
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [section, setSection] = useState<Section>("samples");

  const TITLES: Record<Section, string> = {
    samples: "Sample Registration",
    experiments: "Experiment Log",
    results: "Test Results",
    compounds: "Compound Records",
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active={section} onNav={setSection} />

      <div className="flex flex-col flex-1 min-w-0">
        <header className="h-14 shrink-0 bg-card border-b border-border flex items-center px-6 gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>AllerGen Labs</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium">{TITLES[section]}</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="p-2 rounded hover:bg-muted transition-colors">
              <Bell className="w-4 h-4 text-muted-foreground" />
            </button>
            <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-primary" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {section === "samples" && <SampleRegistration />}
          {section === "experiments" && <ExperimentLog />}
          {section === "results" && <TestResults />}
          {section === "compounds" && <CompoundRecords />}
        </main>
      </div>
    </div>
  );
}
