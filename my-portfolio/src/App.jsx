import { motion } from "framer-motion"

const Motion = motion

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const projects = [
  {
    title: "System logistyczny QR",
    desc: "Automatyzacja traceability, rejestracji partii i przeplywu magazynowego w czasie rzeczywistym.",
  },
  {
    title: "AI dla kancelarii",
    desc: "Analiza dokumentow, pseudonimizacja i wyszukiwanie wiedzy bez recznego przegladania akt.",
  },
  {
    title: "Workflow sprzedazy B2B",
    desc: "Lead routing, scoring i follow-up uruchamiane automatycznie po kazdym sygnale z CRM.",
  },
  {
    title: "Panel operacyjny CEO",
    desc: "Jedno miejsce do kontroli KPI, alarmow i statusow zespolu bez recznego raportowania.",
  },
]

const metrics = [
  { value: "-65%", label: "mniej pracy recznej" },
  { value: "24/7", label: "procesy dzialajace autonomicznie" },
  { value: "3x", label: "szybsze wdrozenia operacyjne" },
]

const steps = [
  "Mapuje waskie gardla i koszt recznej pracy.",
  "Projektuje architekture automatyzacji oraz interfejsy AI.",
  "Wdrazam, integruje i mierze wynik biznesowy po starcie.",
]

export default function App() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden text-white">
      <div className="grid-overlay noise absolute inset-0 -z-10" />
      <Motion.div
        aria-hidden="true"
        animate={{ x: [0, 60, -40, 0], y: [0, -30, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[-10rem] top-16 -z-10 h-80 w-80 rounded-full bg-cyan-400/18 blur-3xl"
      />
      <Motion.div
        aria-hidden="true"
        animate={{ x: [0, -50, 20, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-[-8rem] -z-10 h-96 w-96 rounded-full bg-sky-500/12 blur-3xl"
      />

      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 pb-16 pt-6 sm:px-6 lg:px-8">
        <Motion.header
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur md:px-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Dawid Klimek</p>
            <p className="text-sm text-slate-400">Automation Systems Architect</p>
          </div>
          <a
            href="#kontakt"
            className="rounded-full border border-cyan-400/40 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/10"
          >
            Umow rozmowe
          </a>
        </Motion.header>

        <section className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="max-w-3xl text-left">
            <Motion.p
              initial="hidden"
              animate="show"
              custom={0.1}
              variants={fadeUp}
              className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm uppercase tracking-[0.28em] text-cyan-200"
            >
              Automatyzacja. AI. Operacje.
            </Motion.p>

            <Motion.h1
              initial="hidden"
              animate="show"
              custom={0.2}
              variants={fadeUp}
              className="mt-8 text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl"
            >
              Automatyzuje procesy cyfrowe
              <span className="glow mt-2 block text-cyan-400">
                i buduje systemy AI
              </span>
            </Motion.h1>

            <Motion.p
              initial="hidden"
              animate="show"
              custom={0.35}
              variants={fadeUp}
              className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              Redukuje koszty, eliminuje reczna prace i projektuje narzedzia,
              ktore przejmuja powtarzalne decyzje, obsluge dokumentow oraz
              przeplyw informacji miedzy zespolami.
            </Motion.p>

            <Motion.div
              initial="hidden"
              animate="show"
              custom={0.45}
              variants={fadeUp}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Motion.a
                href="#projekty"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl bg-cyan-400 px-8 py-4 text-center font-semibold text-slate-950 shadow-neon"
              >
                Zobacz projekty
              </Motion.a>
              <Motion.a
                href="#proces"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-center font-semibold text-white backdrop-blur transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                Jak pracuje
              </Motion.a>
            </Motion.div>

            <Motion.div
              initial="hidden"
              animate="show"
              custom={0.55}
              variants={fadeUp}
              className="mt-12 grid gap-4 sm:grid-cols-3"
            >
              {metrics.map((metric) => (
                <div key={metric.label} className="panel rounded-3xl p-5">
                  <p className="text-3xl font-bold text-cyan-300">{metric.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{metric.label}</p>
                </div>
              ))}
            </Motion.div>
          </div>

          <Motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Live Stack</p>
                  <p className="mt-2 text-2xl font-semibold text-white">Control Layer</p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  Online
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["N8N / Make", "Integracje i workflow"],
                  ["OpenAI / OCR", "Analiza dokumentow"],
                  ["API / CRM", "Routing danych"],
                  ["Dashboards", "KPI i alerty"],
                ].map(([title, subtitle], index) => (
                  <Motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + index * 0.1, duration: 0.45 }}
                    className="rounded-2xl border border-white/10 bg-slate-950/55 p-4"
                  >
                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">{title}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{subtitle}</p>
                  </Motion.div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Outcome Engine</p>
                <p className="mt-3 text-lg font-medium text-white">
                  Systemy, ktore spinaja ludzi, dane i decyzje w jeden przewidywalny przeplyw.
                </p>
              </div>
            </div>
          </Motion.div>
        </section>

        <section id="projekty" className="py-10 sm:py-16">
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-8 max-w-2xl"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Wybrane wdrozenia</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Futurystyczny interfejs, ale wynik liczony w godzinach i kosztach.
            </h2>
          </Motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="panel rounded-[1.75rem] p-6 sm:p-7"
              >
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-4 max-w-md text-base leading-7 text-slate-400">{project.desc}</p>
                <div className="mt-8 flex items-center justify-between text-sm text-cyan-200">
                  <span>AI + automatyzacja</span>
                  <span>operational design</span>
                </div>
              </Motion.article>
            ))}
          </div>
        </section>

        <section
          id="proces"
          className="grid gap-6 py-10 sm:py-16 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <Motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="panel rounded-[1.75rem] p-6 sm:p-8"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Proces</p>
            <h2 className="mt-4 text-3xl font-semibold">Od audytu do dzialajacego systemu.</h2>
            <p className="mt-4 text-base leading-7 text-slate-400">
              Kazdy etap ma mierzalny cel: szybciej przekazac decyzje do systemu
              i usunac reczne przelaczenia miedzy narzedziami.
            </p>
          </Motion.div>

          <div className="grid gap-5">
            {steps.map((step, index) => (
              <Motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="panel flex flex-col gap-4 rounded-[1.75rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-lg font-bold text-cyan-300">
                    0{index + 1}
                  </div>
                  <p className="max-w-2xl text-base leading-7 text-slate-200">{step}</p>
                </div>
                <div className="text-sm uppercase tracking-[0.24em] text-slate-500">
                  Step {index + 1}
                </div>
              </Motion.div>
            ))}
          </div>
        </section>

        <Motion.section
          id="kontakt"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="panel mb-8 mt-8 rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Kontakt</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                Jesli proces jest powtarzalny, mozna go zautomatyzowac.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-400">
                Projektuje wdrozenia dla operacji, logistyki, obiegu dokumentow i
                zespolow, ktore chca dzialac szybciej bez zwiekszania chaosu.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:kontakt@dawidklimek.dev"
                className="rounded-2xl bg-white px-6 py-4 text-center font-semibold text-slate-950 transition hover:bg-cyan-100"
              >
                kontakt@dawidklimek.dev
              </a>
              <a
                href="https://github.com/skruty"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/15 px-6 py-4 text-center font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                GitHub
              </a>
            </div>
          </div>
        </Motion.section>
      </main>
    </div>
  )
}
