"use client"

import { useState } from "react"
import Navbar from "@/components/shared/Navbar"
import Footer from "@/components/shared/Footer"
import { submitContactPageForm } from "@/services/leads"
import { sendEmailNotification } from "@/services/notify"
import {
  MessageCircle,
  Sparkles,
  MapPin,
  CheckCircle2,
  BookOpen,
  UserCheck,
  Calendar,
  BarChart3,
  X,
  Send,
  GraduationCap,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
} from "lucide-react"

export default function MaduraiClient() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalSubject, setModalSubject] = useState("")
  const [parentName, setParentName] = useState("")
  const [phone, setPhone] = useState("")
  const [studentClass, setStudentClass] = useState("Class 10")
  const [area, setArea] = useState("")
  const [subjectsRequired, setSubjectsRequired] = useState("")
  const [loading, setLoading] = useState(false)

  const whatsappNumber = "919443594438"

  const openWhatsApp = (customMsg?: string) => {
    const text =
      customMsg ||
      "Hi UpEd, I am looking for home tuition in Madurai."
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    )
  }

  const handleOpenModal = (prefilledSubject?: string) => {
    if (prefilledSubject) {
      setSubjectsRequired(prefilledSubject)
      setModalSubject(prefilledSubject)
    } else {
      setSubjectsRequired("")
      setModalSubject("")
    }
    setIsModalOpen(true)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!parentName.trim() || !phone.trim()) {
      alert("Please enter both your Parent Name and WhatsApp Phone Number.")
      return
    }

    try {
      setLoading(true)
      const payloadData = {
        parentName,
        phone,
        studentName: "Not Provided",
        studentClass,
        subjectsRequired: subjectsRequired || modalSubject || "General Home Tuition",
        learningMode: "1-to-1 Home Tuition (Madurai)",
        academicGoals: area ? `Location: ${area}` : "Madurai Area Inquiry",
        sourcePage: "/madurai",
      }

      await submitContactPageForm(payloadData)

      await sendEmailNotification({
        formType: "Madurai SEO Page - AskEva Tutor Request",
        ...payloadData,
      })

      alert(
        "🎉 Request Submitted Successfully! Our Madurai academic mentor will connect with you on WhatsApp shortly."
      )

      setParentName("")
      setPhone("")
      setArea("")
      setSubjectsRequired("")
      setIsModalOpen(false)
    } catch (err) {
      console.error("Madurai Form Pipeline Failure:", err)
      alert("Something went wrong processing your submission. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const maduraiAreas = [
    "Anna Nagar",
    "KK Nagar",
    "Tallakulam",
    "Simmakkal",
    "Arapalayam",
    "Mattuthavani",
    "Bibikulam",
    "Ellis Nagar",
    "SS Colony",
    "Thiruppalai",
    "Iyer Bungalow",
    "Vandiyur",
    "Teppakulam",
    "Alagar Kovil Road",
    "Melur Road",
    "Sivagangai Road",
    "Kalavasal",
    "Kochadai",
    "Thirunagar",
    "Villapuram",
    "P & T Nagar",
  ]

  const programList = [
    {
      subject: "Mathematics",
      classes: "Classes 1 – 12",
      boards: "CBSE / State Board / ICSE",
      desc: "Fundamental concept building, step-by-step problem solving, and board exam speed mastery.",
    },
    {
      subject: "Science",
      classes: "Classes 1 – 10",
      boards: "CBSE / State Board / ICSE",
      desc: "Interactive conceptual learning, diagram practice, and clear scientific fundamentals.",
    },
    {
      subject: "English",
      classes: "Classes 1 – 12",
      boards: "All School Boards",
      desc: "Grammar accuracy, writing skills, literature comprehension, and spoken fluency.",
    },
    {
      subject: "Social Science",
      classes: "Classes 1 – 10",
      boards: "CBSE / State Board / ICSE",
      desc: "History timelines, geography maps, civics concepts, and structured long-answer techniques.",
    },
    {
      subject: "Physics",
      classes: "Classes 11 – 12",
      boards: "CBSE & State Board",
      desc: "Numerical mastery, formula derivations, conceptual clarity, and board question patterns.",
    },
    {
      subject: "Chemistry",
      classes: "Classes 11 – 12",
      boards: "CBSE & State Board",
      desc: "Organic reaction mechanisms, physical chemistry equations, and inorganic memorization strategies.",
    },
    {
      subject: "Biology",
      classes: "Classes 11 – 12",
      boards: "CBSE & State Board",
      desc: "Diagram precision, anatomical concepts, terminology retention, and board scoring frameworks.",
    },
    {
      subject: "Tamil",
      classes: "Classes 1 – 12",
      boards: "State Board & CBSE",
      desc: "Iyal, Ilakkanam, literature analysis, and score-booster exam preparation.",
    },
    {
      subject: "Hindi",
      classes: "Classes 1 – 10",
      boards: "CBSE & ICSE",
      desc: "Vyakaran mastery, reading comprehension, and guided writing practice.",
    },
    {
      subject: "Class 10 Board Prep",
      classes: "Class 10 (All Subjects)",
      boards: "CBSE & State Board",
      desc: "Targeted revision, sample paper solving, time management, and mock board tests at home.",
    },
    {
      subject: "Class 12 Board Prep",
      classes: "Class 12 (PCM / PCB)",
      boards: "CBSE & State Board",
      desc: "Intensive 1-to-1 coaching focused on scoring top marks in senior board examinations.",
    },
  ]

  return (
    <main className="min-h-screen bg-black text-white selection:bg-orange-500/30 font-body relative pb-20 md:pb-0">
      {/* NAVBAR */}
      <Navbar />

      {/* 1. LOCAL MADURAI BANNER */}
      <div className="w-full bg-gradient-to-r from-orange-950/60 via-orange-900/40 to-orange-950/60 border-b border-orange-500/20 py-3.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-black uppercase tracking-wider text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/30">
            <Sparkles size={14} className="text-orange-400 animate-pulse" />
            MADURAI MAKKALE!
          </span>
          <span className="text-zinc-200 font-medium">
            Unga child-ku right tutor thedureengala? Madurai-la personalised home tuition venuma? UpEd tutor unga veetukke varuvanga.
          </span>
          <button
            onClick={() => openWhatsApp("Hi UpEd, I am looking for home tuition in Madurai.")}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 underline underline-offset-4 ml-2"
          >
            Chat Now →
          </button>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 px-4 sm:px-6 lg:px-8">
        {/* BACKGROUND GLOW */}
        <div className="absolute left-1/2 top-10 h-[380px] w-[380px] md:h-[600px] md:w-[600px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[140px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* HERO LEFT COLUMN */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
              {/* LOCATION BADGE */}
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs md:text-sm font-semibold text-orange-300 backdrop-blur-xl">
                <MapPin size={16} className="text-orange-400" />
                Personalised 1-to-1 Home Tuition in Madurai
              </div>

              {/* H1 HEADLINE */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-[-0.04em] text-white">
                Home Tuition in Madurai —{" "}
                <span className="text-orange-500 block sm:inline">
                  Unga Child-ku Right Tutor, Unga Veetukke.
                </span>
              </h1>

              {/* SUBHEADING */}
              <p className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl font-normal">
                Personalised 1-to-1 home tuition for school students across Madurai — CBSE, Tamil Nadu State Board, ICSE and other school boards.
              </p>

              {/* TANGLISH & TAMIL SUPPORTING LINES */}
              <div className="space-y-3 pt-2 border-l-2 border-orange-500/40 pl-4 bg-white/[0.01] rounded-r-xl py-2">
                <p className="text-sm md:text-base text-orange-200 font-medium italic">
                  "Class, subject, area details mattum sollunga. Ungalukku suitable-aana tutor option-a naanga help pannrom."
                </p>
                <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                  "உங்கள் குழந்தையின் தேவைக்கு ஏற்ற தனிப்பட்ட பயிற்சியை வீட்டிலேயே வழங்குகிறோம்."
                </p>
              </div>

              {/* 3. PRIMARY CTAS */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <button
                  onClick={() => openWhatsApp("Hi UpEd, I am looking for a home tutor in Madurai. I would like to know about available tutors.")}
                  className="orange-glow h-14 rounded-2xl bg-orange-500 px-8 text-base font-extrabold text-black transition-all hover:scale-[1.02] hover:bg-orange-400 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Talk to UpEd
                </button>

                <button
                  onClick={() => handleOpenModal()}
                  className="h-14 rounded-2xl border border-orange-500/30 bg-orange-500/10 px-8 text-base font-bold text-orange-200 backdrop-blur-xl transition-all hover:bg-orange-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Sparkles size={18} className="text-orange-400" />
                  Ask AskEva — Find My Tutor
                </button>
              </div>

              {/* QUICK WHATSAPP LINK */}
              <p className="text-xs text-zinc-400 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Prefer direct chat?{" "}
                <button
                  onClick={() => openWhatsApp("Hi UpEd, I am looking for home tuition in Madurai.")}
                  className="text-green-400 font-bold hover:underline"
                >
                  WhatsApp Us directly (+91 94435 94438)
                </button>
              </p>
            </div>

            {/* HERO RIGHT COLUMN - HIGHLIGHT CARD */}
            <div className="lg:col-span-5 w-full">
              <div className="glass-card rounded-[32px] p-6 sm:p-8 border border-white/10 bg-zinc-950/80 space-y-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                  <div className="h-12 w-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">Madurai Home Tuition</h3>
                    <p className="text-xs text-orange-400">1-to-1 Personalised Mentorship</p>
                  </div>
                </div>

                <ul className="space-y-3.5 text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-400 shrink-0 mt-0.5" />
                    <span><strong>1-on-1 Individual Attention</strong> in the comfort of your home.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-400 shrink-0 mt-0.5" />
                    <span><strong>CBSE, State Board & ICSE</strong> curriculum aligned tutors.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-400 shrink-0 mt-0.5" />
                    <span><strong>Verified & Screened Tutors</strong> matched to your child's needs.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-400 shrink-0 mt-0.5" />
                    <span><strong>Flexible Timing & Progress Updates</strong> shared regularly.</span>
                  </li>
                </ul>

                <button
                  onClick={() => handleOpenModal()}
                  className="w-full h-12 rounded-xl bg-orange-500 text-black font-extrabold text-sm hover:bg-orange-400 transition-all flex items-center justify-center gap-2"
                >
                  Request Tutor Selection in Madurai →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRUST BAR — BOARDS SUPPORTED IN MADURAI */}
      <section className="border-y border-white/10 bg-zinc-950/70 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            Boards We Support in Madurai
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
            Personalised tuition support based on your child's class, subject and school curriculum.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            {[
              "CBSE Board",
              "Tamil Nadu State Board",
              "ICSE Board",
              "Matriculation",
              "Other School Boards",
            ].map((board) => (
              <div
                key={board}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-bold text-white shadow-sm hover:border-orange-500/40 transition-colors"
              >
                {board}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROGRAMS SECTION */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-14 max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            ACADEMIC SUBJECTS
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Tuition Programs in Madurai
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            "The subjects Madurai school students ask for most."
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programList.map((prog) => (
            <div
              key={prog.subject}
              className="rounded-3xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all duration-300 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-md border border-orange-500/20">
                    {prog.classes}
                  </span>
                  <span className="text-[11px] text-zinc-500 font-mono">1-to-1 Home Tuition</span>
                </div>

                <h3 className="text-xl font-extrabold text-white group-hover:text-orange-400 transition-colors">
                  {prog.subject}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed">{prog.desc}</p>

                <div className="pt-2 text-[11px] text-zinc-400 font-medium">
                  Supported Boards: <span className="text-zinc-200">{prog.boards}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-zinc-400 font-semibold">
                  Talk to us for current pricing
                </span>

                <button
                  onClick={() =>
                    openWhatsApp(
                      `Hi UpEd, I am looking for home tuition in Madurai for ${prog.subject} (${prog.classes}). Please share details.`
                    )
                  }
                  className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1"
                >
                  Ask about this program →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. MADURAI-SPECIFIC VALUE PROPOSITION */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950/60 border-y border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              LOCAL VALUE PROPOSITION
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Madurai Parents — Tuition That Fits Your Child
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Why families across Madurai choose UpEd for home tuition.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-black p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                <BookOpen size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Personalised Learning</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Not every child learns at the same pace. Lessons are tailored to your child's specific speed and understanding.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                <UserCheck size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Home Tuition Comfort</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Learn comfortably at home with individual attention, eliminating travel stress for both student and parents.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Board-Specific Support</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Custom alignment for CBSE, Tamil Nadu State Board, ICSE and other school board exam patterns.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                <Calendar size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Flexible Scheduling</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Coordinate class timings around school hours and family schedules for smooth learning routine.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Regular Progress Tracking</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Parents receive regular feedback and test score updates to clearly understand academic improvement.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Subject Specialists</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Tutors carefully selected based on subject depth, communication clarity, and teaching experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MADURAI AREAS SECTION */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12 max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            LOCALITIES SERVED
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Home Tuition Across Madurai
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            UpEd can help families looking for home tuition across Madurai and nearby residential areas.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-5xl mx-auto">
          {maduraiAreas.map((loc) => (
            <div
              key={loc}
              onClick={() => handleOpenModal()}
              className="group cursor-pointer rounded-xl border border-white/10 bg-zinc-950 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-300 hover:border-orange-500/40 hover:text-orange-400 transition-all flex items-center gap-2"
            >
              <MapPin size={13} className="text-orange-500/70 group-hover:text-orange-400" />
              <span>{loc}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-zinc-500 mt-6">
          * Personalized 1-to-1 home tuition is available for students living in these residential areas.
        </p>
      </section>

      {/* 8. STUDENT SUCCESS STORIES */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950/60 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Student Success Stories</h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
            Academic growth and confidence milestones achieved through dedicated mentorship.
          </p>

          <div className="max-w-xl mx-auto rounded-2xl border border-white/10 bg-black/60 p-8 text-center text-zinc-400 text-sm italic">
            "Real UpEd student stories will appear here."
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS / WHAT PARENTS LOOK FOR */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            PARENT PRIORITIES
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            What Parents Look For
          </h2>
          <p className="text-zinc-400 text-sm max-w-md mx-auto">
            Key pillars parents evaluate when choosing the right home tutor in Madurai.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 space-y-2 text-center">
            <div className="text-orange-500 font-extrabold text-lg">01</div>
            <h3 className="font-bold text-white text-base">Individual Attention</h3>
            <p className="text-xs text-zinc-400">Focused 1-to-1 guidance addressing specific weak areas.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 space-y-2 text-center">
            <div className="text-orange-500 font-extrabold text-lg">02</div>
            <h3 className="font-bold text-white text-base">Convenient Home Learning</h3>
            <p className="text-xs text-zinc-400">Safe, quiet home environment tailored for concentration.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 space-y-2 text-center">
            <div className="text-orange-500 font-extrabold text-lg">03</div>
            <h3 className="font-bold text-white text-base">Subject-Specific Support</h3>
            <p className="text-xs text-zinc-400">Targeted help for tough subjects like Maths, Science & Board exams.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 space-y-2 text-center">
            <div className="text-orange-500 font-extrabold text-lg">04</div>
            <h3 className="font-bold text-white text-base">Regular Communication</h3>
            <p className="text-xs text-zinc-400">Transparent updates keeping parents involved in academic progress.</p>
          </div>
        </div>

        <div className="mt-10 text-center text-xs text-zinc-400 italic">
          "Parent experiences will be added here."
        </div>
      </section>

      {/* 10. ASK EVA SECTION */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-zinc-950 to-black border-t border-white/10">
        <div className="max-w-5xl mx-auto rounded-[36px] border border-orange-500/30 bg-gradient-to-r from-orange-950/40 via-zinc-950 to-orange-950/40 p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold text-orange-300">
            <Sparkles size={14} className="text-orange-400" />
            INSTANT TUTOR MATCHING WITH ASKEVA
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Not Sure Which Tutor Your Child Needs?
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            "Ask AskEva. Tell us your child's class, subject and area — and start from there."
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => handleOpenModal()}
              className="w-full sm:w-auto h-14 rounded-2xl bg-orange-500 px-8 text-sm font-extrabold text-black hover:bg-orange-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/10"
            >
              <Sparkles size={18} />
              Ask AskEva
            </button>

            <button
              onClick={() => openWhatsApp("Hi UpEd, I need help selecting the right home tutor in Madurai.")}
              className="w-full sm:w-auto h-14 rounded-2xl border border-white/20 bg-white/5 px-8 text-sm font-bold text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} className="text-green-400" />
              WhatsApp UpEd
            </button>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA SECTION */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Looking for Home Tuition in Madurai?
          </h2>
          <p className="text-lg sm:text-xl text-orange-300 font-medium">
            "Class + Subject + Area sollunga. We'll help you take the next step."
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => openWhatsApp("Hi UpEd, I am looking for home tuition in Madurai.")}
            className="w-full sm:w-auto h-14 rounded-2xl bg-orange-500 px-8 text-base font-extrabold text-black hover:bg-orange-400 transition-all"
          >
            Talk to UpEd
          </button>

          <button
            onClick={() => openWhatsApp("Hi UpEd, I am looking for home tuition in Madurai.")}
            className="w-full sm:w-auto h-14 rounded-2xl border border-green-500/40 bg-green-500/10 px-8 text-base font-bold text-green-300 hover:bg-green-500/20 transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </button>

          <button
            onClick={() => handleOpenModal()}
            className="w-full sm:w-auto h-14 rounded-2xl border border-white/20 bg-white/5 px-8 text-base font-bold text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles size={18} className="text-orange-400" />
            Ask AskEva
          </button>
        </div>
      </section>

      {/* 12. FOOTER */}
      <Footer />

      {/* MOBILE STICKY BOTTOM TOOLBAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 border-t border-white/10 p-3 flex items-center gap-3 sm:hidden backdrop-blur-xl">
        <button
          onClick={() => openWhatsApp("Hi UpEd, I am looking for home tuition in Madurai.")}
          className="flex-1 h-12 rounded-xl bg-green-500 text-black font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg"
        >
          <MessageCircle size={16} />
          WhatsApp Us
        </button>
        <button
          onClick={() => handleOpenModal()}
          className="flex-1 h-12 rounded-xl bg-orange-500 text-black font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg"
        >
          <Sparkles size={16} />
          Ask AskEva
        </button>
      </div>

      {/* ASKEVA INTERACTIVE LEAD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-8 shadow-2xl space-y-6">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Sparkles size={14} />
                AskEva — Find My Tutor in Madurai
              </div>
              <h3 className="text-2xl font-black text-white">Tell Us Your Requirements</h3>
              <p className="text-xs text-zinc-400">
                Share your details below and our academic team in Madurai will contact you over WhatsApp.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1">Parent Name *</label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Enter parent name"
                  className="w-full h-12 rounded-xl border border-white/10 bg-black px-4 text-white text-sm outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1">WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit phone number"
                  className="w-full h-12 rounded-xl border border-white/10 bg-black px-4 text-white text-sm outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Student Class</label>
                  <select
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full h-12 rounded-xl border border-white/10 bg-black px-3 text-white text-sm outline-none focus:border-orange-500 cursor-pointer"
                  >
                    {Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`).map((cls) => (
                      <option key={cls} value={cls} className="bg-zinc-950">
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Madurai Area</label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Anna Nagar"
                    className="w-full h-12 rounded-xl border border-white/10 bg-black px-4 text-white text-sm outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1">Subjects Required</label>
                <input
                  type="text"
                  value={subjectsRequired}
                  onChange={(e) => setSubjectsRequired(e.target.value)}
                  placeholder="e.g. Maths, Science, English"
                  className="w-full h-12 rounded-xl border border-white/10 bg-black px-4 text-white text-sm outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-xl bg-orange-500 text-black font-black text-sm hover:bg-orange-400 disabled:opacity-50 transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? "Connecting to AskEva..." : "Find My Tutor via AskEva 🚀"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
