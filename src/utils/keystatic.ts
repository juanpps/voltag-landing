import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import defaultSettings from '../data/settings.json';
import defaultPlans from '../data/plans.json';

const reader = createReader(process.cwd(), keystaticConfig);

export async function getSiteSettings() {
  try {
    const data = await reader.singletons.settings.read();
    if (data) return { ...defaultSettings, ...data };
  } catch {}
  return defaultSettings;
}

export async function getSiteMedia() {
  const defaults = {
    heroBg: '/uploads/site/hero-gym.webp',
    heroCard: '/uploads/gallery/voltag-fachada-noche.webp',
    aboutMain: '/uploads/site/about-founder.webp',
    aboutLeft: '/uploads/site/about-comunidad.webp',
    aboutRight: '/uploads/site/about-sin-sacrificio.webp',
    communityMain: '/uploads/site/community-familia.webp',
    communityTopRight: '/uploads/site/community-celebracion.webp',
    communityBottomRight: '/uploads/site/community-hug.webp',
  };
  try {
    const data = await reader.singletons.siteMedia.read();
    if (data) {
      return {
        heroBg: data.heroBg || defaults.heroBg,
        heroCard: data.heroCard || defaults.heroCard,
        aboutMain: data.aboutMain || defaults.aboutMain,
        aboutLeft: data.aboutLeft || defaults.aboutLeft,
        aboutRight: data.aboutRight || defaults.aboutRight,
        communityMain: data.communityMain || defaults.communityMain,
        communityTopRight: data.communityTopRight || defaults.communityTopRight,
        communityBottomRight: data.communityBottomRight || defaults.communityBottomRight,
      };
    }
  } catch {}
  return defaults;
}

export async function getKeystaticPlans() {
  try {
    const entries = await reader.collections.plans.all();
    if (entries.length > 0) {
      return entries
        .map((e) => ({
          id: e.slug,
          name: e.entry.name,
          order: e.entry.order ?? 99,
          category: e.entry.category ?? 'memberships',
          price: e.entry.price,
          period: e.entry.period,
          featured: Boolean(e.entry.featured),
          badge: e.entry.badge || '',
          mathTitle: e.entry.mathTitle || '',
          mathNote: e.entry.mathNote || '',
          features: [...(e.entry.features || [])],
          ctaText: e.entry.ctaText || 'Consultar',
          whatsappMsg: e.entry.whatsappMsg || `¡Hola Voltag! Quiero información sobre el plan ${e.entry.name}.`,
        }))
        .sort((a, b) => a.order - b.order);
    }
  } catch {}

  const shortIds = new Set(['01_dia', '02_semana', '03_quincena']);
  return defaultPlans.map((p, idx) => ({
    ...p,
    order: idx + 1,
    category: shortIds.has(p.id) ? 'short' : 'memberships',
    mathTitle: p.id === '04_mes' ? 'Equivale a $2.300 x día' : p.id === '06_semestre' ? 'Ahorras $64.000' : '',
    mathNote: p.id === '04_mes' ? 'Menos de lo que vale una botella de agua' : p.id === '06_semestre' ? 'El mes te sale a $58.300' : '',
  }));
}

export async function getKeystaticTrainers() {
  try {
    const entries = await reader.collections.trainers.all();
    if (entries.length > 0) {
      return entries
        .map((e) => ({
          slug: e.slug,
          name: e.entry.name,
          order: e.entry.order ?? 99,
          role: e.entry.role,
          photo: e.entry.photo || '/uploads/coaches/coach-garcia.webp',
          bio: e.entry.bio,
          specialties: [...(e.entry.specialties || [])],
        }))
        .sort((a, b) => a.order - b.order);
    }
  } catch {}

  return [
    {
      slug: 'garcia',
      name: 'García',
      order: 1,
      role: 'Head Coach — Fundador',
      photo: '/uploads/coaches/coach-garcia.webp',
      bio: 'Apasionado por el fitness y la transformación personal. Fundador de Voltag Gym con años de experiencia en entrenamiento de fuerza, hipertrofia y acondicionamiento físico.',
      specialties: ['Fuerza', 'Hipertrofia', 'Nutrición'],
    },
    {
      slug: 'bernardo-serna',
      name: 'Bernardo Serna',
      order: 2,
      role: 'Personal Trainer',
      photo: '/uploads/coaches/coach-bernardo.webp',
      bio: 'Entrenador certificado especializado en transformación corporal, técnica segura y entrenamiento funcional. Tu guía desde el día uno para alcanzar resultados reales.',
      specialties: ['Funcional', 'Cardio', 'Resistencia'],
    },
  ];
}

export async function getKeystaticGallery() {
  try {
    const entries = await reader.collections.gallery.all();
    if (entries.length > 0) {
      return entries
        .map((e) => ({
          slug: e.slug,
          label: e.entry.label,
          order: e.entry.order ?? 99,
          image: e.entry.image || '/uploads/gallery/gym-interior-new.webp',
          alt: e.entry.alt || e.entry.label,
          size: e.entry.size || 'normal',
          focalPoint: e.entry.focalPoint || 'center 22%',
        }))
        .sort((a, b) => a.order - b.order);
    }
  } catch {}

  return [
    { slug: 'zona-musculacion', label: 'Zona Musculación Pro', order: 1, image: '/uploads/gallery/gym-interior-new.jpg', alt: 'Piso de musculación y mancuernas con iluminación hexagonal en Voltag Gym', size: 'wide', focalPoint: 'center center' },
    { slug: 'entreno-en-vivo', label: 'Entreno en Vivo', order: 2, image: '/uploads/gallery/voltag-entreno-activo.jpg', alt: 'Sesión real de entrenamiento funcional y pesas en Voltag Gym Manzanares', size: 'normal', focalPoint: 'center 22%' },
    { slug: 'peso-libre', label: 'Peso Libre & Fuerza', order: 3, image: '/uploads/gallery/voltag-peso-libre-team.jpg', alt: 'Atletas de Voltag Gym en la zona de mancuernas y peso libre', size: 'normal', focalPoint: 'center 22%' },
    { slug: 'sede-manzanares', label: 'Sede Manzanares · 2 Pisos', order: 4, image: '/uploads/gallery/voltag-fachada-noche.jpg', alt: 'Fachada nocturna de Voltag Gym con aviso luminoso en Manzanares Sector 17', size: 'tall', focalPoint: 'center center' },
    { slug: 'asesoria-personalizada', label: 'Asesoría Personalizada', order: 5, image: '/uploads/gallery/garcia-personal-training.jpg', alt: 'Entrenamiento guiado con entrenador certificado en Voltag Gym', size: 'normal', focalPoint: 'center 22%' },
    { slug: 'tu-gym-en-el-barrio', label: 'Tu Gym en el Barrio', order: 6, image: '/uploads/gallery/voltag-atardecer-sede.jpg', alt: 'Exterior de Voltag Gym al atardecer en Manzanares Sector 17, Candelaria', size: 'normal', focalPoint: 'center 65%' },
    { slug: 'suplementos', label: 'Suplementos', order: 7, image: '/uploads/gallery/gallery-supplements.jpg', alt: 'Estación de suplementos deportivos y bebidas energizantes', size: 'normal', focalPoint: 'center center' },
    { slug: 'poder-voltag', label: 'Poder Voltag', order: 8, image: '/uploads/gallery/garcia-brand.jpg', alt: 'Espíritu y marca Voltag Gym en Manzanares Candelaria', size: 'wide', focalPoint: 'center center' },
  ];
}
