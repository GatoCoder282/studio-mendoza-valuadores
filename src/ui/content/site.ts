/**
 * UI content — marketing copy (Spanish, persuasive, no placeholders).
 * Centralised so wording stays consistent and easy to refine.
 */

import type { LucideIcon } from 'lucide-react';
import {
  Building2,
  ClipboardCheck,
  Handshake,
  ShieldCheck,
  Clock,
  UserRound,
  Store,
  Briefcase,
  Warehouse,
  TreePine,
  FileSearch,
  PhoneCall,
  FileCheck2,
} from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Propiedades', href: '#propiedades' },
  { label: 'Asesores', href: '#asesores' },
  { label: 'Cotizador', href: '#cotizador' },
  { label: 'Proceso', href: '#proceso' },
];

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: readonly string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    icon: Building2,
    title: 'Avalúos comerciales',
    description:
      'Determinamos el valor real de mercado de tu propiedad con metodología certificada y respaldo técnico.',
    highlights: ['Locales y oficinas', 'Bodegas y terrenos', 'Inspección en sitio'],
  },
  {
    icon: ClipboardCheck,
    title: 'Informes profesionales',
    description:
      'Reportes técnicos claros y bien fundamentados, listos para bancos, notarías, juicios y decisiones de inversión.',
    highlights: ['Validez legal y técnica', 'Documentación fotográfica', 'Memoria de cálculo'],
  },
  {
    icon: Handshake,
    title: 'Experiencia y confianza',
    description:
      'Valuadores certificados y un enfoque personalizado: te acompañamos antes, durante y después del avalúo.',
    highlights: ['Trato directo', 'Asesoría sin compromiso', 'Confidencialidad'],
  },
];

export interface PropertyHighlight {
  icon: LucideIcon;
  label: string;
  description: string;
}

export const PROPERTY_HIGHLIGHTS: readonly PropertyHighlight[] = [
  { icon: Store, label: 'Locales', description: 'Comerciales y a la calle' },
  { icon: Briefcase, label: 'Oficinas', description: 'Administrativas y consultorios' },
  { icon: Warehouse, label: 'Bodegas', description: 'Galpones y depósitos' },
  { icon: TreePine, label: 'Terrenos', description: 'Urbanos y comerciales' },
];

export interface TrustValue {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const TRUST_VALUES: readonly TrustValue[] = [
  {
    icon: ShieldCheck,
    title: 'Valores justos y competitivos',
    description:
      'Tasaciones objetivas, alineadas al mercado real. Sin valores inflados ni sorpresas: solo cifras que puedes defender.',
  },
  {
    icon: Clock,
    title: 'Entrega oportuna',
    description:
      'Cumplimos los plazos acordados. Recibes tu informe a tiempo para no frenar tu venta, crédito o trámite.',
  },
  {
    icon: UserRound,
    title: 'Atención personalizada',
    description:
      'Hablas directamente con la Arq. Pilar Mendoza. Resolvemos tus dudas y adaptamos el avalúo a tu objetivo.',
  },
];

export interface ProcessStep {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    icon: PhoneCall,
    step: '01',
    title: 'Contacto y cotización',
    description:
      'Nos escribes por WhatsApp con los datos de tu propiedad y recibes una cotización clara, sin compromiso.',
  },
  {
    icon: FileSearch,
    step: '02',
    title: 'Inspección técnica',
    description:
      'Coordinamos la visita. Relevamos características, ubicación y estado para sustentar un valor preciso.',
  },
  {
    icon: FileCheck2,
    step: '03',
    title: 'Informe con respaldo',
    description:
      'Entregamos el avalúo con memoria de cálculo, fotografías y validez técnica para tus decisiones.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    question: '¿Para qué sirve un avalúo comercial?',
    answer:
      'Te da el valor de mercado respaldado de tu propiedad para vender, comprar, gestionar un crédito hipotecario, repartir bienes, resolver temas legales o tomar decisiones de inversión con seguridad.',
  },
  {
    question: '¿El informe tiene validez para bancos y trámites?',
    answer:
      'Sí. Cada informe se elabora con metodología técnica, memoria de cálculo y documentación fotográfica, de modo que sirva ante entidades financieras, notarías y procesos legales.',
  },
  {
    question: '¿Cuánto tarda la entrega?',
    answer:
      'Depende del tipo y tamaño de la propiedad, pero trabajamos con plazos cortos y los acordamos contigo desde el inicio. La entrega oportuna es uno de nuestros compromisos.',
  },
  {
    question: '¿Tienen precios especiales para asesores inmobiliarios?',
    answer:
      'Sí. Contamos con tarifas preferenciales y tiempos de respuesta ágiles para asesores y agencias que trabajan con nosotros de forma recurrente. Escríbenos y te contamos los detalles.',
  },
];

export interface StatItem {
  value: string;
  label: string;
}

export const STATS: readonly StatItem[] = [
  { value: '100%', label: 'Avalúos con respaldo técnico' },
  { value: '24 h', label: 'Respuesta a tu cotización' },
  { value: '4', label: 'Tipos de propiedad cubiertos' },
  { value: '1:1', label: 'Atención directa con la valuadora' },
];
