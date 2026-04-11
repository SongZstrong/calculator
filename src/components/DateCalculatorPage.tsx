"use client";

import Link from "next/link";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface DateCalculatorPageProps {
  faqItems: FAQItem[];
}

interface DateTimeCardProps {
  title: string;
  description: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  daysInMonth: number;
  onYearChange: (value: number) => void;
  onMonthChange: (value: number) => void;
  onDayChange: (value: number) => void;
  onHourChange: (value: number) => void;
  onMinuteChange: (value: number) => void;
  onSecondChange: (value: number) => void;
}

function getDuration(start: Date, end: Date) {
  const duration = {
    years: 0,
    months: 0,
    weeks: 0,
    days: 0,
    weekdays: 0,
    weekends: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  };

  const diffMs = end.getTime() - start.getTime();
  if (diffMs < 0) return duration;

  const diffSec = Math.floor(diffMs / 1000);
  duration.seconds = diffSec;
  duration.minutes = Math.floor(diffSec / 60);
  duration.hours = Math.floor(diffSec / 3600);
  duration.days = Math.floor(diffSec / 86400);
  duration.weeks = Math.floor(diffSec / (86400 * 7));

  const startY = start.getFullYear();
  const startM = start.getMonth();
  const endY = end.getFullYear();
  const endM = end.getMonth();
  duration.years =
    endY - startY - (endM < startM || (endM === startM && end.getDate() < start.getDate()) ? 1 : 0);
  duration.months = (endY - startY) * 12 + (endM - startM) - (end.getDate() < start.getDate() ? 1 : 0);

  let weekdays = 0;
  let weekends = 0;
  const d = new Date(start);
  while (d <= end) {
    if (d.getDay() === 0 || d.getDay() === 6) weekends++;
    else weekdays++;
    d.setDate(d.getDate() + 1);
  }
  duration.weekdays = weekdays;
  duration.weekends = weekends;

  return duration;
}

function getPreciseDiff(start: Date, end: Date): PreciseDiff {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  let hours = end.getHours() - start.getHours();
  let minutes = end.getMinutes() - start.getMinutes();
  let seconds = end.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }
  if (minutes < 0) {
    minutes += 60;
    hours--;
  }
  if (hours < 0) {
    hours += 24;
    days--;
  }
  if (days < 0) {
    const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }
  if (months < 0) {
    months += 12;
    years--;
  }

  return { years, months, days, hours, minutes, seconds };
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_RANGE = Array.from({ length: 101 }, (_, i) => CURRENT_YEAR - 50 + i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i);
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);
const SECONDS = Array.from({ length: 60 }, (_, i) => i);

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "#date-workspace", label: "Date Calculator" },
  { href: "/blog", label: "Blog" },
  { href: "#date-faq", label: "FAQ" },
];

const FOOTER_LINK_GROUPS = [
  {
    title: "Calculators",
    links: [
      { href: "/", label: "Home Workspace" },
      { href: "/date-calculate", label: "Date Calculator" },
      { href: "/blog/date-difference-guide", label: "Date Difference Guide" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Articles & Guides" },
      { href: "/faq", label: "FAQ" },
      { href: "/about", label: "About" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

type Duration = {
  years: number;
  months: number;
  weeks: number;
  days: number;
  weekdays: number;
  weekends: number;
  hours: number;
  minutes: number;
  seconds: number;
  precise?: PreciseDiff;
};

type PreciseDiff = {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type ResultKey = Exclude<keyof Duration, "precise">;

const RESULT_ITEMS: Array<{
  key: ResultKey;
  label: string;
  format?: (value: number) => string;
}> = [
  { key: "years", label: "Full years" },
  { key: "months", label: "Full months" },
  { key: "weeks", label: "Full weeks" },
  { key: "days", label: "Full days" },
  { key: "weekdays", label: "Weekdays" },
  { key: "weekends", label: "Weekends" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes", format: (value) => value.toLocaleString() },
  { key: "seconds", label: "Seconds", format: (value) => value.toLocaleString() },
];

export default function DateCalculatorPage({ faqItems }: DateCalculatorPageProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [startYear, setStartYear] = useState(CURRENT_YEAR);
  const [startMonth, setStartMonth] = useState(0);
  const [startDay, setStartDay] = useState(1);
  const [startHour, setStartHour] = useState(0);
  const [startMinute, setStartMinute] = useState(0);
  const [startSecond, setStartSecond] = useState(0);
  const [endYear, setEndYear] = useState(CURRENT_YEAR);
  const [endMonth, setEndMonth] = useState(0);
  const [endDay, setEndDay] = useState(1);
  const [endHour, setEndHour] = useState(0);
  const [endMinute, setEndMinute] = useState(0);
  const [endSecond, setEndSecond] = useState(0);
  const [result, setResult] = useState<Duration | null>(null);
  const [error, setError] = useState("");

  const startDays = getDaysInMonth(startYear, startMonth);
  const endDays = getDaysInMonth(endYear, endMonth);

  const handleCalculate = () => {
    setError("");
    setResult(null);

    const startDate = new Date(startYear, startMonth, startDay, startHour, startMinute, startSecond);
    const endDate = new Date(endYear, endMonth, endDay, endHour, endMinute, endSecond);

    if (endDate < startDate) {
      setError("End date and time must be after the start date and time.");
      return;
    }

    setResult({
      ...getDuration(startDate, endDate),
      precise: getPreciseDiff(startDate, endDate),
    });
  };

  const closeMobileNav = () => setMobileNavOpen(false);
  const preciseOutput = formatPreciseDiffOutput(result?.precise);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="logo">
                <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                  <line x1="8" y1="6" x2="16" y2="6"></line>
                  <line x1="8" y1="10" x2="16" y2="10"></line>
                  <line x1="8" y1="14" x2="16" y2="14"></line>
                  <line x1="8" y1="18" x2="12" y2="18"></line>
                </svg>
                <span className="logo-text">calculatewell.com</span>
              </div>
              <div className="privacy-badge">
                <svg className="shield-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <span className="privacy-text">Privacy-First</span>
              </div>
            </div>

            <nav className="nav-desktop">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${item.label === "Date Calculator" ? "blog-nav-active" : ""}`}
                  onClick={closeMobileNav}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className={`nav-mobile ${mobileNavOpen ? "active" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link-mobile" onClick={closeMobileNav}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <section className="hero blog-hero blog-article-hero">
        <div className="container">
          <div className="hero-content blog-hero-content">
            <div className="hero-badge">
              <svg className="sparkles-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"></path>
                <path d="M19 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"></path>
              </svg>
              <span>Date math, aligned with the main calculator style</span>
            </div>

            <p className="blog-article-eyebrow">Timeline planning / countdowns / date differences</p>
            <h1 className="hero-title">
              Date Differences,
              <span className="highlight"> In One Clear View</span>
            </h1>
            <p className="hero-description">
              Compare two moments and instantly break the span into years, months, weeks, days, weekdays, weekends,
              hours, minutes, and seconds without leaving the calculatewell.com visual language.
            </p>

            <div className="blog-hero-actions">
              <a href="#date-workspace" className="blog-action primary">
                Open Date Workspace
              </a>
              <Link href="/blog/date-difference-guide" className="blog-action secondary">
                Read the Date Guide
              </Link>
            </div>

            <div className="blog-metrics">
              <div className="blog-metric">
                <strong>Years to Seconds</strong>
                <span>One pass across every major time unit</span>
              </div>
              <div className="blog-metric">
                <strong>Weekdays + Weekends</strong>
                <span>Useful for scheduling and business-day planning</span>
              </div>
              <div className="blog-metric">
                <strong>No Signup</strong>
                <span>Runs instantly in the browser like the main tools</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="date-workspace" className="articles-section blog-article-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Date Workspace</h2>
            <p className="section-description">
              Pick a start moment and an end moment, then calculate the exact span with the same card-based layout used
              across the main calculator experience.
            </p>
          </div>

          <div className="blog-article-shell">
            <div className="blog-article-main">
              <div className="blog-article-card">
                <div className="matrix-grid date-workspace-grid">
                  <DateTimeCard
                    title="Start Date & Time"
                    description="Set the point you want to count from."
                    year={startYear}
                    month={startMonth}
                    day={startDay}
                    hour={startHour}
                    minute={startMinute}
                    second={startSecond}
                    daysInMonth={startDays}
                    onYearChange={setStartYear}
                    onMonthChange={setStartMonth}
                    onDayChange={setStartDay}
                    onHourChange={setStartHour}
                    onMinuteChange={setStartMinute}
                    onSecondChange={setStartSecond}
                  />
                  <DateTimeCard
                    title="End Date & Time"
                    description="Set the point you want to count to."
                    year={endYear}
                    month={endMonth}
                    day={endDay}
                    hour={endHour}
                    minute={endMinute}
                    second={endSecond}
                    daysInMonth={endDays}
                    onYearChange={setEndYear}
                    onMonthChange={setEndMonth}
                    onDayChange={setEndDay}
                    onHourChange={setEndHour}
                    onMinuteChange={setEndMinute}
                    onSecondChange={setEndSecond}
                  />
                </div>

                <div className="date-action-row">
                  <button type="button" className="blog-action primary date-calc-button" onClick={handleCalculate}>
                    Calculate Span
                  </button>
                  <p className="date-helper-copy">
                    Tip: set today as the start date and an event date as the end date for a quick countdown.
                  </p>
                </div>

                {error ? <div className="date-error">{error}</div> : null}

                <div className="results-card date-results-highlight">
                  <div className="result-row main">
                    <span className="result-label main">Precise span</span>
                    <span className="result-value main date-precise-output">
                      {result ? preciseOutput : "Run a calculation to see the exact breakdown."}
                    </span>
                  </div>

                  <div className="result-divider"></div>

                  <div className="date-summary-grid">
                    {RESULT_ITEMS.map((item) => {
                      const value = result ? result[item.key] : 0;
                      return (
                        <div className="date-summary-item" key={item.key}>
                          <span className="date-summary-label">{item.label}</span>
                          <strong className="date-summary-value">
                            {item.format ? item.format(value) : value}
                          </strong>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <aside className="blog-article-sidebar">
              <div className="scenario-card">
                <h3 className="scenario-title">What this page helps with</h3>
                <div className="date-note-list">
                  <div className="date-note">Project timelines with both calendar days and weekday counts.</div>
                  <div className="date-note">Travel planning when you need exact trip duration.</div>
                  <div className="date-note">Countdowns to launches, renewals, birthdays, or milestones.</div>
                </div>
              </div>

              <div className="scenario-card">
                <h3 className="scenario-title">Core formula</h3>
                <span className="date-inline-formula">Date Difference = End Date - Start Date</span>
                <div className="blog-sidebar-stack">
                  <div className="blog-sidebar-chip">Includes years, months, weeks, and days.</div>
                  <div className="blog-sidebar-chip">Separates weekdays from weekend totals.</div>
                  <div className="blog-sidebar-chip">Also returns hours, minutes, and seconds.</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="articles-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-description">
              The page keeps the same plain-language approach as the main calculators: define the two points in time,
              calculate the gap, and inspect the breakdown that matters for your task.
            </p>
          </div>

          <div className="matrix-grid">
            <article className="scenario-card">
              <h3 className="scenario-title">Use it step by step</h3>
              <div className="date-note-list">
                <div className="date-note">1. Enter the start date and time.</div>
                <div className="date-note">2. Enter the end date and time.</div>
                <div className="date-note">3. Click Calculate Span to generate the full duration summary.</div>
              </div>
            </article>

            <article className="scenario-card">
              <h3 className="scenario-title">Read the output fast</h3>
              <div className="date-stat-list">
                <div className="date-stat-row">
                  <span className="date-stat-name">Precise span</span>
                  <span className="date-stat-number">Calendar-aware expression</span>
                </div>
                <div className="date-stat-row">
                  <span className="date-stat-name">Full days</span>
                  <span className="date-stat-number">Best for countdowns and planning</span>
                </div>
                <div className="date-stat-row">
                  <span className="date-stat-name">Weekdays / weekends</span>
                  <span className="date-stat-number">Best for business context</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="date-faq" className="articles-section faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">
              Short answers for the date calculator, presented in the same card style as the rest of the site.
            </p>
          </div>

          <div className="faq-grid">
            {faqItems.map((item) => (
              <article key={item.question} className="faq-item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                  <line x1="8" y1="6" x2="16" y2="6"></line>
                  <line x1="8" y1="10" x2="16" y2="10"></line>
                  <line x1="8" y1="14" x2="16" y2="14"></line>
                  <line x1="8" y1="18" x2="12" y2="18"></line>
                </svg>
                <span className="logo-text">calculatewell.com</span>
              </div>
              <p className="footer-description">
                Privacy-first everyday calculators and practical math guides, with the date calculator styled to match
                the rest of the main experience.
              </p>
            </div>

            {FOOTER_LINK_GROUPS.map((group) => (
              <div className="footer-section" key={group.title}>
                <h3 className="footer-heading">{group.title}</h3>
                <ul className="footer-links">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <p className="copyright">© 2026 calculatewell.com. All rights reserved.</p>
            <p className="tagline">Made with care for everyday calculations</p>
          </div>
        </div>
      </footer>
    </>
  );
}

function DateTimeCard({
  title,
  description,
  year,
  month,
  day,
  hour,
  minute,
  second,
  daysInMonth,
  onYearChange,
  onMonthChange,
  onDayChange,
  onHourChange,
  onMinuteChange,
  onSecondChange,
}: DateTimeCardProps) {
  return (
    <article className="scenario-card">
      <h3 className="scenario-title">{title}</h3>
      <p className="date-card-copy">{description}</p>

      <div className="date-select-grid">
        <DateSelectField label="Year" value={year} onChange={onYearChange}>
          {YEAR_RANGE.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </DateSelectField>
        <DateSelectField label="Month" value={month} onChange={onMonthChange}>
          {MONTHS.map((item) => (
            <option key={item} value={item}>
              {item + 1}
            </option>
          ))}
        </DateSelectField>
        <DateSelectField label="Day" value={day} onChange={onDayChange}>
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </DateSelectField>
        <DateSelectField label="Hour" value={hour} onChange={onHourChange}>
          {HOURS.map((item) => (
            <option key={item} value={item}>
              {item.toString().padStart(2, "0")}
            </option>
          ))}
        </DateSelectField>
        <DateSelectField label="Minute" value={minute} onChange={onMinuteChange}>
          {MINUTES.map((item) => (
            <option key={item} value={item}>
              {item.toString().padStart(2, "0")}
            </option>
          ))}
        </DateSelectField>
        <DateSelectField label="Second" value={second} onChange={onSecondChange}>
          {SECONDS.map((item) => (
            <option key={item} value={item}>
              {item.toString().padStart(2, "0")}
            </option>
          ))}
        </DateSelectField>
      </div>
    </article>
  );
}

interface DateSelectFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  children: React.ReactNode;
}

function DateSelectField({ label, value, onChange, children }: DateSelectFieldProps) {
  return (
    <label className="date-select-field">
      <span className="date-select-label">{label}</span>
      <select className="custom-input date-select" value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {children}
      </select>
    </label>
  );
}

function formatPreciseDiffOutput(diff: PreciseDiff | undefined) {
  if (!diff) return "Waiting for a valid start and end time.";

  const { years, months, days, hours, minutes, seconds } = diff;
  const parts = [];
  if (years) parts.push(`${years} year${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} month${months > 1 ? "s" : ""}`);
  if (days) parts.push(`${days} day${days > 1 ? "s" : ""}`);
  if (hours) parts.push(`${hours} hour${hours > 1 ? "s" : ""}`);
  if (minutes) parts.push(`${minutes} minute${minutes > 1 ? "s" : ""}`);
  if (seconds) parts.push(`${seconds} second${seconds > 1 ? "s" : ""}`);
  if (parts.length === 0) return "0 second";

  return parts.join(" + ");
}
