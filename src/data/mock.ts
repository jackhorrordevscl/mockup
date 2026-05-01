// ⚠️ DATOS TEMPORALES — Reemplazar con información real de la profesional
import type { MockData } from "@/types";

export const mockData: MockData = {
  professional: {
    name: "Dra. [Nombre Apellido]",
    title: "Psicóloga Clínica",
    registration: "Matrícula Nacional N.° [XXXXX]",
    bio: "Soy psicóloga clínica con más de 10 años de experiencia acompañando a personas en sus procesos de cambio y bienestar emocional. Mi trabajo se centra en crear un espacio seguro, sin juicios, donde puedas explorar lo que estás atravesando.",
    approach:
      "Trabajo desde un enfoque integrador con base en la Terapia Cognitivo-Conductual (TCC) y elementos de la psicología humanista. Cada proceso terapéutico es único y se adapta a las necesidades de la persona.",
    photo: "/images/profile-placeholder.jpg",
  },
  specialties: [
    {
      id: "ansiedad",
      title: "Ansiedad y estrés",
      description:
        "Acompañamiento en el manejo de la ansiedad generalizada, ataques de pánico y estrés crónico.",
      icon: "🧠",
    },
    {
      id: "depresion",
      title: "Depresión",
      description:
        "Trabajo terapéutico orientado a recuperar el bienestar emocional y la motivación vital.",
      icon: "🌱",
    },
    {
      id: "autoestima",
      title: "Autoestima e identidad",
      description:
        "Procesos de autoconocimiento para fortalecer la confianza y la identidad personal.",
      icon: "🪞",
    },
    {
      id: "vinculos",
      title: "Vínculos y relaciones",
      description:
        "Abordaje de dificultades en relaciones afectivas, familiares y sociales.",
      icon: "🤝",
    },
  ],
  services: [
    {
      id: "individual",
      title: "Sesión individual",
      description:
        "Espacio terapéutico personal para trabajar tus objetivos a tu ritmo.",
      modality: "ambas",
      duration: "50 minutos",
    },
    {
      id: "primera",
      title: "Primera consulta",
      description:
        "Sesión de evaluación inicial para conocernos y definir el proceso terapéutico.",
      modality: "ambas",
      duration: "60 minutos",
    },
  ],
  testimonials: [
    {
      id: "t1",
      initials: "M.G.",
      text: "El proceso terapéutico me ayudó a entender mis patrones de pensamiento y a manejar la ansiedad de una forma que nunca creí posible.",
      context: "Proceso de 8 meses",
    },
    {
      id: "t2",
      initials: "R.P.",
      text: "Encontré en este espacio la contención y las herramientas que necesitaba para atravesar un momento muy difícil de mi vida.",
      context: "Proceso de 6 meses",
    },
    {
      id: "t3",
      initials: "L.S.",
      text: "La consulta online me permitió continuar mi proceso sin interrupciones. Muy profesional y cercana.",
      context: "Modalidad online",
    },
  ],
  faqs: [
    {
      id: "f1",
      question: "¿Cómo sé si necesito psicoterapia?",
      answer:
        "Si estás atravesando una situación que te genera malestar sostenido, dificultades para funcionar en tu vida cotidiana o simplemente sientes que algo no está bien, consultar con un profesional es siempre una buena idea.",
    },
    {
      id: "f2",
      question: "¿Cuánto dura un proceso terapéutico?",
      answer:
        "Depende de cada persona y de los objetivos planteados. Algunos procesos son breves (2-3 meses) y otros son más extensos. Lo evaluamos juntos desde el inicio.",
    },
    {
      id: "f3",
      question: "¿Trabajan con obra social o prepaga?",
      answer:
        "Por el momento las sesiones son de forma particular. Podemos conversarlo en la primera consulta. [⚠️ Actualizar con información real]",
    },
    {
      id: "f4",
      question: "¿Las sesiones online son igual de efectivas?",
      answer:
        "Sí. La evidencia científica respalda la efectividad de la psicoterapia online. Es una modalidad cómoda, accesible y con los mismos resultados que la presencial.",
    },
  ],
  contact: {
    email: "contacto@ejemplo.com",
    phone: "+54 9 11 0000-0000",
    instagram: "https://instagram.com/[usuario]",
    linkedin: "https://linkedin.com/in/[usuario]",
    address: "[Dirección de consultorio]",
    city: "[Ciudad, País]",
    mapsUrl: "https://maps.google.com",
  },
};