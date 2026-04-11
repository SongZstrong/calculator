"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HistoryTapeDrawer, { type HistoryItem } from "@/components/HistoryTapeDrawer";
import StepsAccordion from "@/components/StepsAccordion";
import { DEFAULT_LANGUAGE, HOME_COPY, type HomeLanguage } from "@/lib/homeDictionary";
import { type LegacyOperation, useCalculator } from "@/hooks/useCalculator";

const HISTORY_KEY = "calculatewell-history-v1";
const MAX_HISTORY = 20;
const TIP_OPTIONS = [15, 18, 20, 25];
const BLOG_ROUTE = "/blog";
const ARTICLE_ICON_VARIANTS = ["emerald", "amber", "blue"] as const;
const FOOTER_CALCULATOR_HREFS = ["#calculators", "#calculators", "#calculators", "#calculators"];
const FOOTER_RESOURCE_HREFS = [BLOG_ROUTE, "#faq", "#home", "#home"];
const FOOTER_LEGAL_HREFS = ["#home", "#home", "#home"];

const LEGACY_OPERATION_OPTIONS: {
  key: LegacyOperation;
  copyKey:
    | "opAdd"
    | "opSub"
    | "opMul"
    | "opDiv"
    | "opPercentOf"
    | "opIsWhatPercent"
    | "opChange";
}[] = [
  { key: "add", copyKey: "opAdd" },
  { key: "subtract", copyKey: "opSub" },
  { key: "multiply", copyKey: "opMul" },
  { key: "divide", copyKey: "opDiv" },
  { key: "whatIsPercentOf", copyKey: "opPercentOf" },
  { key: "isWhatPercent", copyKey: "opIsWhatPercent" },
  { key: "percentChange", copyKey: "opChange" },
];

const shouldStore = (summary: string) => summary.length > 0;

export default function CalculatorClient() {
  const [language, setLanguage] = useState<HomeLanguage>(DEFAULT_LANGUAGE);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeTipRate, setActiveTipRate] = useState(18);
  const [billAmount, setBillAmount] = useState("");
  const [customTip, setCustomTip] = useState("18");
  const [numPeople, setNumPeople] = useState("1");
  const [legacyOperation, setLegacyOperation] = useState<LegacyOperation>("add");
  const [legacyA, setLegacyA] = useState("");
  const [legacyB, setLegacyB] = useState("");
  const [taxPrice, setTaxPrice] = useState("");
  const [taxDiscount, setTaxDiscount] = useState("20");
  const [taxRate, setTaxRate] = useState("8");
  const [fractionNumerator, setFractionNumerator] = useState("");
  const [fractionDenominator, setFractionDenominator] = useState("1");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copy = HOME_COPY[language];

  const {
    sanitize,
    calculateLegacy,
    calculateTipSplit,
    calculateTaxDiscount,
    calculateFraction,
    currency,
    numeric,
  } = useCalculator();

  const tipResult = useMemo(
    () => calculateTipSplit(billAmount, customTip, numPeople, copy),
    [billAmount, customTip, numPeople, copy, calculateTipSplit],
  );

  const legacyResult = useMemo(
    () => calculateLegacy(legacyOperation, legacyA, legacyB, copy),
    [legacyOperation, legacyA, legacyB, copy, calculateLegacy],
  );

  const taxResult = useMemo(
    () => calculateTaxDiscount(taxPrice, taxDiscount, taxRate, copy),
    [taxPrice, taxDiscount, taxRate, copy, calculateTaxDiscount],
  );

  const fractionResult = useMemo(
    () => calculateFraction(fractionNumerator, fractionDenominator, copy),
    [fractionNumerator, fractionDenominator, copy, calculateFraction],
  );

  const pushHistory = useCallback((text: string) => {
    setHistory((prev) => {
      if (prev[0]?.text === text) {
        return prev;
      }

      return [
        { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, text, createdAt: Date.now() },
        ...prev,
      ].slice(0, MAX_HISTORY);
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as HistoryItem[];
      if (Array.isArray(parsed)) {
        setHistory(parsed.slice(0, MAX_HISTORY));
      }
    } catch {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (!history.length) {
      setHistoryOpen(false);
    }
  }, [history.length]);

  useEffect(() => {
    if (!tipResult.valid || !shouldStore(tipResult.summary)) {
      return;
    }

    const timer = window.setTimeout(() => pushHistory(tipResult.summary), 700);
    return () => window.clearTimeout(timer);
  }, [tipResult.summary, tipResult.valid, pushHistory]);

  useEffect(() => {
    if (!legacyResult.valid || (!legacyA && !legacyB) || !shouldStore(legacyResult.summary)) {
      return;
    }

    const timer = window.setTimeout(() => pushHistory(legacyResult.summary), 700);
    return () => window.clearTimeout(timer);
  }, [legacyResult.summary, legacyResult.valid, legacyA, legacyB, pushHistory]);

  useEffect(() => {
    if (!taxResult.valid || !shouldStore(taxResult.summary)) {
      return;
    }

    const timer = window.setTimeout(() => pushHistory(taxResult.summary), 700);
    return () => window.clearTimeout(timer);
  }, [taxResult.summary, taxResult.valid, pushHistory]);

  useEffect(() => {
    if (
      !fractionResult.valid ||
      !fractionNumerator ||
      !fractionDenominator ||
      !shouldStore(fractionResult.summary)
    ) {
      return;
    }

    const timer = window.setTimeout(() => pushHistory(fractionResult.summary), 700);
    return () => window.clearTimeout(timer);
  }, [fractionResult.summary, fractionResult.valid, fractionNumerator, fractionDenominator, pushHistory]);

  const copyTimerRef = useRef<number | null>(null);
  const handleCopyHistory = useCallback(async (item: HistoryItem) => {
    try {
      await navigator.clipboard.writeText(item.text);
      setCopiedId(item.id);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1200);
    } catch {
      setCopiedId(null);
    }
  }, []);

  useEffect(
    () => () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  const handleCustomTipChange = (value: string) => {
    const cleaned = sanitize(value);
    setCustomTip(cleaned);
    const asNumber = Number.parseFloat(cleaned);

    if (Number.isFinite(asNumber) && TIP_OPTIONS.includes(asNumber)) {
      setActiveTipRate(asNumber);
    } else {
      setActiveTipRate(-1);
    }
  };

  const handleTipPreset = (percentage: number) => {
    setActiveTipRate(percentage);
    setCustomTip(String(percentage));
  };

  const scrollAndClose = () => {
    setMobileNavOpen(false);
  };

  const fractionDisplay = !fractionNumerator
    ? copy.matrix.waiting
    : fractionResult.valid
      ? numeric(fractionResult.decimalValue, 8)
      : copy.calculations.divideByZero;

  const legacyVariableHint =
    legacyOperation === "whatIsPercentOf"
      ? copy.matrix.hintPercentOf
      : legacyOperation === "isWhatPercent"
        ? copy.matrix.hintIsWhatPercent
        : legacyOperation === "percentChange"
          ? copy.matrix.hintChange
          : copy.matrix.hintDefault;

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
                <span className="logo-text">{copy.brand.site}</span>
              </div>
              <div className="privacy-badge">
                <svg className="shield-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <span className="privacy-text">{copy.brand.privacy}</span>
              </div>
            </div>

            <nav className="nav-desktop">
              <a href="#home" className="nav-link" onClick={scrollAndClose}>
                {copy.nav.home}
              </a>
              <a href="#calculators" className="nav-link" onClick={scrollAndClose}>
                {copy.nav.calculators}
              </a>
              <Link href={BLOG_ROUTE} className="nav-link" onClick={scrollAndClose}>
                {copy.nav.articles}
              </Link>
              <a href="#faq" className="nav-link" onClick={scrollAndClose}>
                {copy.nav.faq}
              </a>

              <div className="language-toggle">
                <button
                  type="button"
                  className={`lang-btn ${language === "EN" ? "active" : ""}`}
                  data-lang="EN"
                  onClick={() => setLanguage("EN")}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-btn ${language === "ES" ? "active" : ""}`}
                  data-lang="ES"
                  onClick={() => setLanguage("ES")}
                >
                  ES
                </button>
              </div>
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              id="mobileMenuBtn"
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

          <div id="mobileNav" className={`nav-mobile ${mobileNavOpen ? "active" : ""}`}>
            <a href="#home" className="nav-link-mobile" onClick={scrollAndClose}>
              {copy.nav.home}
            </a>
            <a href="#calculators" className="nav-link-mobile" onClick={scrollAndClose}>
              {copy.nav.calculators}
            </a>
            <Link href={BLOG_ROUTE} className="nav-link-mobile" onClick={scrollAndClose}>
              {copy.nav.articles}
            </Link>
            <a href="#faq" className="nav-link-mobile" onClick={scrollAndClose}>
              {copy.nav.faq}
            </a>

            <div className="privacy-badge mobile">
              <svg className="shield-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <span className="privacy-text">{copy.brand.privacy}</span>
            </div>

            <div className="language-toggle mobile">
              <button
                type="button"
                className={`lang-btn ${language === "EN" ? "active" : ""}`}
                data-lang="EN"
                onClick={() => setLanguage("EN")}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${language === "ES" ? "active" : ""}`}
                data-lang="ES"
                onClick={() => setLanguage("ES")}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <svg className="sparkles-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"></path>
                <path d="M19 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"></path>
              </svg>
              <span>{copy.hero.badge}</span>
            </div>

            <h1 className="hero-title">
              {copy.hero.titleLine1}
              <span className="highlight"> {copy.hero.titleHighlight}</span>
            </h1>

            <p className="hero-description">{copy.hero.description}</p>

            <div className="hero-features">
              <div className="feature-item">
                <div className="feature-dot"></div>
                <span>{copy.hero.free}</span>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <span>{copy.hero.noReg}</span>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <span>{copy.hero.mobile}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="calculators" className="calculator-section">
        <div className="container">
          <div className="calculator-card">
            <div className="calculator-header">
              <h2 className="calculator-title">{copy.tip.title}</h2>
              <p className="calculator-subtitle">{copy.tip.subtitle}</p>
            </div>

            <div className="input-group">
              <label htmlFor="billAmount" className="input-label">
                {copy.tip.billAmount}
              </label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
                <input
                  type="text"
                  id="billAmount"
                  className="input-field"
                  placeholder="0.00"
                  value={billAmount}
                  onChange={(event) => setBillAmount(sanitize(event.target.value))}
                  inputMode="decimal"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">{copy.tip.tipPercentage}</label>
              <div className="tip-buttons">
                {TIP_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`tip-btn ${activeTipRate === option ? "active" : ""}`}
                    data-percentage={option}
                    onClick={() => handleTipPreset(option)}
                  >
                    {option}%
                  </button>
                ))}
              </div>
              <div className="custom-tip">
                <label htmlFor="customTip" className="custom-label">
                  {copy.tip.custom}
                </label>
                <input
                  type="text"
                  id="customTip"
                  className="custom-input"
                  value={customTip}
                  onChange={(event) => handleCustomTipChange(event.target.value)}
                  inputMode="decimal"
                />
                <span className="custom-percent">%</span>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="numPeople" className="input-label">
                {copy.tip.people}
              </label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <input
                  type="text"
                  id="numPeople"
                  className="input-field"
                  placeholder="1"
                  value={numPeople}
                  onChange={(event) => setNumPeople(sanitize(event.target.value, { allowDecimal: false }))}
                  inputMode="numeric"
                />
              </div>
            </div>

            <div className="results-card">
              <div className="result-row">
                <span className="result-label">{copy.tip.tipAmount}</span>
                <span className="result-value tip-amount" id="tipAmount">
                  {currency(tipResult.tipAmount)}
                </span>
              </div>
              <div className="result-divider"></div>
              <div className="result-row main">
                <span className="result-label main">{copy.tip.totalAmount}</span>
                <span className="result-value main" id="totalAmount">
                  {currency(tipResult.totalAmount)}
                </span>
              </div>
              {tipResult.people > 1 ? (
                <>
                  <div className="result-divider" id="perPersonDivider"></div>
                  <div className="result-row" id="perPersonRow">
                    <span className="result-label">{copy.tip.perPerson}</span>
                    <span className="result-value per-person" id="perPersonAmount">
                      {currency(tipResult.perPersonAmount)}
                    </span>
                  </div>
                </>
              ) : null}
            </div>

            <StepsAccordion steps={tipResult.steps} title={copy.steps.toggle} heading={copy.steps.heading} />
          </div>

          <div className="calculator-matrix">
            <div className="section-header">
              <h2 className="section-title">{copy.matrix.title}</h2>
              <p className="section-description">{copy.matrix.subtitle}</p>
            </div>

            <div className="matrix-grid">
              <article className="scenario-card">
                <h3 className="scenario-title">{copy.matrix.legacyTitle}</h3>
                <div className="input-group compact">
                  <label className="input-label">{copy.matrix.a}</label>
                  <input
                    className="custom-input"
                    type="text"
                    value={legacyA}
                    onChange={(event) => setLegacyA(sanitize(event.target.value, { allowNegative: true }))}
                    inputMode="decimal"
                    placeholder="0"
                  />
                </div>
                <div className="input-group compact">
                  <label className="input-label">{copy.matrix.b}</label>
                  <input
                    className="custom-input"
                    type="text"
                    value={legacyB}
                    onChange={(event) => setLegacyB(sanitize(event.target.value, { allowNegative: true }))}
                    inputMode="decimal"
                    placeholder="0"
                  />
                </div>
                <div className="operation-grid">
                  {LEGACY_OPERATION_OPTIONS.map((op) => (
                    <button
                      key={op.key}
                      type="button"
                      className={`operation-btn ${legacyOperation === op.key ? "active" : ""}`}
                      onClick={() => setLegacyOperation(op.key)}
                    >
                      {copy.matrix[op.copyKey]}
                    </button>
                  ))}
                </div>
                <p className="matrix-variable-hint">{legacyVariableHint}</p>
                <div className="results-card result-compact">
                  <div className="result-row main">
                    <span className="result-label main">{copy.matrix.result}</span>
                    <span className="result-value main legacy-result-value">
                      {legacyA || legacyB ? legacyResult.resultText : copy.matrix.waiting}
                    </span>
                  </div>
                </div>
                <StepsAccordion steps={legacyResult.steps} title={copy.steps.toggle} heading={copy.steps.heading} />
              </article>

              <article className="scenario-card">
                <h3 className="scenario-title">{copy.matrix.taxTitle}</h3>
                <div className="input-group compact">
                  <label className="input-label">{copy.matrix.price}</label>
                  <input
                    className="custom-input"
                    type="text"
                    value={taxPrice}
                    onChange={(event) => setTaxPrice(sanitize(event.target.value))}
                    inputMode="decimal"
                    placeholder="0.00"
                  />
                </div>
                <div className="inline-inputs">
                  <div className="input-group compact">
                    <label className="input-label">{copy.matrix.discount}</label>
                    <input
                      className="custom-input"
                      type="text"
                      value={taxDiscount}
                      onChange={(event) => setTaxDiscount(sanitize(event.target.value))}
                      inputMode="decimal"
                      placeholder="0"
                    />
                  </div>
                  <div className="input-group compact">
                    <label className="input-label">{copy.matrix.taxRate}</label>
                    <input
                      className="custom-input"
                      type="text"
                      value={taxRate}
                      onChange={(event) => setTaxRate(sanitize(event.target.value))}
                      inputMode="decimal"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="results-card tax-card">
                  <div className="result-row">
                    <span className="result-label">{copy.matrix.saved}</span>
                    <span className="result-value saved-value">{currency(taxResult.savedAmount)}</span>
                  </div>
                  <div className="result-row">
                    <span className="result-label">{copy.matrix.discounted}</span>
                    <span className="result-value">{currency(taxResult.discountedPrice)}</span>
                  </div>
                  <div className="result-row">
                    <span className="result-label">{copy.matrix.tax}</span>
                    <span className="result-value">{currency(taxResult.taxAmount)}</span>
                  </div>
                  <div className="result-divider"></div>
                  <div className="result-row main">
                    <span className="result-label main">{copy.matrix.final}</span>
                    <span className="result-value main">{currency(taxResult.finalPrice)}</span>
                  </div>
                </div>
                <StepsAccordion steps={taxResult.steps} title={copy.steps.toggle} heading={copy.steps.heading} />
              </article>

              <article className="scenario-card">
                <h3 className="scenario-title">{copy.matrix.fractionTitle}</h3>
                <div className="inline-inputs">
                  <div className="input-group compact">
                    <label className="input-label">{copy.matrix.numerator}</label>
                    <input
                      className="custom-input"
                      type="text"
                      value={fractionNumerator}
                      onChange={(event) =>
                        setFractionNumerator(sanitize(event.target.value, { allowNegative: true }))
                      }
                      inputMode="decimal"
                      placeholder="0"
                    />
                  </div>
                  <div className="input-group compact">
                    <label className="input-label">{copy.matrix.denominator}</label>
                    <input
                      className="custom-input"
                      type="text"
                      value={fractionDenominator}
                      onChange={(event) =>
                        setFractionDenominator(sanitize(event.target.value, { allowNegative: true }))
                      }
                      inputMode="decimal"
                      placeholder="1"
                    />
                  </div>
                </div>
                <div className="results-card result-compact">
                  <div className="result-row main">
                    <span className="result-label main">{copy.matrix.result}</span>
                    <span className="result-value main">{fractionDisplay}</span>
                  </div>
                </div>
                <StepsAccordion steps={fractionResult.steps} title={copy.steps.toggle} heading={copy.steps.heading} />
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="seo-placeholder-section" hidden aria-hidden="true">
        <div className="container">
          <div className="recommended-widget">
            <div className="widget-content seo-slot">
              <h3 className="widget-title">{copy.seo.title}</h3>
              <p className="section-description">{copy.seo.description}</p>
            </div>
          </div>
        </div>
      </div>

      <section id="articles" className="articles-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{copy.articles.title}</h2>
            <p className="section-description">{copy.articles.description}</p>
          </div>

          <div className="articles-grid">
            {copy.articles.cards.map((card, index) => (
              <Link href={BLOG_ROUTE} className="article-card article-card-link" key={card.title}>
                <div className={`article-icon ${ARTICLE_ICON_VARIANTS[index]}`}>
                  {index === 0 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                      <line x1="8" y1="6" x2="16" y2="6"></line>
                      <line x1="8" y1="10" x2="16" y2="10"></line>
                      <line x1="8" y1="14" x2="16" y2="14"></line>
                      <line x1="8" y1="18" x2="12" y2="18"></line>
                    </svg>
                  ) : index === 1 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="16" x2="12" y2="12"></line>
                      <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                  )}
                </div>
                <div className="article-content">
                  <h3 className="article-title">{card.title}</h3>
                  <p className="article-description">{card.description}</p>
                </div>
                <div className="article-footer">
                  <span className="read-time">{card.readTime}</span>
                  <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="recommended-widget">
            <div className="widget-content">
              <h3 className="widget-title">{copy.articles.widget.title}</h3>
              <div className="widget-links">
                {copy.articles.widget.links.map((label) => (
                  <Link href={BLOG_ROUTE} className="widget-link" key={label}>
                    <span>{label}</span>
                    <svg className="arrow-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="articles-section faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{copy.faq.title}</h2>
            <p className="section-description">{copy.faq.description}</p>
          </div>
          <div className="faq-grid">
            {copy.faq.items.map((item) => (
              <div className="faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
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
                <span className="logo-text">{copy.brand.footer}</span>
              </div>
              <p className="footer-description">{copy.footer.description}</p>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">{copy.footer.calculatorsTitle}</h3>
              <ul className="footer-links">
                {copy.footer.calculatorsLinks.map((label, index) => (
                  <li key={label}>
                    <a href={FOOTER_CALCULATOR_HREFS[index]}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">{copy.footer.resourcesTitle}</h3>
              <ul className="footer-links">
                {copy.footer.resourcesLinks.map((label, index) => (
                  <li key={label}>
                    {FOOTER_RESOURCE_HREFS[index].startsWith("/") ? (
                      <Link href={FOOTER_RESOURCE_HREFS[index]}>{label}</Link>
                    ) : (
                      <a href={FOOTER_RESOURCE_HREFS[index]}>{label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">{copy.footer.legalTitle}</h3>
              <ul className="footer-links">
                {copy.footer.legalLinks.map((label, index) => (
                  <li key={label}>
                    <a href={FOOTER_LEGAL_HREFS[index]}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">{copy.footer.copyright}</p>
            <p className="tagline">{copy.footer.tagline}</p>
          </div>
        </div>
      </footer>

      {history.length > 0 ? (
        <HistoryTapeDrawer
          items={history}
          open={historyOpen}
          copiedId={copiedId}
          labels={copy.history}
          onToggle={() => setHistoryOpen((prev) => !prev)}
          onClear={() => setHistory([])}
          onCopy={handleCopyHistory}
        />
      ) : null}
    </>
  );
}
