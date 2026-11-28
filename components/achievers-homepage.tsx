"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type FormEvent } from "react"
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion"
import {
  ArrowRight,
  ArrowUp,
  Atom,
  Award,
  BookCheck,
  BookOpen,
  Building2,
  Calculator,
  CalendarClock,
  ChartNoAxesCombined,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FlaskConical,
  GraduationCap,
  Home,
  Laptop,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  X,
} from "lucide-react"

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Classes", "classes"],
  ["Courses", "subjects"],
  ["Why Achievers", "why-us"],
  ["Gallery", "gallery"],
  ["Contact", "contact"],
] as const

const programs = [
  { icon: BookOpen, title: "School Tuition", text: "Classes 1st to 12th Standard." },
  { icon: ShieldCheck, title: "CBSE", text: "Structured coaching aligned with CBSE." },
  { icon: Building2, title: "Matriculation", text: "Subject-focused tuition." },
  { icon: Building2, title: "State Board", text: "Comprehensive support." },
  { icon: Settings, title: "Engineering Coaching", text: "Specialized coaching for Engineering." },
  { icon: GraduationCap, title: "Diploma Coaching", text: "Subject support for Diploma." },
]

const subjects = [
  { icon: Calculator, title: "Mathematics" },
  { icon: Atom, title: "Physics" },
  { icon: FlaskConical, title: "Chemistry" },
  { icon: Laptop, title: "Engineering Subjects" },
  { icon: Settings, title: "Diploma Subjects" },
  { hindi: true, title: "Hindi" },
]

const milestones = [
  { icon: Award, value: "98%", label: "Board & University Pass Success" },
  { icon: Users, value: "1,200+", label: "Students Mentored Across Grades" },
  { icon: Target, value: "1 : 12", label: "Focused Small-Batch Attention" },
  { icon: BookCheck, value: "15+ Yrs", label: "Experienced Academic Guidance" },
]

const advantages = [
  { icon: Users, title: "Experienced Faculty", text: "Learn from experts." },
  { icon: Star, title: "Personal Attention", text: "Focused support." },
  { icon: Lightbulb, title: "Concept-Based Learning", text: "Understand better." },
  { icon: Trophy, title: "Exam Preparation", text: "Score higher." },
  { icon: Laptop, title: "Flexible Learning", text: "Online & Offline." },
  { icon: Target, title: "Student-Focused Approach", text: "Your success is our goal." },
]

const studySupportFeatures = [
  {
    icon: ClipboardCheck,
    title: "Weekly Concept Tests",
    text: "Topic-wise assessments every week to track retention and build exam speed.",
  },
  {
    icon: Sparkles,
    title: "Doubt-Clearing Clinics",
    text: "Dedicated one-on-one time so no student moves forward with unanswered questions.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Parent Progress Updates",
    text: "Regular feedback on attendance, test scores, and areas for improvement.",
  },
  {
    icon: Trophy,
    title: "Board Paper Mastery",
    text: "Step-by-step practice with previous board and university question papers.",
  },
]

const testimonials = [
  {
    name: "Priya Sharma",
    initials: "PS",
    quote: "“Excellent coaching with individual attention. My child's performance has improved a lot!”",
  },
  {
    name: "Rajesh Kumar",
    initials: "RK",
    quote: "“Highly recommended for concept clarity and regular practice.”",
  },
  {
    name: "Meena R",
    initials: "MR",
    quote: "“A great place for quality education and personal care.”",
  },
  {
    name: "Karthik Subramanian",
    initials: "KS",
    quote: "“Structured board exam preparation and weekly tests helped my son score 96% in Class 10 Maths.”",
  },
  {
    name: "Anitha Venkat",
    initials: "AV",
    quote: "“Supportive teachers who patiently clear every doubt until the student is confident.”",
  },
  {
    name: "Vigneshwar M",
    initials: "VM",
    quote: "“The diploma and engineering subject coaching made difficult core papers easy to understand.”",
  },
]

const learningSteps = [
  { icon: BookOpen, title: "Build understanding", text: "Start with clear explanations and strong subject fundamentals." },
  { icon: Lightbulb, title: "Ask and explore", text: "Make space for questions and work through tricky ideas together." },
  { icon: Target, title: "Practice with purpose", text: "Use regular practice to strengthen learning and spot what needs attention." },
  { icon: ChartNoAxesCombined, title: "Grow in confidence", text: "Keep learning goals in focus as students prepare for their next steps." },
]

const learningOptions = [
  { icon: Building2, title: "At our centre", text: "Join in-person tuition at our Valasaravakkam learning centre." },
  { icon: Home, title: "Home tuition", text: "Get academic support in the familiar setting of home." },
  { icon: Laptop, title: "Online learning", text: "Connect remotely for flexible, guided tuition." },
]

const faqs = [
  {
    question: "Which classes and boards do you support?",
    answer: "School tuition is available for Classes 1 to 12, with dedicated batches for CBSE, Matriculation and State Board.",
  },
  {
    question: "What subjects can students study?",
    answer: "Subject support includes Mathematics, Physics, Chemistry, Hindi, Engineering subjects and Diploma subjects.",
  },
  {
    question: "Are online and home tuition available?",
    answer: "Yes. In addition to our Valasaravakkam centre classes, both online and home tuition options are available.",
  },
  {
    question: "How can I ask about admissions and batch timings?",
    answer: "Submit the enquiry form above, call 98404 92934 or 90030 88492, or email achieverstuitioncentre2025@gmail.com.",
  },
]

const gallery = [
  { src: "/gallery-classroom.jpg", alt: "Bright classroom desks and learning setup" },
  { src: "/classroom-learning.png", alt: "Students learning together in a bright classroom" },
  { src: "/teacher-guidance.png", alt: "Teacher guiding students through a lesson" },
  { src: "/hero-classroom.png", alt: "Students writing and studying together" },
  { src: "/gallery-books.jpg", alt: "Academic textbooks and study notebooks" },
]

/**
 * Safe scroll-triggered subtle lift animation.
 * Always keeps opacity at 1 so no content is ever hidden on SSR or slow hydration.
 */
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"idle" | "pending" | "visible">("idle")

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) {
      setState("visible")
      return
    }
    setState("pending")
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("visible")
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stateClass =
    state === "pending" ? "reveal-pending" : state === "visible" ? "reveal-visible" : ""

  return (
    <div
      ref={ref}
      className={`reveal-item ${stateClass} ${className}`.trim()}
      style={delay > 0 ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}

function WaveDivider({
  bg = "#ffffff",
  fill = "#f5f8fd",
  flip = false,
}: {
  bg?: string
  fill?: string
  flip?: boolean
}) {
  return (
    <div className="wave-divider" style={{ backgroundColor: bg }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path
          d="M0,24 C240,56 480,0 720,26 C960,52 1200,10 1440,30 L1440,56 L0,56 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}

function Brand({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <a href="#home" className={`brand brand-${variant}`} aria-label="Achievers Tuition Centre home">
      <span className="brand-logo-wrap">
        <Image
          src="/logo.jpg"
          alt="Achievers Tuition Centre"
          width={180}
          height={64}
          className="brand-logo-img"
          priority={variant === "light"}
        />
      </span>
    </a>
  )
}

function SectionTitle({ children, lined = false }: { children: React.ReactNode; lined?: boolean }) {
  return (
    <Reveal className={lined ? "section-title-lined" : "section-title"}>
      <h2>{children}</h2>
      {!lined && <span />}
    </Reveal>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const prefersReducedMotion = useReducedMotion()
  if (prefersReducedMotion) return null
  return <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: progress }} />
}

export default function AchieversHomepage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState("home")
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    program: "School Tuition (Classes 1–12)",
    board: "CBSE",
    mode: "At our Valasaravakkam Centre",
  })

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => testimonials[(testimonialIndex + offset) % testimonials.length]
  )

  function buildWhatsAppUrl() {
    const lines = [
      "Hello Achievers Tuition Centre,",
      "I would like to enquire about admission:",
      `• Name: ${formState.name || "Not provided"}`,
      `• Phone: ${formState.phone || "Not provided"}`,
      `• Program: ${formState.program}`,
      `• Board / Stream: ${formState.board}`,
      `• Learning Mode: ${formState.mode}`,
    ]
    return `https://wa.me/919840492934?text=${encodeURIComponent(lines.join("\n"))}`
  }

  function handleEnquirySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const whatsappUrl = buildWhatsAppUrl()
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
    setSubmitted(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />

      <header className="site-header">
        <div className="header-inner">
          <Brand variant="light" />
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {links.map(([label, id]) => (
              <a
                className={activeNav === id ? "active" : ""}
                key={id}
                href={`#${id}`}
                onClick={() => {
                  setActiveNav(id)
                  setMenuOpen(false)
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#enquiry">
            Enquire Now <ArrowRight />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-bg-wrap" aria-hidden="true">
            <Image
              src="/achievers-hero-desktop-with-children.png"
              alt=""
              fill
              priority
              loading="eager"
              sizes="100vw"
              className="hero-bg-desktop"
            />
            <Image
              src="/achievers-hero-mobile-with-children.png"
              alt=""
              fill
              priority
              loading="eager"
              sizes="100vw"
              className="hero-bg-mobile"
            />
            <div className="hero-scrim" />
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <span className="admissions-pill">
                ADMISSIONS OPEN <i /> 2025–2026
              </span>
              <h1>
                Build Strong Foundations.
                <br />
                <em>Achieve Bigger Dreams.</em>
              </h1>
              <p className="hero-description">
                Expert coaching for school students, board examinations, engineering and diploma students — with personal
                attention and concept-focused teaching.
              </p>
              <div className="hero-checks">
                <span>
                  <Check /> CBSE · Matriculation · State Board
                </span>
                <span>
                  <Check /> Classes 1 to 12
                </span>
                <span>
                  <Check /> Online &amp; Offline Learning
                </span>
              </div>
              <div className="hero-actions">
                <a className="button button-yellow" href="#classes">
                  Explore Our Classes <ArrowRight />
                </a>
                <a className="button button-outline" href="#enquiry">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Bar */}
        <section className="highlights-band" aria-label="Learning highlights">
          <div className="section-wrap highlights">
            {[
              { icon: GraduationCap, text: "Classes 1–12" },
              { icon: BookOpen, text: "CBSE, Matric & State Board" },
              { icon: Trophy, text: "Experienced Teachers" },
              { icon: Laptop, text: "Online & Home Tuition" },
            ].map(({ icon: Icon, text }, i) => (
              <div className="highlight-item" key={text}>
                <Icon />
                <span>{text}</span>
                {i < 3 && <i className="highlight-divider" />}
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="about-band" id="about">
          <div className="section-wrap about">
            <Reveal className="about-photo">
              <Image
                src="/teacher-guidance.png"
                alt="An Indian teacher guiding two students in a classroom"
                fill
                sizes="(max-width: 767px) 100vw, 38vw"
              />
              <span className="about-corner" />
            </Reveal>
            <div className="about-content">
              <h2>
                Helping Students
                <br />
                <span>Achieve Their Full Potential</span>
              </h2>
              <h3>Personalized guidance. Strong concepts. Confident learners.</h3>
              <p>
                At Achievers Tuition Centre, we believe every student can succeed with the right guidance, consistent
                practice, and individual attention. We support students with structured learning and subject-focused
                coaching to help them grow academically and confidently.
              </p>
              <a className="button button-yellow about-cta" href="#approach">
                Learn More About Us <ArrowRight />
              </a>
            </div>
            <div className="about-benefits">
              {[
                { icon: Users, title: "Individual Attention", text: "Personalized care for every student." },
                { icon: Trophy, title: "Strong Fundamentals", text: "Build a solid academic base." },
                { icon: Star, title: "Practice-Based Learning", text: "Learn, practice and excel." },
                { icon: ChartNoAxesCombined, title: "Student Confidence", text: "Achieve more with confidence." },
              ].map(({ icon: Icon, title, text }) => (
                <div className="benefit" key={title}>
                  <span>
                    <Icon />
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider bg="#ffffff" fill="#f5f8fd" />

        {/* Education for Every Stage of Your Journey */}
        <section className="classes-section" id="classes">
          <div className="section-wrap">
            <SectionTitle lined>Education for Every Stage of Your Journey</SectionTitle>
            <div className="program-grid">
              {programs.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.04}>
                  <a className="program-card" href="#enquiry">
                    <Icon className="program-icon" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className="card-link">
                      Explore <ArrowRight />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider bg="#f5f8fd" fill="#edf4ff" flip />

        {/* Master the Subjects That Matter */}
        <section className="subjects-section" id="subjects">
          <div className="subjects-inner section-wrap">
            <div className="subjects-intro">
              <h2>
                Master the Subjects
                <br />
                That Matter
              </h2>
              <p>Concept-focused coaching for better results.</p>
              <a className="button button-yellow subject-cta" href="#enquiry">
                View All Subjects <ArrowRight />
              </a>
            </div>
            <div className="subject-grid">
              {subjects.map(({ icon: Icon, title, hindi }, i) => (
                <Reveal key={title} delay={i * 0.04}>
                  <div className="subject-card">
                    {hindi ? (
                      <span className="subject-hindi-mark" lang="hi">
                        हिन्दी
                      </span>
                    ) : (
                      <span className="subject-icon">{Icon && <Icon />}</span>
                    )}
                    <h3>{hindi ? "Hindi" : title}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Academic Results & Milestones */}
        <section className="stats-band" aria-label="Academic milestones">
          <div className="section-wrap stats-grid">
            {milestones.map(({ icon: Icon, value, label }, i) => (
              <Reveal key={label} delay={i * 0.05}>
                <div className="stat-card">
                  <span className="stat-icon">
                    <Icon />
                  </span>
                  <div>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Why Students Choose Achievers */}
        <section className="why-section" id="why-us">
          <div className="section-wrap">
            <SectionTitle lined>Why Students Choose Achievers</SectionTitle>
            <div className="why-grid">
              {advantages.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.04}>
                  <article className="why-card">
                    <span className="why-icon">
                      <Icon />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider bg="#ffffff" fill="#f5f8fd" />

        {/* Study Support & Exam Mastery */}
        <section className="study-support-section" id="study-support">
          <div className="section-wrap study-support-layout">
            <div className="study-support-copy">
              <span className="eyebrow">STRUCTURED MENTORSHIP</span>
              <h2>Consistent Practice &amp; Board Exam Readiness</h2>
              <p>
                Beyond daily classes, we reinforce every concept with weekly evaluations, dedicated doubt-clearing
                sessions, and regular parent updates so students stay ahead all year.
              </p>
              <div className="support-grid">
                {studySupportFeatures.map(({ icon: Icon, title, text }, i) => (
                  <Reveal key={title} delay={i * 0.05}>
                    <article className="support-card">
                      <div className="support-card-head">
                        <span className="support-card-icon">
                          <Icon />
                        </span>
                        <h3>{title}</h3>
                      </div>
                      <p>{text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="study-support-visual" delay={0.08}>
              <div className="study-photo-frame">
                <Image
                  src="/classroom-learning.png"
                  alt="Students practicing concepts together in classroom"
                  fill
                  sizes="(max-width: 767px) 100vw, 45vw"
                />
              </div>
              <div className="study-badge-float">
                <GraduationCap />
                <div>
                  <strong>Board &amp; Diploma Focus</strong>
                  <span>Guided revision &amp; mock exams</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <WaveDivider bg="#f5f8fd" fill="#ffffff" flip />

        {/* Trusted by Students & Parents (Testimonials) */}
        <section className="testimonials" id="testimonials">
          <div className="section-wrap">
            <SectionTitle lined>Trusted by Students &amp; Parents</SectionTitle>
            <div className="testimonial-row">
              <button
                type="button"
                className="slider-arrow"
                aria-label="Previous testimonials"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                }
              >
                <ChevronLeft />
              </button>
              <div className="testimonial-grid">
                {visibleTestimonials.map((review) => (
                  <article className="testimonial-card" key={review.name}>
                    <div className="reviewer-photo" aria-hidden="true">
                      {review.initials}
                    </div>
                    <div className="review-copy">
                      <p>{review.quote}</p>
                      <div className="review-meta">
                        <h3>– {review.name}</h3>
                        <span className="stars" aria-label="5 out of 5 stars">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star key={s} />
                          ))}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <button
                type="button"
                className="slider-arrow"
                aria-label="Next testimonials"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </section>

        {/* Explore Our Learning Environment */}
        <section className="gallery-section" id="gallery">
          <div className="section-wrap">
            <SectionTitle lined>Explore Our Learning Environment</SectionTitle>
            <div className="gallery-grid">
              {gallery.map((item, i) => (
                <Reveal key={item.src} delay={i * 0.04}>
                  <button
                    type="button"
                    className="gallery-item"
                    aria-label={`View image: ${item.alt}`}
                    onClick={() => setLightbox(i)}
                  >
                    <Image src={item.src} alt={item.alt} fill sizes="(max-width: 767px) 48vw, 20vw" />
                    <span className="gallery-overlay">
                      <ArrowRight />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider bg="#ffffff" fill="#f5f8fd" />

        {/* A Thoughtful Approach to Learning */}
        <section className="approach-section" id="approach">
          <div className="section-wrap">
            <SectionTitle>A Thoughtful Approach to Learning</SectionTitle>
            <p className="section-lead">A steady cycle of understanding, practice and encouragement.</p>
            <div className="approach-grid">
              {learningSteps.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.05}>
                  <article className="approach-card">
                    <span className="approach-number">0{i + 1}</span>
                    <span className="approach-icon">
                      <Icon />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider bg="#ffffff" fill="#06163f" flip />

        {/* Choose a Learning Format That Works for You */}
        <section className="learning-options-section" id="learning-options">
          <div className="section-wrap">
            <div className="options-heading">
              <div>
                <span className="eyebrow">FLEXIBLE LEARNING</span>
                <SectionTitle>Choose a Learning Format That Works for You</SectionTitle>
              </div>
              <a className="button button-yellow" href="#enquiry">
                Ask About Tuition <ArrowRight />
              </a>
            </div>
            <div className="options-grid">
              {learningOptions.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.05}>
                  <article className="option-card">
                    <span className="option-icon">
                      <Icon />
                    </span>
                    <span className="option-index">0{i + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <a href="#enquiry" aria-label={`Enquire about ${title}`}>
                      Enquire <ArrowRight />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider bg="#06163f" fill="#ffffff" />

        {/* Quick Admission Enquiry & Batch Timings */}
        <section className="enquiry-section" id="enquiry">
          <div className="section-wrap enquiry-layout">
            <div className="enquiry-info">
              <div>
                <span className="eyebrow">ADMISSIONS &amp; TIMINGS</span>
                <h2>Start Your Academic Journey With Us</h2>
                <p>
                  Small-group batches in Valasaravakkam, one-on-one home tuition, and live online sessions designed
                  around school and college schedules.
                </p>
                <div className="batch-cards">
                  <div className="batch-card">
                    <strong>
                      <Clock /> Evening Batches
                    </strong>
                    <span>Mon – Sat: 4:00 PM to 8:30 PM for School, Board &amp; Diploma students.</span>
                  </div>
                  <div className="batch-card">
                    <strong>
                      <CalendarClock /> Weekend &amp; Tests
                    </strong>
                    <span>Weekly concept assessments, doubt-clearing &amp; board revision series.</span>
                  </div>
                </div>
              </div>
              <div className="enquiry-direct">
                <a href="tel:+919840492934">
                  <Phone /> +91 98404 92934
                </a>
                <a href="tel:+919003088492">
                  <Phone /> +91 90030 88492
                </a>
                <a href="https://wa.me/919840492934" target="_blank" rel="noreferrer">
                  <MessageCircle /> WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="enquiry-form-card">
              <h3>Book a Free Academic Consultation</h3>
              <p>Share your student&apos;s class and board details — our faculty will call you back shortly.</p>
              {submitted ? (
                <div className="form-success" role="status">
                  <h4>Opening WhatsApp with Your Enquiry!</h4>
                  <p>
                    Thank you, {formState.name || "Parent/Student"}. Your details for{" "}
                    <strong>{formState.program}</strong> ({formState.board} · {formState.mode}) are ready to send on
                    WhatsApp to <strong>+91 98404 92934</strong>.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <a
                      className="button button-yellow"
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle /> Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="button"
                      style={{ background: "#fff", borderColor: "#b7dfb9", color: "#165b21" }}
                      onClick={() => setSubmitted(false)}
                    >
                      Edit / New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
                  <div className="form-field">
                    <label htmlFor="student-name">Student / Parent Name</label>
                    <input
                      id="student-name"
                      type="text"
                      required
                      placeholder="Enter full name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone-number">Phone / WhatsApp Number</label>
                    <input
                      id="phone-number"
                      type="tel"
                      required
                      placeholder="e.g. 98404 92934"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="program-select">Program / Class</label>
                    <select
                      id="program-select"
                      value={formState.program}
                      onChange={(e) => setFormState({ ...formState, program: e.target.value })}
                    >
                      <option>School Tuition (Classes 1–12)</option>
                      <option>Board Exam Coaching (10th / 12th)</option>
                      <option>Engineering Coaching</option>
                      <option>Diploma Coaching</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="board-select">Board / Stream</label>
                    <select
                      id="board-select"
                      value={formState.board}
                      onChange={(e) => setFormState({ ...formState, board: e.target.value })}
                    >
                      <option>CBSE</option>
                      <option>Matriculation</option>
                      <option>State Board</option>
                      <option>Engineering / Diploma</option>
                    </select>
                  </div>
                  <div className="form-field form-field-full">
                    <label htmlFor="learning-mode">Preferred Learning Mode</label>
                    <select
                      id="learning-mode"
                      value={formState.mode}
                      onChange={(e) => setFormState({ ...formState, mode: e.target.value })}
                    >
                      <option>At our Valasaravakkam Centre</option>
                      <option>Home Tuition</option>
                      <option>Online Live Tuition</option>
                    </select>
                  </div>
                  <div className="form-submit-row">
                    <button type="submit" className="button button-yellow">
                      <MessageCircle /> Send Enquiry via WhatsApp <ArrowRight />
                    </button>
                    <a className="card-link" href="tel:+919840492934">
                      Or Call 98404 92934 <ArrowRight />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Google Map Location */}
        <section className="map-section" id="location">
          <div className="section-wrap">
            <Reveal className="map-card">
              <div className="map-card-header">
                <div className="map-card-title">
                  <span>
                    <MapPin />
                  </span>
                  <div>
                    <h3>Visit Achievers Tuition Centre</h3>
                    <p>Plot No. 6, Murali Krishna Main Road, Valasaravakkam, Chennai – 600087</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <a
                    className="button button-yellow"
                    style={{ height: "38px", padding: "0 18px" }}
                    href="https://maps.google.com/?q=13.04853,80.179361"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps <ArrowRight />
                  </a>
                  <a
                    className="button button-outline"
                    style={{ height: "38px", padding: "0 18px" }}
                    href="https://wa.me/919840492934?text=Hello%20Achievers%20Tuition%20Centre%2C%20I%20would%20like%20directions%20and%20admission%20details."
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle /> WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="map-frame-wrap">
                <iframe
                  title="Achievers Tuition Centre Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d405.50740218492206!2d80.179361!3d13.04853!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDAyJzU0LjYiTiA4MMKwMTAnNDUuMyJF!5e1!3m2!1sen!2sus!4v1795863474905!5m2!1sen!2sus"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <WaveDivider bg="#ffffff" fill="#f5f8fd" flip />

        {/* FAQs */}
        <section className="faq-section" id="faqs">
          <div className="section-wrap faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">GOOD TO KNOW</span>
              <h2>Questions About Tuition?</h2>
              <p>Find a quick answer or speak with our team about the right learning option.</p>
              <a className="button button-yellow" href="tel:+919840492934">
                <Phone /> Call 98404 92934
              </a>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, i) => (
                <Reveal key={question} delay={i * 0.04}>
                  <details className="faq-item">
                    <summary>
                      {question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Admissions Open 2025-2026 Banner */}
        <section className="admission-banner">
          <div className="admission-inner">
            <div className="admission-illustration" aria-hidden="true">
              <svg width="108" height="84" viewBox="0 0 108 84" fill="none">
                <rect x="20" y="54" width="66" height="12" rx="3" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
                <rect x="24" y="42" width="58" height="12" rx="3" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                <rect x="22" y="31" width="62" height="11" rx="3" fill="#16a34a" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M53 6L84 18L53 30L22 18L53 6Z" fill="#0f2759" stroke="#ffffff" strokeWidth="1.5" />
                <path
                  d="M34 23V32C34 36 42.5 39 53 39C63.5 39 72 36 72 32V23"
                  fill="#102d73"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <path d="M77 21V34" stroke="#ffdf00" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="77" cy="35" r="2.8" fill="#ffdf00" />
              </svg>
            </div>
            <div className="admission-title">
              <h2>ADMISSIONS OPEN</h2>
              <span>2025–2026</span>
            </div>
            <ul className="admission-list">
              <li>
                <Check /> Nursery &amp; Primary Education
              </li>
              <li>
                <Check /> CBSE and State Board
              </li>
              <li>
                <Check /> Experienced &amp; Passionate Teachers
              </li>
              <li>
                <Check /> Diploma &amp; Engineering Coaching
              </li>
            </ul>
            <a className="call-now" href="tel:+919840492934">
              <Phone />
              <span>
                Call Now
                <strong>9840492934</strong>
              </span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand variant="dark" />
            <p>Guiding students to learn, grow and excel.</p>
            <span className="footer-motto">
              Learn <i /> Grow <i /> Excel
            </span>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            {[
              ["Home", "home"],
              ["About", "about"],
              ["Classes", "classes"],
              ["Courses", "subjects"],
              ["Gallery", "gallery"],
              ["Contact", "enquiry"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h3>Academic Programs</h3>
            {["School Tuition", "CBSE", "Matriculation", "State Board", "Engineering", "Diploma"].map((label) => (
              <a key={label} href="#classes">
                {label}
              </a>
            ))}
          </div>
          <div className="footer-col footer-contact">
            <h3>Contact</h3>
            <p>
              <MapPin />
              Plot No. 6, Murali Krishna Main Road,
              <br />
              Valasaravakkam, Chennai – 600087
            </p>
            <a href="tel:+919840492934">
              <Phone /> +91 98404 92934 / 90030 88492
            </a>
            <a href="mailto:achieverstuitioncentre2025@gmail.com">
              <Mail /> achieverstuitioncentre2025@gmail.com
            </a>
          </div>
          <div className="footer-col">
            <h3>Follow Us</h3>
            <div className="footer-social-links">
              <a href="#contact" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a href="#contact" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81zM10 15.1V8.9L15.2 12 10 15.1z" />
                </svg>
              </a>
              <a href="https://wa.me/919840492934" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Achievers Tuition Centre. All Rights Reserved.</span>
          <div>
            <a href="mailto:achieverstuitioncentre2025@gmail.com?subject=Privacy%20Policy">Privacy Policy</a>
            <a href="mailto:achieverstuitioncentre2025@gmail.com?subject=Terms%20and%20Conditions">
              Terms &amp; Conditions
            </a>
            <a href="#home">
              Back to Top <ArrowUp />
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setLightbox(null)}>
              <X />
            </button>
            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation()
                setLightbox((lightbox + gallery.length - 1) % gallery.length)
              }}
            >
              <ChevronLeft />
            </button>
            <div className="lightbox-image" onClick={(e) => e.stopPropagation()}>
              <Image src={gallery[lightbox].src} alt={gallery[lightbox].alt} fill sizes="90vw" />
            </div>
            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation()
                setLightbox((lightbox + 1) % gallery.length)
              }}
            >
              <ChevronRight />
            </button>
            <p>{gallery[lightbox].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <a
        className="whatsapp-float"
        href="https://wa.me/919840492934?text=Hello%20Achievers%20Tuition%20Centre%2C%20I%20would%20like%20to%20enquire%20about%20admissions."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Achievers Tuition Centre on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.58 14.95L2 22l5.2-1.36A9.94 9.94 0 1 0 12.04 2zm5.8 14.08c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38h.59c.19 0 .44-.07.69.53.25.61.86 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.38-.45.51-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.13.08.73-.17 1.43z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </MotionConfig>
  )
}
