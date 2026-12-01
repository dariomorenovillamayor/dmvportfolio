"use client";

import { useState, useEffect } from "react";
import { useContact } from "@/components";
import { serviceMeta } from "@/components/ui/services";
import { ListingHero, Tabs, Listing, Block, Includes, Checks, PlanColumns, BookingCard, InfoCard, BookBar, Disclosure, Pulls, Closing } from "@/components/ui/Listing";
import { getContent } from "../../resources/content";
import { useLanguage } from "@/components/LanguageProvider";
import { translations } from "../../resources/translations";

export default function SaludPrevencionPage() {
  const { language, setLanguage } = useLanguage();
  const { openContact } = useContact();
  const [currentContent, setCurrentContent] = useState(getContent(language));

  useEffect(() => {
    setCurrentContent(getContent(language));
  }, [language]);

  const { person, social } = currentContent;

  const content = {
    es: {
      title: "Salud, Prevención, Pérdida y Control de Peso",
      subtitle: "Enfoque integral en la prevención y mejora de la salud",
      description: "Transforma tu salud con un enfoque integral que aborda la prevención, mejora de la composición corporal y optimización de tu bienestar general.",
      benefits: [
        "Prevención de obesidad y sobrepeso",
        "Reducción de inflamaciones intestinales",
        "Mejora de digestiones",
        "Mejora de la salud cardiovascular",
        "Síndrome metabólico",
        "Nutrición personalizada",
        "Pautas y recomendaciones deportivas"
      ],
      plans: [
        {
          title: "Plan de Salud y Prevención",
          price: "210€",
          period: "cada 3 meses",
          monthlyPrice: "70€",
          features: [
            "Programa semanal de nutrición personalizado, modificado y revisado cada mes",
            "Planes adaptados a tus gustos e intolerancias",
            "Resolución de dudas, contacto y seguimiento constante con Darío a través de email",
            "Reportes de seguimiento cada mes con medidas y sensaciones",
            "Recomendaciones y pautas de actividad física diaria"
          ]
        },
        {
          title: "Plan de Salud y Prevención INTEGRAL",
          price: "240€",
          period: "cada 3 meses",
          monthlyPrice: "80€",
          features: [
            "Programa semanal de nutrición personalizado, modificado cada 4 semanas y revisado cada 2",
            "Planes adaptados a tus gustos e intolerancias",
            "Resolución de dudas, contacto y seguimiento constante con Darío a través de email prioritario",
            "Reportes de seguimiento cada 4 semanas con medidas, fotos y sensaciones",
            "Plan de suplementación, recomendaciones, pautas y guía de actividad física diaria",
            "Videollamada cada mes para analizar juntos el proceso"
          ]
        }
      ],
      details: [
        {
          title: "Prevención de obesidad y sobrepeso y/o mejora de la composición corporal",
          description: "Evaluaremos tu porcentaje de grasa para diseñar un plan nutricional que promueva la quema de grasa, preserve o incremente músculo y mejore la firmeza de tu piel."
        },
        {
          title: "Reducción de problemas intestinales",
          description: "Molestias digestivas, fatiga, digestiones pesadas, estreñimiento, diarrea, incontinencia, inflamaciones y alteraciones en el estado de ánimo relacionadas con una inflamación persistente en el intestino que condicionan nuestro día a día."
        },
        {
          title: "Mejora de las digestiones",
          description: "Los gases, hinchazón, acidez y pesadez no tienen por qué formar parte de tu día a día. Analizaremos posibles intolerancias, desequilibrios enzimáticos o hábitos alimentarios poco adecuados para diseñar una estrategia que favorezca digestiones más ligeras, eficientes y sin molestias."
        },
        {
          title: "Salud cardiovascular",
          description: "La salud de tu corazón depende en gran medida de lo que comes. Si tienes colesterol elevado, padeces hipertensión u otros factores de riesgo, abordaremos tu alimentación para mejorar estos parámetros y proteger tu sistema cardiovascular."
        },
        {
          title: "Manejo del síndrome metabólico",
          description: "El síndrome metabólico engloba una serie de alteraciones (resistencia a la insulina, acumulación de grasa abdominal…) que aumentan el riesgo de enfermedades. Con una intervención nutricional bien diseñada, podemos ayudar a revertir progresivamente estos desequilibrios, mejorar tu composición corporal, recuperar la sensibilidad a la insulina y reducir los riesgos a largo plazo."
        }
      ],
      commitment: "El cuerpo necesita tiempo para adaptarse y poder mostrar resultados sólidos. Por ello, para lograr transformaciones reales y duraderas, es imprescindible comprometerse con un plan mínimo de 3 meses, solo así puedo asegurar el nivel de calidad, dedicación y calidez que mereces.",
      personalization: "Este programa es 100 % personalizado: aquí no encontrarás plantillas genéricas, soluciones \"copia-pega\" o dietas de cajón. Trabajo con un número muy limitado de plazas para poder dedicarte la atención exclusiva que mereces, tratando de que cada paso que des te encuentre siempre arropado por un profesional, de principio a fin, garantizando seguimiento, ajuste y apoyo constante.",
      support: "Tu compromiso de 3 meses incluye soporte continuo con revisiones y ajustes periódicos, exclusividad y plazas limitadas para que recibas un trato cercano y humano.",
      cta: "Si buscas un cambio real, este es tu momento."
    },
    en: {
      title: "Health, Prevention, Weight Loss and Control",
      subtitle: "Comprehensive approach to health prevention and improvement",
      description: "Transform your health with a comprehensive approach that addresses prevention, body composition improvement and optimization of your overall well-being.",
      benefits: [
        "Obesity and overweight prevention",
        "Reduction of intestinal inflammations",
        "Digestion improvement",
        "Cardiovascular health improvement",
        "Metabolic syndrome",
        "Personalized nutrition",
        "Sports guidelines and recommendations"
      ],
      plans: [
        {
          title: "Health and Prevention Plan",
          price: "210€",
          period: "every 3 months",
          monthlyPrice: "70€",
          features: [
            "Weekly personalized nutrition program, modified and reviewed monthly",
            "Plans adapted to your tastes and intolerances",
            "Doubt resolution, contact and constant follow-up with Darío via email",
            "Monthly follow-up reports with measurements and sensations",
            "Daily physical activity recommendations and guidelines"
          ]
        },
        {
          title: "COMPREHENSIVE Health and Prevention Plan",
          price: "240€",
          period: "every 3 months",
          monthlyPrice: "80€",
          features: [
            "Weekly personalized nutrition program, modified every 4 weeks and reviewed every 2",
            "Plans adapted to your tastes and intolerances",
            "Doubt resolution, contact and constant follow-up with Darío via priority email",
            "Follow-up reports every 4 weeks with measurements, photos and sensations",
            "Supplementation plan, recommendations, guidelines and daily physical activity guide",
            "Monthly video call to analyze the process together"
          ]
        }
      ],
      details: [
        {
          title: "Obesity and overweight prevention and/or body composition improvement",
          description: "We will evaluate your fat percentage to design a nutritional plan that promotes fat burning, preserves or increases muscle and improves skin firmness."
        },
        {
          title: "Reduction of intestinal problems",
          description: "Digestive discomfort, fatigue, heavy digestion, constipation, diarrhea, incontinence, inflammation and mood alterations related to persistent inflammation in the intestine that condition our daily lives."
        },
        {
          title: "Digestion improvement",
          description: "Gas, bloating, heartburn and heaviness don't have to be part of your daily life. We will analyze possible intolerances, enzymatic imbalances or inadequate eating habits to design a strategy that favors lighter, efficient and discomfort-free digestion."
        },
        {
          title: "Cardiovascular health",
          description: "Your heart health depends largely on what you eat. If you have high cholesterol, suffer from hypertension or other risk factors, we will address your diet to improve these parameters and protect your cardiovascular system."
        },
        {
          title: "Metabolic syndrome management",
          description: "Metabolic syndrome encompasses a series of alterations (insulin resistance, abdominal fat accumulation...) that increase the risk of diseases. With a well-designed nutritional intervention, we can help progressively reverse these imbalances, improve your body composition, recover insulin sensitivity and reduce long-term risks."
        }
      ],
      commitment: "The body needs time to adapt and be able to show solid results. Therefore, to achieve real and lasting transformations, it is essential to commit to a minimum 3-month plan, only then can I ensure the level of quality, dedication and warmth you deserve.",
      personalization: "This program is 100% personalized: here you won't find generic templates, copy-paste solutions or cookie-cutter diets. I work with a very limited number of spots to be able to give you the exclusive attention you deserve, ensuring that every step you take is always supported by a professional, from start to finish, guaranteeing follow-up, adjustment and constant support.",
      support: "Your 3-month commitment includes continuous support with periodic reviews and adjustments, exclusivity and limited spots so you receive close and human treatment.",
      cta: "If you're looking for real change, this is your moment."
    }
  };

  const currentPageContent = content[language as keyof typeof content];

  const t = translations[language as 'es' | 'en'] || translations.es;
  const es = language === 'es';

  const [plan, setPlan] = useState(0);
  const contact = () => openContact('salud-prevencion');
  const contactLabel = es ? 'Contactar' : 'Contact';
  const monthlyLabel = es ? 'por mes' : 'per month';
  const deltaLabel = es ? 'Mejorado en este plan' : 'Upgraded in this plan';
  const selectedPlan = currentPageContent.plans[plan];

  const booking = (
    <BookingCard
      plans={currentPageContent.plans}
      selected={plan}
      onSelect={setPlan}
      monthlyLabel={monthlyLabel}
      ctaLabel={contactLabel}
      onContact={contact}
      deltaLabel={deltaLabel}
    />
  );

  return (
    <>
      <ListingHero
        title={currentPageContent.title}
        subtitle={currentPageContent.subtitle}
        description={currentPageContent.description}
        homeLabel={es ? 'Inicio' : 'Home'}
        meta={serviceMeta[0]}
      />
      <Tabs
        meta={serviceMeta[0]}
        items={[
          { id: 'incluye', label: es ? 'Incluye' : 'Includes' },
          { id: 'planes', label: es ? 'Planes' : 'Plans' },
          { id: 'detalles', label: es ? 'Detalles' : 'Details' },
          { id: 'compromiso', label: es ? 'Compromiso' : 'Commitment' },
        ]}
      />
      <Listing
        aside={booking}
      >
        <Block id="incluye" index={1} label={es ? 'Incluye' : 'Includes'} title={es ? '¿Qué incluye este plan?' : 'What does this plan include?'}>
          <Includes items={currentPageContent.benefits} icons={['scales', 'virus', 'fork', 'heartbeat', 'dna', 'bowl', 'run']} />
        </Block>
        <Block id="planes" index={2} label={es ? 'Planes' : 'Plans'}>
          <PlanColumns plans={currentPageContent.plans} selected={plan} onSelect={setPlan} monthlyLabel={monthlyLabel} deltaLabel={deltaLabel} />
        </Block>
        <Block id="detalles" index={3} label={es ? 'Detalles' : 'Details'} title={es ? 'Servicios Detallados' : 'Detailed Services'}>
          <Disclosure
            items={currentPageContent.details.map((d) => ({ title: d.title, body: <p className="dm-text">{d.description}</p> }))}
          />
        </Block>
        <Block id="compromiso" index={4} label={es ? 'Compromiso' : 'Commitment'}>
          <Pulls
            items={[
              { label: es ? 'Compromiso' : 'Commitment', text: currentPageContent.commitment },
              { label: es ? 'Personalización' : 'Personalization', text: currentPageContent.personalization },
              { label: es ? 'Soporte' : 'Support', text: currentPageContent.support },
            ]}
          />
        </Block>
      </Listing>
      <BookBar
        primary={selectedPlan.price}
        secondary={`${selectedPlan.monthlyPrice} ${monthlyLabel} · ${selectedPlan.period}`}
        ctaLabel={contactLabel}
        onContact={contact}
        href="#planes"
        sheet={booking}
        sheetLabel={es ? 'Planes' : 'Plans'}
      />
      <Closing
        index={5}
        label={es ? 'Contacto' : 'Contact'}
        title={currentPageContent.cta}
        contactLabel={contactLabel}
        backLabel={t.backButton}
        onContact={contact}
      />
    </>
  );
}
