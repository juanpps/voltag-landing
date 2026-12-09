import { config, fields, collection, singleton } from '@keystatic/core';

const isProd = import.meta.env.PROD;

export default config({
  storage: isProd
    ? {
        kind: 'cloud',
      }
    : {
        kind: 'local',
      },
  cloud: {
    project: import.meta.env.PUBLIC_KEYSTATIC_CLOUD_PROJECT || 'juanpps/voltag-landing',
  },
  ui: {
    brand: {
      name: '⚡ Voltag Gym — Mi Panel',
    },
    navigation: {
      '💰 Precios y Promos': ['plans', 'promotions'],
      '📸 Fotos de la Web': ['siteMedia', 'gallery'],
      '🏋️ Equipo y Datos': ['trainers', 'settings'],
    },
  },
  singletons: {
    settings: singleton({
      label: '📍 Horarios, WhatsApp y Redes',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        whatsapp: fields.text({
          label: 'Número de WhatsApp',
          description: 'Escríbelo con 57 adelante y sin espacios ni signos. Ejemplo: 573180046952',
          defaultValue: '573180046952',
        }),
        address: fields.text({
          label: 'Dirección del Gimnasio',
          description: 'Aparece en el inicio, ubicación y pie de página.',
          defaultValue: 'Cl 12 # 20 Oeste - 10, Manzanares Sector 17, Candelaria',
        }),
        mapsUrl: fields.url({
          label: 'Link de Google Maps',
          description: 'A donde lleva el botón "Cómo llegar / Mapa".',
          defaultValue: 'https://maps.app.goo.gl/oDdrQTzTKmmzR4d96',
        }),
        instagram: fields.url({
          label: 'Link de Instagram',
          defaultValue: 'https://www.instagram.com/voltag_gym',
        }),
        tiktok: fields.url({
          label: 'Link de TikTok',
          defaultValue: 'https://www.tiktok.com/@voltag_gym',
        }),
        scheduleWeekdays: fields.text({
          label: 'Horario de Lunes a Viernes',
          defaultValue: 'Lunes a Viernes: 5:30 AM – 10:00 PM (Jornada continua)',
        }),
        scheduleSaturday: fields.text({
          label: 'Horario de Sábados',
          defaultValue: 'Sábados: 8:00 AM – 2:00 PM',
        }),
        scheduleSunday: fields.text({
          label: 'Horario de Domingos y Festivos',
          defaultValue: 'Domingos y Festivos: Cerrado',
        }),
      },
    }),

    promotions: singleton({
      label: '🔥 Anuncio / Promoción Especial',
      path: 'src/content/promotions',
      format: { data: 'json' },
      schema: {
        modalActive: fields.checkbox({
          label: 'Mostrar anuncio emergente al entrar a la página',
          description: 'Activa esta casilla solo cuando tengas una promo activa (ej: 2x1 o descuento del mes).',
          defaultValue: false,
        }),
        modalTitle: fields.text({
          label: 'Título de la promoción',
          description: 'Corto y llamativo. Ejemplo: ¡Promo del Mes Sin Matrícula!',
          defaultValue: '¡Entrena Sin Excusas!',
        }),
        modalText: fields.text({
          label: 'Explicación de la promoción',
          multiline: true,
          defaultValue: 'Paga tu mensualidad sin matrícula y recibe asesoría de rutina personalizada con nuestros coaches.',
        }),
        modalImage: fields.image({
          label: 'Foto o flyer de la promoción (opcional)',
          description: 'Si tienes un flyer hecho en Canva o una foto especial, súbela aquí.',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        modalCta: fields.text({
          label: 'Texto del botón',
          defaultValue: 'Quiero esta promo por WhatsApp',
        }),
        modalLink: fields.url({
          label: 'Enlace del botón',
          description: 'Normalmente tu enlace directo de WhatsApp.',
          defaultValue: 'https://wa.me/573180046952?text=Hola%20Voltag!%20Quiero%20aprovechar%20la%20promocion',
        }),
      },
    }),

    siteMedia: singleton({
      label: '🖼️ Fotos Principales (Portada)',
      path: 'src/content/site-media',
      format: { data: 'json' },
      schema: {
        heroBg: fields.image({
          label: '1. Fondo grande del Inicio (Portada)',
          description: 'Es la foto oscura de fondo que se ve apenas abren la página. Ideal en formato horizontal.',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        heroCard: fields.image({
          label: '2. Foto destacada derecha del Inicio (Fachada)',
          description: 'La foto principal dentro de la tarjeta de la derecha al entrar a la web.',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        aboutMain: fields.image({
          label: '3. Sección Nosotros — Foto superior grande',
          description: 'Aparece en la sección "El Gym Que Tu Barrio Merecía".',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        aboutLeft: fields.image({
          label: '4. Sección Nosotros — Foto inferior izquierda',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        aboutRight: fields.image({
          label: '5. Sección Nosotros — Foto inferior derecha',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        communityMain: fields.image({
          label: '6. Sección Comunidad — Foto grande izquierda',
          description: 'La foto principal de "Más Que Un Gym, Somos Familia".',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        communityTopRight: fields.image({
          label: '7. Sección Comunidad — Foto derecha arriba',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
        communityBottomRight: fields.image({
          label: '8. Sección Comunidad — Foto derecha abajo',
          directory: 'public/uploads/site',
          publicPath: '/uploads/site/',
        }),
      },
    }),
  },

  collections: {
    plans: collection({
      label: '💵 Planes y Precios',
      slugField: 'name',
      path: 'src/content/plans/*',
      format: { data: 'json' },
      columns: ['name', 'price', 'category', 'featured'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Nombre del Plan',
            description: 'Ejemplo: Mes, Semestre, Plan Pareja, Día',
          },
          slug: {
            label: 'Identificador interno (no necesitas cambiarlo)',
          },
        }),
        price: fields.text({
          label: 'Precio que se muestra',
          description: 'Solo el valor corto sin el signo $. Ejemplo: 69K, 250K, 350K, 10K',
        }),
        period: fields.text({
          label: 'Duración',
          description: 'Ejemplo: /mes, /semestre, /día, c/u por mes',
        }),
        category: fields.select({
          label: '¿En qué pestaña va este plan?',
          options: [
            { label: 'Planes Mensuales y Ahorro (Principal)', value: 'memberships' },
            { label: 'Pases Cortos (Día, Semana, Quincena)', value: 'short' },
          ],
          defaultValue: 'memberships',
        }),
        featured: fields.checkbox({
          label: 'Resaltar en rojo como "Más Popular"',
          description: 'Recomendado activar solo en 1 plan (ej: Mes).',
          defaultValue: false,
        }),
        badge: fields.text({
          label: 'Etiqueta arriba de la tarjeta (opcional)',
          description: 'Ejemplo: Más Popular, Ahorro, Mejor Valor, Dúo',
        }),
        mathTitle: fields.text({
          label: 'Texto de ahorro destacado (opcional)',
          description: 'Ejemplo: Equivale a $2.300 x día  o  Ahorras $64.000',
        }),
        mathNote: fields.text({
          label: 'Frase debajo del ahorro (opcional)',
          description: 'Ejemplo: El mes te sale a $58.300',
        }),
        features: fields.array(fields.text({ label: 'Beneficio' }), {
          label: '¿Qué incluye este plan?',
          description: 'Agrega o edita cada punto de la lista con chulito rojo.',
          itemLabel: (props) => props.value || 'Nuevo beneficio',
        }),
        ctaText: fields.text({
          label: 'Texto del botón',
          defaultValue: 'Empezar Ahora',
        }),
        whatsappMsg: fields.text({
          label: 'Mensaje automático que llega a tu WhatsApp',
          description: 'Cuando el cliente toca el botón, te llega este mensaje escrito.',
        }),
        order: fields.integer({
          label: 'Posición en la lista (1 va primero)',
          defaultValue: 1,
        }),
      },
    }),

    trainers: collection({
      label: '💪 Entrenadores',
      slugField: 'name',
      path: 'src/content/trainers/*',
      format: { data: 'json' },
      columns: ['name', 'role', 'order'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Nombre del Entrenador',
            description: 'Ejemplo: García, Bernardo Serna',
          },
          slug: {
            label: 'Identificador interno (no necesitas cambiarlo)',
          },
        }),
        role: fields.text({
          label: 'Cargo o Rol',
          description: 'Ejemplo: Head Coach — Fundador  o  Personal Trainer',
        }),
        photo: fields.image({
          label: 'Foto del Entrenador',
          description: 'Sube una nueva foto aquí cuando quieras cambiarla.',
          directory: 'public/uploads/coaches',
          publicPath: '/uploads/coaches/',
        }),
        bio: fields.text({
          label: 'Descripción corta del entrenador',
          multiline: true,
        }),
        specialties: fields.array(fields.text({ label: 'Especialidad' }), {
          label: 'Especialidades (etiquetas)',
          description: 'Ejemplo: Fuerza, Funcional, Nutrición',
          itemLabel: (props) => props.value || 'Especialidad',
        }),
        order: fields.integer({
          label: 'Posición (1 aparece a la izquierda)',
          defaultValue: 1,
        }),
      },
    }),

    gallery: collection({
      label: '📷 Galería de Fotos',
      slugField: 'label',
      path: 'src/content/gallery/*',
      format: { data: 'json' },
      columns: ['label', 'size', 'order'],
      schema: {
        label: fields.slug({
          name: {
            label: 'Título de la foto',
            description: 'Texto corto que aparece sobre la foto. Ej: Zona Musculación, Sede 2 Pisos',
          },
          slug: {
            label: 'Identificador interno (no necesitas cambiarlo)',
          },
        }),
        image: fields.image({
          label: 'Subir o cambiar foto',
          description: 'Elige una foto desde tu celular o computador.',
          directory: 'public/uploads/gallery',
          publicPath: '/uploads/gallery/',
        }),
        size: fields.select({
          label: 'Tamaño en la galería',
          description: 'Usa "Alto" para fotos verticales como la fachada y "Ancho" para fotos panorámicas.',
          options: [
            { label: 'Normal (cuadro estándar)', value: 'normal' },
            { label: 'Ancho (ocupa 2 columnas)', value: 'wide' },
            { label: 'Alto (ocupa 2 filas — ideal vertical)', value: 'tall' },
          ],
          defaultValue: 'normal',
        }),
        focalPoint: fields.select({
          label: 'Enfoque de la foto (para no cortar rostros)',
          options: [
            { label: 'Enfocar arriba (ideal para personas)', value: 'center 22%' },
            { label: 'Enfocar al centro', value: 'center center' },
            { label: 'Enfocar abajo (ideal para fachadas)', value: 'center 65%' },
          ],
          defaultValue: 'center 22%',
        }),
        alt: fields.text({
          label: 'Descripción para Google (opcional)',
          description: 'Una frase corta describiendo qué se ve en la foto.',
        }),
        order: fields.integer({
          label: 'Orden en la galería (1 va primero)',
          defaultValue: 1,
        }),
      },
    }),
  },
});
