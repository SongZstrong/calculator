import { useCallback } from "react";
import type { HomeCopy } from "@/lib/homeDictionary";

export type LegacyOperation =
  | "add"
  | "subtract"
  | "multiply"
  | "divide"
  | "whatIsPercentOf"
  | "isWhatPercent"
  | "percentChange";

interface SanitizeOptions {
  allowDecimal?: boolean;
  allowNegative?: boolean;
}

interface BaseResult {
  valid: boolean;
  summary: string;
  steps: string[];
}

export interface TipSplitResult extends BaseResult {
  billAmount: number;
  tipAmount: number;
  totalAmount: number;
  perPersonAmount: number;
  people: number;
}

export interface LegacyCalculationResult extends BaseResult {
  resultText: string;
}

export interface TaxDiscountResult extends BaseResult {
  savedAmount: number;
  discountedPrice: number;
  taxAmount: number;
  finalPrice: number;
}

export interface FractionResult extends BaseResult {
  decimalValue: number;
}

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const normalizeZero = (value: number) => (Math.abs(value) < 1e-12 ? 0 : value);

export function useCalculator() {
  const sanitize = useCallback((raw: string, options: SanitizeOptions = {}) => {
    const { allowDecimal = true, allowNegative = false } = options;
    const source = raw.replace(/[,\s$€£¥]/g, "");

    let result = "";
    let hasDecimal = false;
    let hasMinus = false;

    for (const char of source) {
      if (char >= "0" && char <= "9") {
        result += char;
        continue;
      }

      if (!allowDecimal && char === ".") {
        break;
      }

      if (allowDecimal && char === "." && !hasDecimal) {
        result += char;
        hasDecimal = true;
        continue;
      }

      if (allowNegative && char === "-" && result.length === 0 && !hasMinus) {
        result += char;
        hasMinus = true;
      }
    }

    return result;
  }, []);

  const parseNumber = useCallback(
    (raw: string, options: SanitizeOptions = {}) => {
      const cleaned = sanitize(raw, options);
      if (!cleaned || cleaned === "-" || cleaned === "." || cleaned === "-.") {
        return null;
      }

      const parsed = Number.parseFloat(cleaned);
      return Number.isFinite(parsed) ? parsed : null;
    },
    [sanitize],
  );

  const currency = useCallback((value: number) => {
    return CURRENCY_FORMATTER.format(Number.isFinite(value) ? value : 0);
  }, []);

  const numeric = useCallback((value: number, maxFractionDigits = 2) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: maxFractionDigits,
    }).format(normalizeZero(value));
  }, []);

  const calculateTipSplit = useCallback(
    (billInput: string, tipInput: string, peopleInput: string, copy: HomeCopy): TipSplitResult => {
      const bill = parseNumber(billInput) ?? 0;
      const tipPercentage = parseNumber(tipInput) ?? 0;
      const parsedPeople = parseNumber(peopleInput, { allowDecimal: false });
      const people = parsedPeople === null ? 1 : Math.floor(parsedPeople);
      const safePeople = people >= 1 ? people : 1;

      const tipAmount = normalizeZero((bill * tipPercentage) / 100);
      const totalAmount = normalizeZero(bill + tipAmount);
      const perPersonAmount = normalizeZero(totalAmount / safePeople);
      const valid =
        parseNumber(billInput) !== null &&
        parseNumber(tipInput) !== null &&
        parsedPeople !== null &&
        people >= 1;

      const steps = [
        `${copy.steps.tip.step1} ${currency(bill)} × ${numeric(tipPercentage, 2)}% = ${currency(tipAmount)}`,
        `${copy.steps.tip.step2} ${currency(bill)} + ${currency(tipAmount)} = ${currency(totalAmount)}`,
      ];

      if (safePeople > 1) {
        steps.push(
          `${copy.steps.tip.step3} ${currency(totalAmount)} ÷ ${safePeople} = ${currency(perPersonAmount)} ${copy.steps.tip.perPersonSuffix}`,
        );
      }

      const summary = valid
        ? safePeople > 1
          ? `${currency(bill)} + ${numeric(tipPercentage, 2)}% = ${currency(totalAmount)} (${currency(perPersonAmount)} ${copy.steps.tip.perPersonSuffix})`
          : `${currency(bill)} + ${numeric(tipPercentage, 2)}% = ${currency(totalAmount)}`
        : "";

      return {
        valid,
        summary,
        steps,
        billAmount: bill,
        tipAmount,
        totalAmount,
        perPersonAmount,
        people: safePeople,
      };
    },
    [currency, numeric, parseNumber],
  );

  const calculateLegacy = useCallback(
    (operation: LegacyOperation, aInput: string, bInput: string, copy: HomeCopy): LegacyCalculationResult => {
      const a = parseNumber(aInput, { allowNegative: true });
      const b = parseNumber(bInput, { allowNegative: true });

      if (a === null || b === null) {
        return {
          valid: false,
          summary: "",
          steps: [copy.matrix.waiting],
          resultText: copy.matrix.waiting,
        };
      }

      const left = normalizeZero(a);
      const right = normalizeZero(b);

      let resultText = copy.matrix.waiting;
      let summary = "";
      let steps: string[] = [];
      let valid = true;

      switch (operation) {
        case "add": {
          const result = normalizeZero(left + right);
          resultText = numeric(result, 8);
          summary = `${numeric(left, 8)} + ${numeric(right, 8)} = ${resultText}`;
          steps = [`${copy.steps.legacy.add} ${summary}`];
          break;
        }
        case "subtract": {
          const result = normalizeZero(left - right);
          resultText = numeric(result, 8);
          summary = `${numeric(left, 8)} - ${numeric(right, 8)} = ${resultText}`;
          steps = [`${copy.steps.legacy.subtract} ${summary}`];
          break;
        }
        case "multiply": {
          const result = normalizeZero(left * right);
          resultText = numeric(result, 8);
          summary = `${numeric(left, 8)} × ${numeric(right, 8)} = ${resultText}`;
          steps = [`${copy.steps.legacy.multiply} ${summary}`];
          break;
        }
        case "divide": {
          if (right === 0) {
            valid = false;
            resultText = copy.calculations.divideByZero;
            steps = [copy.calculations.divideByZero];
            break;
          }
          const result = normalizeZero(left / right);
          resultText = numeric(result, 8);
          summary = `${numeric(left, 8)} ÷ ${numeric(right, 8)} = ${resultText}`;
          steps = [`${copy.steps.legacy.divide} ${summary}`];
          break;
        }
        case "whatIsPercentOf": {
          const ratio = normalizeZero(left / 100);
          const result = normalizeZero(ratio * right);
          resultText = numeric(result, 8);
          summary = `${numeric(left, 8)}% of ${numeric(right, 8)} = ${resultText}`;
          steps = [
            `${copy.steps.legacy.percentOf} ${numeric(left, 8)} ÷ 100 = ${numeric(ratio, 8)}`,
            `${copy.steps.legacy.percentOf} ${numeric(ratio, 8)} × ${numeric(right, 8)} = ${resultText}`,
          ];
          break;
        }
        case "isWhatPercent": {
          if (right === 0) {
            valid = false;
            resultText = copy.calculations.divideByZero;
            steps = [copy.calculations.divideByZero];
            break;
          }
          const ratio = normalizeZero(left / right);
          const percent = normalizeZero(ratio * 100);
          resultText = `${numeric(percent, 2)}%`;
          summary = `${numeric(left, 8)} is ${resultText} of ${numeric(right, 8)}`;
          steps = [
            `${copy.steps.legacy.isWhatPercent1} ${numeric(left, 8)} ÷ ${numeric(right, 8)} = ${numeric(ratio, 8)}`,
            `${copy.steps.legacy.isWhatPercent2} ${numeric(ratio, 8)} × 100 = ${resultText}`,
          ];
          break;
        }
        case "percentChange": {
          if (left === 0) {
            valid = false;
            resultText = copy.calculations.divideByZero;
            steps = [copy.calculations.divideByZero];
            break;
          }
          const difference = normalizeZero(right - left);
          const ratio = normalizeZero(difference / left);
          const percent = normalizeZero(ratio * 100);

          if (percent > 0) {
            resultText = `${copy.calculations.increase}: ${numeric(percent, 2)}%`;
          } else if (percent < 0) {
            resultText = `${copy.calculations.decrease}: ${numeric(Math.abs(percent), 2)}%`;
          } else {
            resultText = `${copy.calculations.noChange} (0%)`;
          }

          summary = `from ${numeric(left, 8)} to ${numeric(right, 8)} = ${resultText}`;
          steps = [
            `${copy.steps.legacy.change1} ${numeric(right, 8)} - ${numeric(left, 8)} = ${numeric(difference, 8)}`,
            `${copy.steps.legacy.change2} ${numeric(difference, 8)} ÷ ${numeric(left, 8)} = ${numeric(ratio, 8)}`,
            `${copy.steps.legacy.change3} ${numeric(ratio, 8)} × 100 = ${numeric(percent, 2)}%`,
          ];
          break;
        }
      }

      return {
        valid,
        summary,
        steps,
        resultText,
      };
    },
    [numeric, parseNumber],
  );

  const calculateTaxDiscount = useCallback(
    (priceInput: string, discountInput: string, taxRateInput: string, copy: HomeCopy): TaxDiscountResult => {
      const price = parseNumber(priceInput) ?? 0;
      const discountRate = parseNumber(discountInput) ?? 0;
      const taxRate = parseNumber(taxRateInput) ?? 0;
      const valid =
        parseNumber(priceInput) !== null &&
        parseNumber(discountInput) !== null &&
        parseNumber(taxRateInput) !== null;

      const savedAmount = normalizeZero((price * discountRate) / 100);
      const discountedPrice = normalizeZero(price - savedAmount);
      const taxAmount = normalizeZero((discountedPrice * taxRate) / 100);
      const finalPrice = normalizeZero(discountedPrice + taxAmount);

      const steps = [
        `${copy.steps.tax.step1} ${currency(price)} × ${numeric(discountRate, 2)}% = ${currency(savedAmount)}`,
        `${copy.steps.tax.step2} ${currency(price)} - ${currency(savedAmount)} = ${currency(discountedPrice)}`,
        `${copy.steps.tax.step3} ${currency(discountedPrice)} × ${numeric(taxRate, 2)}% = ${currency(taxAmount)}`,
        `${copy.steps.tax.step4} ${currency(discountedPrice)} + ${currency(taxAmount)} = ${currency(finalPrice)}`,
      ];

      const summary = valid
        ? `${currency(price)} - ${numeric(discountRate, 2)}% + ${numeric(taxRate, 2)}% tax = ${currency(finalPrice)}`
        : "";

      return {
        valid,
        summary,
        steps,
        savedAmount,
        discountedPrice,
        taxAmount,
        finalPrice,
      };
    },
    [currency, numeric, parseNumber],
  );

  const calculateFraction = useCallback(
    (numeratorInput: string, denominatorInput: string, copy: HomeCopy): FractionResult => {
      const numerator = parseNumber(numeratorInput, { allowNegative: true }) ?? 0;
      const denominator = parseNumber(denominatorInput, { allowNegative: true }) ?? 0;
      const numeratorPresent = parseNumber(numeratorInput, { allowNegative: true }) !== null;
      const denominatorPresent = parseNumber(denominatorInput, { allowNegative: true }) !== null;

      if (!numeratorPresent || !denominatorPresent) {
        return {
          valid: false,
          summary: "",
          steps: [copy.matrix.waiting],
          decimalValue: 0,
        };
      }

      if (denominator === 0) {
        return {
          valid: false,
          summary: "",
          steps: [copy.calculations.divideByZero],
          decimalValue: 0,
        };
      }

      const decimalValue = normalizeZero(numerator / denominator);
      return {
        valid: true,
        summary: `${numeric(numerator, 8)} ÷ ${numeric(denominator, 8)} = ${numeric(decimalValue, 8)}`,
        steps: [
          `${copy.steps.fraction.step1} ${numeric(numerator, 8)} ÷ ${numeric(denominator, 8)} = ${numeric(decimalValue, 8)}`,
        ],
        decimalValue,
      };
    },
    [numeric, parseNumber],
  );

  return {
    sanitize,
    currency,
    numeric,
    calculateTipSplit,
    calculateLegacy,
    calculateTaxDiscount,
    calculateFraction,
  };
}
