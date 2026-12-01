"use client";

import { useState, useEffect } from "react";
import { useContact } from "@/components";
import { serviceMeta } from "@/components/ui/services";
import { ListingHero, Tabs, Listing, Block, Includes, Checks, PlanColumns, BookingCard, InfoCard, BookBar, Disclosure, Pulls, Closing } from "@/components/ui/Listing";
import { getContent } from "../../resources/content";
import { useLanguage } from "@/components/LanguageProvider";
import { translations } from "../../resources/translations";

export default function NutricionDeporteOnlinePage() {
  const { language, setLanguage } = useLanguage();
  const { openContact } = useContact();
  const [currentContent, setCurrentContent] = useState(getContent(language));

  useEffect(() => {
    setCurrentContent(getContent(language));
  }, [language]);

  const { person, social } = currentContent;

  const content = {
    es: {
      title: "Salud, Nutrición y Deporte Online",
      subtitle: "Optimiza tu rendimiento deportivo y composición corporal",
      description: "Mejora tu composición corporal, aumenta masa muscular y optimiza tu rendimiento deportivo con coaching nutricional y deportivo personalizado.",
      benefits: [
        "Mejora de la composición corporal",
        "Aumento de masa muscular",
        "Coaching nutricional y deportivo personalizado",
        "Protocolo a medida detallado y específico"
      ],
      plans: [
        {
          title: "Plan de Salud, Nutrición y Deporte Online",
          price: "240€",
          period: "cada 3 meses",
          monthlyPrice: "80€",
          features: [
            "Programa semanal de nutrición personalizado, modificado y revisado cada mes",
            "Planes adaptados a tus gustos e intolerancias",
            "Resolución de dudas, contacto y seguimiento constante con Darío a través de email prioritario",
            "Reportes de seguimiento cada 4 semanas con medidas, fotos y sensaciones",
            "Plan de suplementación a medida",
            "Recomendaciones, pautas y guía especializada de actividad física diaria",
            "Videollamada cada mes para analizar juntos el proceso"
          ]
        },
        {
          title: "Plan de Salud, Nutrición y Deporte Online INTEGRAL",
          price: "300€",
          period: "cada 3 meses",
          monthlyPrice: "100€",
          features: [
            "Programa semanal de nutrición personalizado, modificado cada 4 semanas y revisado cada 2",
            "Planes adaptados a tus gustos e intolerancias",
            "Resolución de dudas, contacto y seguimiento constante con Darío a través de email prioritario y Chat WhatsApp para cualquier urgencia",
            "Reportes de seguimiento cada 15 días con medidas, fotos y sensaciones",
            "Plan de suplementación a medida",
            "En mujeres, el programa nutricional será estructurados en función del periodo menstrual (fase folicular, fase lútea)",
            "Recomendaciones, pautas y guía especializada de actividad física diaria",
            "Videollamada cada 4 semanas para analizar juntos el proceso"
          ]
        }
      ],
      details: [
        {
          title: "Mejora de la composición corporal",
          description: "Evaluaremos tu porcentaje de masa grasa y masa grasa para diseñar un plan nutricional que promueva la quema de grasa, incremente el músculo y mejore la fuerza, la resistencia y/o nuestra capacidad atlética."
        },
        {
          title: "Protocolo nutricional detallado",
          description: "Nutrición de precisión con alimentos y cantidades específicas destinados a no solo mejorar tu salud y composición sino también tu rendimiento deportivo."
        },
        {
          title: "Guía de actividad personalizada",
          description: "Enfocada a tus objetivos, adaptada a tu día a día para que sea esta la que encaje en tu día y no al revés. Vídeos ilustrativos sobre el entrenamiento para no sentirte perdido."
        },
        {
          title: "Seguimiento y coaching personalizado",
          description: "Videollamadas para analizar juntos sensaciones, progreso, objetivos, metas, comidas y entrenamientos."
        }
      ],
      commitment: "El cuerpo necesita tiempo para adaptarse y poder mostrar resultados sólidos. Por ello, para lograr transformaciones reales y duraderas, es imprescindible comprometerse con un plan mínimo de 3 meses, solo así puedo asegurar el nivel de calidad, dedicación y calidez que mereces.",
      personalization: "Este programa es 100 % personalizado: aquí no encontrarás plantillas genéricas, soluciones \"copia-pega\" o dietas de cajón. Trabajo con un número muy limitado de plazas para poder dedicarte la atención exclusiva que mereces, tratando de que cada paso que des te encuentre siempre arropado por un profesional, de principio a fin, garantizando seguimiento, ajuste y apoyo constante.",
      support: "Tu compromiso de 3 meses incluye soporte continuo con revisiones y ajustes periódicos, exclusividad y plazas limitadas para que recibas un trato cercano y humano.",
      cta: "Si buscas un cambio real, este es tu momento."
    },
    en: {
      title: "Health, Nutrition and Online Sports",
      subtitle: "Optimize your sports performance and body composition",
      description: "Improve your body composition, increase muscle mass and optimize your sports performance with personalized nutritional and sports coaching.",
      benefits: [
        "Body composition improvement",
        "Muscle mass increase",
        "Personalized nutritional and sports coaching",
        "Detailed and specific custom protocol"
      ],
      plans: [
        {
          title: "Health, Nutrition and Online Sports Plan",
          price: "240€",
          period: "every 3 months",
          monthlyPrice: "80€",
          features: [
            "Weekly personalized nutrition program, modified and reviewed monthly",
            "Plans adapted to your tastes and intolerances",
            "Doubt resolution, contact and constant follow-up with Darío via priority email",
            "Follow-up reports every 4 weeks with measurements, photos and sensations",
            "Custom supplementation plan",
            "Specialized recommendations, guidelines and daily physical activity guide",
            "Monthly video call to analyze the process together"
          ]
        },
        {
          title: "COMPREHENSIVE Health, Nutrition and Online Sports Plan",
          price: "300€",
          period: "every 3 months",
          monthlyPrice: "100€",
          features: [
            "Weekly personalized nutrition program, modified every 4 weeks and reviewed every 2",
            "Plans adapted to your tastes and intolerances",
            "Doubt resolution, contact and constant follow-up with Darío via priority email and WhatsApp Chat for any emergency",
            "Follow-up reports every 15 days with measurements, photos and sensations",
            "Custom supplementation plan",
            "In women, the nutritional program will be structured according to the menstrual period (follicular phase, luteal phase)",
            "Specialized recommendations, guidelines and daily physical activity guide",
            "Video call every 4 weeks to analyze the process together"
          ]
        }
      ],
      details: [
        {
          title: "Body composition improvement",
          description: "We will evaluate your fat mass and fat percentage to design a nutritional plan that promotes fat burning, increases muscle and improves strength, endurance and/or our athletic capacity."
        },
        {
          title: "Detailed nutritional protocol",
          description: "Precision nutrition with specific foods and quantities aimed at not only improving your health and composition but also your sports performance."
        },
        {
          title: "Personalized activity guide",
          description: "Focused on your objectives, adapted to your daily life so that it fits into your day and not the other way around. Illustrative videos about training so you don't feel lost."
        },
        {
          title: "Personalized follow-up and coaching",
          description: "Video calls to analyze together sensations, progress, objectives, goals, meals and training."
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
  const contact = () => openContact('nutricion-deporte');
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
        meta={serviceMeta[1]}
      />
      <Tabs
        meta={serviceMeta[1]}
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
          <Includes items={currentPageContent.benefits} icons={['scales', 'barbell', 'user', 'clipboard']} />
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
        statement={currentPageContent.cta}
        title={t.sportsCtaTitle}
        subtitle={t.sportsCtaSubtitle}
        contactLabel={t.contactButton}
        backLabel={t.backButton}
        onContact={contact}
      />
    </>
  );
}
