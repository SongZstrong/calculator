export type HomeLanguage = "EN" | "ES";

export interface HomeCopy {
  brand: {
    site: string;
    footer: string;
    privacy: string;
  };
  nav: {
    home: string;
    calculators: string;
    articles: string;
    faq: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    description: string;
    free: string;
    noReg: string;
    mobile: string;
  };
  tip: {
    title: string;
    subtitle: string;
    billAmount: string;
    tipPercentage: string;
    custom: string;
    people: string;
    tipAmount: string;
    totalAmount: string;
    perPerson: string;
  };
  matrix: {
    title: string;
    subtitle: string;
    legacyTitle: string;
    taxTitle: string;
    fractionTitle: string;
    a: string;
    b: string;
    opAdd: string;
    opSub: string;
    opMul: string;
    opDiv: string;
    opPercentOf: string;
    opIsWhatPercent: string;
    opChange: string;
    result: string;
    waiting: string;
    price: string;
    discount: string;
    taxRate: string;
    saved: string;
    discounted: string;
    tax: string;
    final: string;
    numerator: string;
    denominator: string;
    hintDefault: string;
    hintPercentOf: string;
    hintIsWhatPercent: string;
    hintChange: string;
  };
  steps: {
    toggle: string;
    heading: string;
    tip: {
      step1: string;
      step2: string;
      step3: string;
      perPersonSuffix: string;
    };
    legacy: {
      add: string;
      subtract: string;
      multiply: string;
      divide: string;
      percentOf: string;
      isWhatPercent1: string;
      isWhatPercent2: string;
      change1: string;
      change2: string;
      change3: string;
    };
    tax: {
      step1: string;
      step2: string;
      step3: string;
      step4: string;
    };
    fraction: {
      step1: string;
    };
  };
  calculations: {
    invalidNumbers: string;
    divideByZero: string;
    noChange: string;
    increase: string;
    decrease: string;
  };
  seo: {
    title: string;
    description: string;
  };
  articles: {
    title: string;
    description: string;
    cards: Array<{
      title: string;
      description: string;
      readTime: string;
    }>;
    widget: {
      title: string;
      links: string[];
    };
  };
  faq: {
    title: string;
    description: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  footer: {
    description: string;
    calculatorsTitle: string;
    calculatorsLinks: string[];
    resourcesTitle: string;
    resourcesLinks: string[];
    legalTitle: string;
    legalLinks: string[];
    copyright: string;
    tagline: string;
  };
  history: {
    handle: string;
    title: string;
    clearAll: string;
    empty: string;
    copy: string;
    copied: string;
  };
}

export const DEFAULT_LANGUAGE: HomeLanguage = "EN";

export const HOME_COPY: Record<HomeLanguage, HomeCopy> = {
  EN: {
    brand: {
      site: "calculatewell.com",
      footer: "calculatewell.com",
      privacy: "Privacy-First",
    },
    nav: {
      home: "Home",
      calculators: "Calculators",
      articles: "Articles",
      faq: "FAQ",
    },
    hero: {
      badge: "Trusted by thousands daily",
      titleLine1: "Simple Calculations,",
      titleHighlight: "Trusted Results",
      description:
        "Fast, accurate, and privacy-focused calculators for everyday life. No sign-ups, no data collection, just the answers you need.",
      free: "100% Free",
      noReg: "No Registration",
      mobile: "Mobile-Friendly",
    },
    tip: {
      title: "Tip & Split Bill Calculator",
      subtitle: "Calculate tips and split bills easily",
      billAmount: "Bill Amount",
      tipPercentage: "Tip Percentage",
      custom: "Custom:",
      people: "Number of People",
      tipAmount: "Tip Amount:",
      totalAmount: "Total Amount:",
      perPerson: "Per Person:",
    },
    matrix: {
      title: "Scenario Calculator Matrix",
      subtitle: "Real-time answers for daily spending and quick math",
      legacyTitle: "Basic Math + Percentage",
      taxTitle: "Sales Tax & Discount",
      fractionTitle: "Fraction to Decimal",
      a: "X",
      b: "Y",
      opAdd: "X + Y",
      opSub: "X - Y",
      opMul: "X × Y",
      opDiv: "X ÷ Y",
      opPercentOf: "What is X percent of Y?",
      opIsWhatPercent: "X is what % of Y",
      opChange: "% change from X to Y",
      result: "Result",
      waiting: "Waiting for valid input",
      price: "List Price",
      discount: "Discount %",
      taxRate: "Tax Rate %",
      saved: "You Save:",
      discounted: "Price After Discount:",
      tax: "Tax Added:",
      final: "Out-the-door price:",
      numerator: "Numerator",
      denominator: "Denominator",
      hintDefault: "Use the same X and Y variables shown in the selected formula.",
      hintPercentOf: "Here, X is the percentage and Y is the base value.",
      hintIsWhatPercent: "Here, X is the compared value and Y is the reference value.",
      hintChange: "For percentage change, X is the starting value and Y is the ending value.",
    },
    steps: {
      toggle: "Show Steps",
      heading: "Step-by-Step Breakdown:",
      tip: {
        step1: "Step 1: Calculate tip amount",
        step2: "Step 2: Add tip to bill",
        step3: "Step 3: Divide by number of people",
        perPersonSuffix: "per person",
      },
      legacy: {
        add: "Step 1: Add X and Y",
        subtract: "Step 1: Subtract Y from X",
        multiply: "Step 1: Multiply X by Y",
        divide: "Step 1: Divide X by Y",
        percentOf: "Step 1: Convert X% into decimal form",
        isWhatPercent1: "Step 1: Divide X by Y",
        isWhatPercent2: "Step 2: Convert ratio to percent",
        change1: "Step 1: Calculate Y - X",
        change2: "Step 2: Divide the difference by X",
        change3: "Step 3: Convert change to percent",
      },
      tax: {
        step1: "Step 1: Calculate discount amount",
        step2: "Step 2: Subtract discount from list price",
        step3: "Step 3: Calculate tax on discounted price",
        step4: "Step 4: Add tax to discounted price",
      },
      fraction: {
        step1: "Step 1: Divide numerator by denominator",
      },
    },
    calculations: {
      invalidNumbers: "Please enter valid numbers",
      divideByZero: "Cannot divide by zero",
      noChange: "No change",
      increase: "Increase",
      decrease: "Decrease",
    },
    seo: {
      title: "SEO Content Slot",
      description: "Reserved for future server-driven article modules without changing the home page layout.",
    },
    articles: {
      title: "Related Articles",
      description: "Learn more about smart calculations and financial tips",
      cards: [
        {
          title: "How to Calculate Tips in Your Head",
          description: "Learn simple mental math tricks to quickly calculate tips without a calculator.",
          readTime: "3 min read",
        },
        {
          title: "Tipping Etiquette: A Complete Guide",
          description: "Understand when and how much to tip in different situations and countries.",
          readTime: "5 min read",
        },
        {
          title: "Smart Money Habits for Dining Out",
          description: "Budget-friendly tips for enjoying restaurants without breaking the bank.",
          readTime: "4 min read",
        },
      ],
      widget: {
        title: "📚 Recommended Reading",
        links: [
          "How to calculate tips in your head",
          "Understanding service charges vs. tips",
        ],
      },
    },
    faq: {
      title: "FAQ",
      description: "Quick answers for everyday usage.",
      items: [
        {
          question: "Do I need an account to use these calculators?",
          answer: "No. All features work instantly in your browser.",
        },
        {
          question: "Can I type values like $1,200.50?",
          answer: "Yes. Inputs silently clean symbols and commas before calculation.",
        },
        {
          question: "Is my data sent to a server?",
          answer: "No. The calculators run locally and keep only optional local history.",
        },
      ],
    },
    footer: {
      description: "Making everyday calculations simple and accessible for everyone.",
      calculatorsTitle: "Calculators",
      calculatorsLinks: [
        "Tip Calculator",
        "Tax Calculator",
        "Percentage Calculator",
        "Discount Calculator",
      ],
      resourcesTitle: "Resources",
      resourcesLinks: [
        "Articles & Guides",
        "FAQ",
        "About Us",
        "Contact",
      ],
      legalTitle: "Legal",
      legalLinks: [
        "Privacy Policy",
        "Terms of Service",
        "Cookie Policy",
      ],
      copyright: "© 2026 calculatewell.com. All rights reserved.",
      tagline: "Made with ❤️ for everyday calculations",
    },
    history: {
      handle: "History",
      title: "Recent calculations",
      clearAll: "Clear all",
      empty: "No history yet.",
      copy: "Copy",
      copied: "Copied",
    },
  },
  ES: {
    brand: {
      site: "calculatewell.com",
      footer: "calculatewell.com",
      privacy: "Privacidad primero",
    },
    nav: {
      home: "Inicio",
      calculators: "Calculadoras",
      articles: "Artículos",
      faq: "Preguntas",
    },
    hero: {
      badge: "Con la confianza de miles cada día",
      titleLine1: "Cálculos simples,",
      titleHighlight: "Resultados confiables",
      description:
        "Calculadoras rápidas, precisas y enfocadas en la privacidad para la vida diaria. Sin registro, sin recopilación de datos, solo las respuestas que necesitas.",
      free: "100% Gratis",
      noReg: "Sin registro",
      mobile: "Compatible con móvil",
    },
    tip: {
      title: "Calculadora de propina y cuenta dividida",
      subtitle: "Calcula propinas y divide cuentas fácilmente",
      billAmount: "Monto de la cuenta",
      tipPercentage: "Porcentaje de propina",
      custom: "Personalizado:",
      people: "Número de personas",
      tipAmount: "Propina:",
      totalAmount: "Monto total:",
      perPerson: "Por persona:",
    },
    matrix: {
      title: "Matriz de escenarios de cálculo",
      subtitle: "Respuestas en tiempo real para gastos diarios y matemáticas rápidas",
      legacyTitle: "Matemática básica y porcentajes",
      taxTitle: "Impuesto y descuento",
      fractionTitle: "Fracción a decimal",
      a: "X",
      b: "Y",
      opAdd: "X + Y",
      opSub: "X - Y",
      opMul: "X × Y",
      opDiv: "X ÷ Y",
      opPercentOf: "Cuanto es X por ciento de Y?",
      opIsWhatPercent: "X es qué % de Y",
      opChange: "% de cambio de X a Y",
      result: "Resultado",
      waiting: "Esperando datos válidos",
      price: "Precio de lista",
      discount: "Descuento %",
      taxRate: "Impuesto %",
      saved: "Ahorras:",
      discounted: "Precio con descuento:",
      tax: "Impuesto agregado:",
      final: "Precio final:",
      numerator: "Numerador",
      denominator: "Denominador",
      hintDefault: "Usa las mismas variables X y Y que aparecen en la formula seleccionada.",
      hintPercentOf: "Aqui, X es el porcentaje y Y es el valor base.",
      hintIsWhatPercent: "Aqui, X es el valor comparado y Y es el valor de referencia.",
      hintChange: "Para el cambio porcentual, X es el valor inicial y Y es el valor final.",
    },
    steps: {
      toggle: "Ver pasos",
      heading: "Desglose paso a paso:",
      tip: {
        step1: "Paso 1: Calcular la propina",
        step2: "Paso 2: Sumar la propina a la cuenta",
        step3: "Paso 3: Dividir entre el número de personas",
        perPersonSuffix: "por persona",
      },
      legacy: {
        add: "Paso 1: Sumar X y Y",
        subtract: "Paso 1: Restar Y de X",
        multiply: "Paso 1: Multiplicar X por Y",
        divide: "Paso 1: Dividir X entre Y",
        percentOf: "Paso 1: Convertir X% a decimal",
        isWhatPercent1: "Paso 1: Dividir X entre Y",
        isWhatPercent2: "Paso 2: Convertir la razón en porcentaje",
        change1: "Paso 1: Calcular Y - X",
        change2: "Paso 2: Dividir la diferencia entre X",
        change3: "Paso 3: Convertir el cambio en porcentaje",
      },
      tax: {
        step1: "Paso 1: Calcular el descuento",
        step2: "Paso 2: Restar el descuento del precio de lista",
        step3: "Paso 3: Calcular el impuesto sobre el precio descontado",
        step4: "Paso 4: Sumar el impuesto al precio descontado",
      },
      fraction: {
        step1: "Paso 1: Dividir el numerador entre el denominador",
      },
    },
    calculations: {
      invalidNumbers: "Ingresa valores válidos",
      divideByZero: "No se puede dividir entre cero",
      noChange: "Sin cambio",
      increase: "Aumento",
      decrease: "Disminución",
    },
    seo: {
      title: "Espacio reservado para SEO",
      description: "Reservado para futuros módulos de artículos renderizados por servidor sin cambiar el layout de inicio.",
    },
    articles: {
      title: "Artículos relacionados",
      description: "Aprende más sobre cálculos inteligentes y consejos financieros",
      cards: [
        {
          title: "Cómo calcular propinas mentalmente",
          description: "Aprende trucos de cálculo mental para calcular propinas rápidamente sin calculadora.",
          readTime: "3 min de lectura",
        },
        {
          title: "Etiqueta de propinas: guía completa",
          description: "Entiende cuándo y cuánto dar de propina en diferentes situaciones y países.",
          readTime: "5 min de lectura",
        },
        {
          title: "Hábitos inteligentes al comer fuera",
          description: "Consejos para disfrutar restaurantes sin salirte de tu presupuesto.",
          readTime: "4 min de lectura",
        },
      ],
      widget: {
        title: "📚 Lecturas recomendadas",
        links: [
          "Cómo calcular propinas mentalmente",
          "Entender cargos por servicio frente a propinas",
        ],
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      description: "Respuestas rápidas para el uso diario.",
      items: [
        {
          question: "¿Necesito una cuenta para usar estas calculadoras?",
          answer: "No. Todas las funciones funcionan al instante en tu navegador.",
        },
        {
          question: "¿Puedo escribir valores como $1,200.50?",
          answer: "Sí. Las entradas limpian símbolos y comas silenciosamente antes de calcular.",
        },
        {
          question: "¿Mis datos se envían a un servidor?",
          answer: "No. Las calculadoras funcionan localmente y solo guardan historial local opcional.",
        },
      ],
    },
    footer: {
      description: "Hacemos que los cálculos cotidianos sean simples y accesibles para todos.",
      calculatorsTitle: "Calculadoras",
      calculatorsLinks: [
        "Calculadora de propinas",
        "Calculadora de impuestos",
        "Calculadora de porcentajes",
        "Calculadora de descuentos",
      ],
      resourcesTitle: "Recursos",
      resourcesLinks: [
        "Artículos y guías",
        "Preguntas frecuentes",
        "Sobre nosotros",
        "Contacto",
      ],
      legalTitle: "Legal",
      legalLinks: [
        "Política de privacidad",
        "Términos del servicio",
        "Política de cookies",
      ],
      copyright: "© 2026 calculatewell.com. Todos los derechos reservados.",
      tagline: "Hecho con ❤️ para los cálculos de cada día",
    },
    history: {
      handle: "Historial",
      title: "Cálculos recientes",
      clearAll: "Borrar todo",
      empty: "Aún no hay historial.",
      copy: "Copiar",
      copied: "Copiado",
    },
  },
};
