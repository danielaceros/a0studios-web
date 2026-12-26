export type BlogMemoryEntry = {
  slug: string;
  keyword: string;
  intent: string;
  createdAt: string;
  status: "draft" | "published";
  notes?: string;
};

export const blogMemory: BlogMemoryEntry[] = [
  {
    slug: "estudio-grabacion-madrid-precios",
    keyword: "estudios de grabacion madrid precios",
    intent: "comercial",
    createdAt: "2026-03-17",
    status: "published",
    notes:
      "Tema inicial del blog de A0Studios. Evitar repetir la misma intención de precio/estudio sin revisar primero esta URL.",
  },
  {
    slug: "grabar-podcast-madrid-estudio",
    keyword: "grabar podcast madrid estudio",
    intent: "comercial",
    createdAt: "2026-03-22",
    status: "published",
    notes:
      "Post de prueba real para validar el circuito completo de autopublicación en A0Studios sin depender de aprobación manual.",
  },
  {
    slug: "como-preparar-sesion-grabacion-contenido-madrid",
    keyword: "como preparar sesion grabacion contenido madrid",
    intent: "informacional",
    createdAt: "2026-05-27",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #1. Imágenes Unsplash.",
  },
  {
    slug: "que-es-un-rooftop-studio-contenido-marca",
    keyword: "rooftop studio contenido marca",
    intent: "informacional",
    createdAt: "2026-05-28",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #2. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "grabacion-reels-madrid-que-necesitas",
    keyword: "grabacion reels madrid",
    intent: "informacional",
    createdAt: "2026-05-29",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #3. Imágenes Unsplash.",
  },
  {
    slug: "podcast-con-video-contexto-visual-audio",
    keyword: "podcast con video contexto visual",
    intent: "informacional",
    createdAt: "2026-06-01",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #4. Imágenes Unsplash.",
  },
  {
    slug: "como-grabar-contenido-semanas-en-una-manana",
    keyword: "grabar contenido semanas una manana",
    intent: "informacional",
    createdAt: "2026-06-02",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #5. Imágenes Unsplash.",
  },
  {
    slug: "estudio-grabacion-vs-grabar-en-oficina",
    keyword: "estudio de grabacion vs grabar en oficina",
    intent: "informacional",
    createdAt: "2026-06-03",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #6. Imágenes Unsplash.",
  },
  {
    slug: "contenido-autoridad-linkedin-formatos-madrid",
    keyword: "contenido autoridad linkedin formatos madrid",
    intent: "informacional",
    createdAt: "2026-06-04",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #7. Imágenes Pexels/Unsplash.",
  },
  {
    slug: "vsl-linkedin-estructura-duracion-como-grabarlo",
    keyword: "vsl para linkedin",
    intent: "informacional",
    createdAt: "2026-06-05",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #8. Imágenes Unsplash.",
  },
  {
    slug: "como-hacer-un-day-in-studio-marcas-personales",
    keyword: "day in studio marcas personales",
    intent: "informacional",
    createdAt: "2026-06-08",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #9. Imágenes Unsplash.",
  },
  {
    slug: "reels-verticales-empresa-ceos",
    keyword: "reels verticales empresa ceos",
    intent: "informacional",
    createdAt: "2026-06-09",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #10. Imágenes Pexels/Unsplash.",
  },
  {
    slug: "grabacion-multicamara-podcast-que-aporta",
    keyword: "grabacion multicamara podcast",
    intent: "informacional",
    createdAt: "2026-06-10",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #11. Imágenes Unsplash.",
  },
  {
    slug: "como-usar-teleprompter-sin-parecer-robot",
    keyword: "como usar teleprompter sin parecer robot",
    intent: "informacional",
    createdAt: "2026-06-11",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #12. Imágenes Unsplash.",
  },
  {
    slug: "iluminacion-grabacion-contenido-basicos",
    keyword: "iluminacion grabacion contenido",
    intent: "informacional",
    createdAt: "2026-06-12",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #13. Imágenes Unsplash.",
  },
  {
    slug: "microfonos-podcast-entrevistas-tipos",
    keyword: "microfonos para podcast y entrevistas",
    intent: "informacional",
    createdAt: "2026-06-15",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #14. Imágenes Unsplash.",
  },
  {
    slug: "grabacion-cursos-online-madrid",
    keyword: "grabacion cursos online madrid",
    intent: "informacional",
    createdAt: "2026-06-16",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #15. Imágenes Unsplash.",
  },
  {
    slug: "contenido-youtube-shorts-sesion-estudio",
    keyword: "contenido youtube shorts sesion estudio",
    intent: "informacional",
    createdAt: "2026-06-17",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #16. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "que-grabar-jornada-intensiva-contenido",
    keyword: "jornada intensiva de contenido",
    intent: "informacional",
    createdAt: "2026-06-18",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #17. Imágenes Unsplash.",
  },
  {
    slug: "como-preparar-invitado-grabar-podcast",
    keyword: "como preparar invitado grabar podcast",
    intent: "informacional",
    createdAt: "2026-06-19",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #18. Imágenes Unsplash.",
  },
  {
    slug: "edicion-video-rapida-vs-edicion-que-convierte",
    keyword: "edicion de video rapida vs edicion que convierte",
    intent: "informacional",
    createdAt: "2026-06-23",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #19. Imágenes Unsplash.",
  },
  {
    slug: "cuando-contratar-produccion-completa-vs-solo-grabacion",
    keyword: "cuando contratar produccion completa vs solo grabacion",
    intent: "informacional",
    createdAt: "2026-06-24",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #20. Imágenes Unsplash.",
  },
  {
    slug: "contenido-recurrente-marca-constancia",
    keyword: "contenido recurrente para marca",
    intent: "informacional",
    createdAt: "2026-06-25",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #21. Imágenes Unsplash.",
  },
  {
    slug: "grabacion-testimonios-casos-exito-empresa",
    keyword: "grabacion de testimonios para empresa",
    intent: "informacional",
    createdAt: "2026-06-26",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #22. Imágenes Unsplash.",
  },
  {
    slug: "como-optimizar-sesion-podcast-clips-redes",
    keyword: "como optimizar sesion podcast clips redes",
    intent: "informacional",
    createdAt: "2026-06-30",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #23. Imágenes Unsplash.",
  },
  {
    slug: "audio-profesional-video-microfono-segun-formato",
    keyword: "audio profesional para video que microfono usar",
    intent: "informacional",
    createdAt: "2026-07-01",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (token expirado). Fallback evergreen #24. Imágenes Unsplash.",
  },
  {
    slug: "content-day-como-sacarle-el-maximo-partido",
    keyword: "content day",
    intent: "informacional",
    createdAt: "2026-07-02",
    status: "published",
    notes: "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant, requiere reautorización manual). Fallback evergreen #25 (última de la lista). Imágenes Unsplash.",
  },
  {
    slug: "video-corporativo-web-grabacion-estudio",
    keyword: "video corporativo para la web",
    intent: "informacional",
    createdAt: "2026-07-03",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, requiere reautorización manual). Lista de fallback evergreen (25 temas) agotada tras el post anterior — tema original en la misma línea temática. Imágenes Unsplash.",
  },
  {
    slug: "grabacion-spots-publicitarios-estudio",
    keyword: "grabacion de spots publicitarios",
    intent: "informacional",
    createdAt: "2026-07-06",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 3 ejecuciones, requiere reautorización manual). Lista de fallback evergreen (25 temas) agotada — tema original nuevo en la línea de producción publicitaria/corporativa. Imágenes Unsplash.",
  },
  {
    slug: "fondos-decorados-grabacion-contenido",
    keyword: "fondos y decorados para grabar contenido",
    intent: "informacional",
    createdAt: "2026-07-07",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 4 ejecuciones, requiere reautorización manual). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre fondos/decorados de grabación. Imágenes Unsplash.",
  },
  {
    slug: "camara-grabar-contenido-marca",
    keyword: "camara para grabar contenido de marca",
    intent: "informacional",
    createdAt: "2026-07-08",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 5 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre elección de cámara para grabar contenido de marca. Imágenes Unsplash.",
  },
  {
    slug: "cobertura-audiovisual-eventos-corporativos",
    keyword: "cobertura audiovisual eventos corporativos",
    intent: "informacional",
    createdAt: "2026-07-09",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 6 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre cobertura audiovisual de eventos corporativos. Imágenes Unsplash.",
  },
  {
    slug: "grabacion-contenido-ugc-marcas",
    keyword: "grabacion de contenido ugc para marcas",
    intent: "informacional",
    createdAt: "2026-07-10",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 7 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre contenido UGC para marcas. Imágenes Unsplash.",
  },
  {
    slug: "video-employer-branding-atraer-talento",
    keyword: "video de employer branding para atraer talento",
    intent: "informacional",
    createdAt: "2026-07-13",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 8 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre vídeo de employer branding para atraer talento. Imágenes Unsplash.",
  },
  {
    slug: "grabacion-webinars-masterclasses",
    keyword: "grabacion de webinars y masterclasses",
    intent: "informacional",
    createdAt: "2026-07-15",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 9 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre grabación de webinars y masterclasses. Imágenes Unsplash.",
  },
  {
    slug: "grabacion-videos-producto-estudio",
    keyword: "grabacion de videos de producto en estudio",
    intent: "informacional",
    createdAt: "2026-07-16",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 10 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre grabación de vídeo de producto en estudio. Imágenes Unsplash.",
  },
  {
    slug: "tratamiento-acustico-estudio-grabacion",
    keyword: "tratamiento acustico estudio de grabacion",
    intent: "informacional",
    createdAt: "2026-07-17",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 11 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre tratamiento acústico e insonorización de la sala. Imágenes Pexels/Unsplash.",
  },
  {
    slug: "que-ropa-ponerte-grabar-video",
    keyword: "que ropa ponerte para grabar video",
    intent: "informacional",
    createdAt: "2026-07-20",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 12 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre vestuario y colores para grabar en cámara. Imágenes Unsplash.",
  },
  {
    slug: "guion-video-contenido-sin-sonar-a-anuncio",
    keyword: "guion para grabar contenido",
    intent: "informacional",
    createdAt: "2026-07-21",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste desde hace 14 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre cómo escribir un guion de vídeo que suene natural. Imágenes Unsplash.",
  },
  {
    slug: "video-horizontal-vs-vertical-que-formato-usar",
    keyword: "video horizontal vs vertical",
    intent: "informacional",
    createdAt: "2026-07-22",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 15 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre elección de formato horizontal vs vertical al grabar. Imágenes Unsplash.",
  },
  {
    slug: "video-pitch-inversores-como-grabarlo",
    keyword: "video pitch para inversores",
    intent: "informacional",
    createdAt: "2026-07-24",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 16 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre grabación de vídeo pitch para inversores. Imágenes Unsplash.",
  },
  {
    slug: "video-onboarding-empleados-nuevos",
    keyword: "video de onboarding para empleados nuevos",
    intent: "informacional",
    createdAt: "2026-07-28",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 17 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre vídeo de onboarding para empleados nuevos, distinto de employer branding (ya cubierto). Imágenes Unsplash.",
  },
  {
    slug: "video-explicativo-producto-como-grabarlo",
    keyword: "video explicativo de producto",
    intent: "informacional",
    createdAt: "2026-07-29",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 18 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre vídeo explicativo de producto (demo/explainer), distinto de vídeo de producto en estudio (fotografía/b-roll de producto físico, ya cubierto). Imágenes Unsplash.",
  },
  {
    slug: "video-anuncios-pago-vs-contenido-organico",
    keyword: "video para anuncios de pago",
    intent: "informacional",
    createdAt: "2026-07-30",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 19 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre vídeo para anuncios de pago (Meta/TikTok Ads) frente a contenido orgánico, distinto de reels/contenido orgánico ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "roi-contenido-video-marca",
    keyword: "roi de grabar contenido en video",
    intent: "informacional",
    createdAt: "2026-07-31",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 20 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre cómo calcular el ROI de grabar contenido en vídeo, ángulo de decisión de inversión distinto de 'cuándo contratar producción completa' (ya cubierto). Imágenes Unsplash.",
  },
  {
    slug: "que-es-el-b-roll-video-marca",
    keyword: "que es el b-roll",
    intent: "informacional",
    createdAt: "2026-08-03",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, 21 ejecuciones consecutivas, requiere reautorización manual urgente). Lista de fallback evergreen (25 temas) agotada — tema original nuevo sobre qué es el b-roll y cómo planificarlo en sesión, ángulo técnico de producción distinto de los ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "aftermovie-evento-corporativo-como-se-produce",
    keyword: "aftermovie evento corporativo",
    intent: "informacional",
    createdAt: "2026-08-04",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el aftermovie de evento corporativo, ángulo distinto de la cobertura audiovisual de eventos ya cubierta. Imágenes Unsplash.",
  },
  {
    slug: "podcast-invitados-remoto-estudio-videollamada",
    keyword: "podcast con invitados en remoto",
    intent: "informacional",
    createdAt: "2026-08-06",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre grabación híbrida de podcast con invitado remoto por videollamada, ángulo distinto de multicámara/preparar invitado ya cubiertos. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "streaming-directo-estudio-que-necesitas",
    keyword: "streaming en directo desde estudio",
    intent: "informacional",
    createdAt: "2026-08-07",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre streaming en directo desde estudio (conexión, multicámara, audio en vivo), ángulo distinto de webinars/masterclasses grabados y multicámara de podcast ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "subtitulos-video-por-que-importan-como-se-hacen",
    keyword: "subtitulos en video",
    intent: "informacional",
    createdAt: "2026-08-10",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre subtítulos en vídeo (por qué importan, cómo se generan y errores comunes), ángulo de postproducción/accesibilidad no cubierto por los posts anteriores. Imágenes Unsplash.",
  },
  {
    slug: "locucion-voz-en-off-grabacion-estudio",
    keyword: "locucion y voz en off",
    intent: "informacional",
    createdAt: "2026-08-11",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre locución y voz en off (cuándo usarla frente a presentador y cómo prepararla), ángulo de producción de audio no cubierto por microfonos/audio profesional ni por los posts anteriores. Imágenes Unsplash.",
  },
  {
    slug: "talking-head-video-marca-cuando-funciona",
    keyword: "talking head video de marca",
    intent: "informacional",
    createdAt: "2026-08-12",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 22ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el formato talking head (persona hablando directo a cámara sin apoyo de montaje), ángulo de dirección de encuadre/presencia distinto de teleprompter, voz en off y preparar invitado ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "croma-key-cuando-grabar-fondo-verde",
    keyword: "croma key en video",
    intent: "informacional",
    createdAt: "2026-08-13",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 23ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre croma key (cuándo grabar con fondo verde compensa frente a un fondo real, e iluminación/vestuario para un recorte limpio), ángulo técnico de producción no cubierto por los posts anteriores. Imágenes Unsplash.",
  },
  {
    slug: "duracion-ideal-video-segun-plataforma",
    keyword: "duracion ideal de un video segun la plataforma",
    intent: "informacional",
    createdAt: "2026-08-14",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 24ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre duración ideal de vídeo por plataforma (Reels/TikTok, LinkedIn, YouTube, web propia) y por qué la retención importa más que el minutaje, ángulo de formato/estrategia no cubierto por los posts anteriores (distinto de horizontal vs vertical, que trata de orientación no de duración). Imágenes Unsplash.",
  },
  {
    slug: "brief-antes-de-grabar-contenido",
    keyword: "brief antes de grabar contenido",
    intent: "informacional",
    createdAt: "2026-08-17",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 25ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el brief de pre-producción (qué preguntar al cliente antes de grabar para no perder tiempo de sala), ángulo de preparación/proceso no cubierto por guion, day in studio ni preparar invitado. Imágenes Unsplash.",
  },
  {
    slug: "musica-video-marca-sin-copyright",
    keyword: "musica para video de marca sin copyright",
    intent: "informacional",
    createdAt: "2026-08-18",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 26ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre licencias de música y copyright en vídeo de marca (bibliotecas, licencia de sincronización, música original), ángulo de postproducción legal no cubierto por locución/voz en off ni subtítulos. Imágenes Unsplash.",
  },
  {
    slug: "hook-video-primeros-segundos",
    keyword: "hook en video primeros segundos",
    intent: "informacional",
    createdAt: "2026-08-19",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 27ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el hook en vídeo (los primeros segundos que deciden retención), ángulo de estrategia de contenido/edición no cubierto por guion, duración por plataforma ni horizontal vs vertical. Imágenes Unsplash.",
  },
  {
    slug: "color-grading-video-marca-que-es",
    keyword: "color grading en video",
    intent: "informacional",
    createdAt: "2026-08-20",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 28ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre color grading (diferencia con corrección de color, tonos de piel, consistencia de look), ángulo de postproducción no cubierto por edición rápida vs que convierte, subtítulos, locución ni música. Imágenes Unsplash.",
  },
  {
    slug: "como-dar-feedback-editor-video-sin-perder-tiempo",
    keyword: "feedback a un editor de video",
    intent: "informacional",
    createdAt: "2026-08-25",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 29ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre cómo dar feedback a un editor de vídeo (timestamps, separar error de gusto, límite de rondas), ángulo de flujo de trabajo cliente-editor no cubierto por edición rápida vs que convierte ni ningún otro post existente. Imágenes Unsplash.",
  },
  {
    slug: "que-es-un-sizzle-reel-cuando-grabarlo",
    keyword: "que es un sizzle reel",
    intent: "informacional",
    createdAt: "2026-08-26",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 30ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el sizzle reel (highlight de evento/marca en menos de 2 minutos), ángulo de formato distinto del aftermovie de evento corporativo y de la cobertura audiovisual de eventos ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "dirigir-talento-sin-experiencia-camara",
    keyword: "dirigir a alguien sin experiencia en camara",
    intent: "informacional",
    createdAt: "2026-08-27",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 31ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre cómo dirigir a talento sin experiencia frente a cámara (founders, empleados, invitados), ángulo de dirección/coaching en sesión distinto de teleprompter, talking head y preparar invitado ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "grabar-exteriores-vs-estudio-cuando-compensa",
    keyword: "grabar en exteriores vs estudio",
    intent: "informacional",
    createdAt: "2026-08-31",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 32ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre grabar en exteriores/localización frente a plató (luz, sonido, logística y permisos), ángulo distinto de estudio vs oficina y de cobertura de eventos ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "perder-miedo-camara-primera-grabacion",
    keyword: "perder el miedo a la camara",
    intent: "informacional",
    createdAt: "2026-09-01",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 33ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre perder el miedo a la cámara en la primera grabación (por qué se traba la voz y cómo prepararse), ángulo psicológico/de confianza distinto de dirigir talento sin experiencia (que trata de dirigir a otros) y de teleprompter/talking head ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "repurposing-video-contenido-ya-grabado",
    keyword: "repurposing de video",
    intent: "informacional",
    createdAt: "2026-09-02",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 34ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre repurposing de vídeo (cómo sacar varias piezas de una sola sesión grabada), ángulo de estrategia/reutilización de contenido no cubierto por content day, jornada intensiva ni edición rápida vs que convierte. Imágenes Unsplash.",
  },
  {
    slug: "documental-de-marca-que-es-cuando-grabarlo",
    keyword: "documental de marca",
    intent: "informacional",
    createdAt: "2026-09-03",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 35ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el documental de marca (formato narrativo con conflicto real, distinto del aftermovie de evento y del sizzle reel), ángulo de storytelling largo no cubierto por ningún post anterior. Imágenes Unsplash.",
  },
  {
    slug: "video-bienvenida-clientes-como-grabarlo",
    keyword: "video de bienvenida para clientes",
    intent: "informacional",
    createdAt: "2026-09-04",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 36ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el vídeo de bienvenida para clientes tras firmar (distinto del vídeo de onboarding para empleados nuevos, que es interno), ángulo de experiencia de cliente/post-venta no cubierto por ningún post anterior. Imágenes Unsplash.",
  },
  {
    slug: "mesas-redondas-paneles-invitados-como-grabarlos",
    keyword: "mesas redondas y paneles de invitados",
    intent: "informacional",
    createdAt: "2026-09-07",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 37ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre grabación de mesas redondas y paneles con varios invitados (número de micrófonos, cámaras y moderación), ángulo de formato multi-invitado en debate distinto del podcast a dos voces, la preparación de un único invitado y la grabación multicámara ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "run-of-show-sesion-grabacion-como-planificarla",
    keyword: "run of show grabacion",
    intent: "informacional",
    createdAt: "2026-09-08",
    status: "published",
    notes:
      "Auto-generado por blog-auto-rcs. SC: sin datos (refresh token OAuth invalid_grant persiste, confirmado de nuevo esta ejecución con ambas queries de 90 y 28 días, sigue requiriendo reautorización manual — infra issue documentado, escalar a Dani, 38ª ejecución consecutiva con el mismo fallo). Lista de fallback evergreen (25 temas) sigue agotada — tema original nuevo sobre el run of show (escaleta minuto a minuto de una sesión de grabación: bloques de setup, tiempos reales y margen), ángulo de planificación logística del día distinto del brief de pre-producción (contenido/preguntas al cliente) y del guion (qué se dice) ya cubiertos. Imágenes Pexels/Unsplash.",
  },
  {
    slug: "como-elegir-estudio-grabacion-marca-personal",
    keyword: "como elegir estudio de grabacion para marca personal",
    intent: "informacional",
    createdAt: "2026-09-07",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, mismo issue OAuth documentado en RCS — requiere reautorización manual, escalar a Dani). Fallback evergreen ítem 1 de la lista temática A0Studios: checklist para elegir estudio de grabación en marca personal, tema no cubierto por las 65 entradas previas heredadas de RCS. Imágenes Unsplash.",
  },
  {
    slug: "kit-contenido-mensual-empresas-que-grabar",
    keyword: "kit de contenido mensual para empresas",
    intent: "informacional",
    createdAt: "2026-09-09",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant, mismo issue OAuth persistente — requiere reautorización manual, escalar a Dani). Fallback evergreen ítem 4 de la lista temática A0Studios (ítem 1 ya publicado el 2026-09-07; ítem 2 'vídeo para captación de inversores' se descartó por solapar con 'video pitch para inversores' ya en memoria; ítem 3 se descartó por mencionar literalmente 'cliente'). Tema nuevo sobre kit de contenido mensual recurrente para empresas: cuántas piezas grabar y cómo repartir el tiempo de sesión, ángulo de servicio/paquete distinto de day-in-studio, content day y jornada intensiva ya cubiertos. Imágenes Unsplash.",
  },
  {
    slug: "grabar-instagram-linkedin-youtube-misma-sesion",
    keyword: "grabar para instagram linkedin y youtube misma sesion",
    intent: "informacional",
    createdAt: "2026-09-10",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente, sigue pendiente de reautorización manual, escalar a Dani). Fallback evergreen ítem 6 de la lista temática A0Studios (ítems 1, 2 y 4 ya publicados; ítem 3 descartado por mencionar 'cliente' literalmente). Tema nuevo sobre adaptar plano, guion y ritmo de habla al grabar para Instagram, LinkedIn y YouTube en una sola sesión, ángulo distinto de reels verticales, contenido autoridad LinkedIn y grabación de reels ya cubiertos en memoria. Imágenes Unsplash.",
  },
  {
    slug: "estructurar-guion-video-corporativo-menos-5-minutos",
    keyword: "guion de video corporativo corto",
    intent: "informacional",
    createdAt: "2026-09-11",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente desde al menos 2026-09-10, sigue pendiente de reautorización manual, escalar a Dani). Fallback evergreen ítem 5 de la lista temática A0Studios (ítems 1, 2 y 4 ya publicados; ítem 3 descartado por mencionar 'cliente' literalmente). Tema nuevo sobre cómo estructurar el guion de un vídeo corporativo en bloques de menos de 5 minutos, ángulo distinto de guion sin sonar a anuncio y vídeo corporativo para web ya cubiertos en memoria. Imágenes Unsplash.",
  },
  {
    slug: "video-corporativo-vs-marca-personal-produccion",
    keyword: "video corporativo vs video marca personal",
    intent: "informacional",
    createdAt: "2026-09-14",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente desde al menos 2026-09-10, sigue pendiente de reautorización manual, escalar a Dani, confirmado de nuevo esta ejecución). Fallback evergreen ítem 10 de la lista temática A0Studios (ítems 1, 2, 4, 5 y 6 ya publicados; ítem 3 descartado por mencionar 'cliente' literalmente; ítem 7 descartado por solaparse con 'dirigir-talento-sin-experiencia-camara' y 'perder-miedo-camara-primera-grabacion' ya publicados; ítem 8 descartado por estar ya cubierto dentro de 'como-elegir-estudio-grabacion-marca-personal'; ítem 9 descartado por solaparse con los posts existentes sobre sacar contenido de una sola sesión). Tema nuevo: diferencias de producción (guion, dirección, edición) entre vídeo corporativo institucional y vídeo de marca personal, ángulo no cubierto por ningún post existente. Imágenes Unsplash.",
  },
  {
    slug: "donde-grabar-anuncios-en-madrid",
    keyword: "donde grabar anuncios en madrid",
    intent: "informacional",
    createdAt: "2026-09-15",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente desde al menos 2026-09-10, sigue pendiente de reautorización manual, escalar a Dani, confirmado de nuevo esta ejecución). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 1 de la lista, primero de esa lista no presente en memoria — nueva dirección de posicionamiento (2026-09-14) hacia intención local/comercial de 'dónde grabar' en vez de solo buyer persona. Tema sobre qué mirar antes de reservar estudio para grabar anuncios (Meta/TikTok Ads, VSL) en Madrid, reforzando el pitch de dirección técnica con criterio de venta. Imágenes Unsplash.",
  },
  {
    slug: "donde-grabar-vsl-en-madrid",
    keyword: "donde grabar un vsl en madrid",
    intent: "informacional",
    createdAt: "2026-09-16",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente desde al menos 2026-09-10, sigue pendiente de reautorización manual, escalar a Dani, confirmado de nuevo esta ejecución). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 2 de la lista (ítem 1 ya publicado el 2026-09-15). Tema sobre dónde y cómo grabar un VSL en Madrid: audio, dirección de venta e iluminación antes de reservar estudio, ángulo distinto de 'vsl-linkedin-estructura-duracion-como-grabarlo' (foco en plataforma LinkedIn, no en intención local de dónde grabar). Imágenes Unsplash.",
  },
  {
    slug: "estudio-grabar-contenido-organico-madrid",
    keyword: "estudio para grabar contenido organico en madrid",
    intent: "informacional",
    createdAt: "2026-09-17",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente desde al menos 2026-09-10, sigue pendiente de reautorización manual, escalar a Dani, confirmado de nuevo esta ejecución). Fallback evergreen Prioridad 1 (SEO local/comercial): ítem 3 ('estudio para grabar anuncios en Madrid') se descartó por solapar demasiado con 'donde-grabar-anuncios-en-madrid' ya publicado (misma intención, solo cambia 'dónde' por 'estudio'); se usó ítem 4 de la lista. Tema sobre grabar contenido orgánico (reels, TikToks, LinkedIn) frente a anuncios de pago: formato vertical, ritmo de piezas por sesión y dirección natural, ángulo distinto de los VSL/anuncios ya cubiertos y de 'grabar-instagram-linkedin-youtube-misma-sesion' (foco en adaptar a varias redes, no en distinguir orgánico de pago). Imágenes Unsplash/Pexels.",
  },
  {
    slug: "estudio-grabacion-redes-sociales-madrid",
    keyword: "estudio de grabacion para redes sociales en madrid",
    intent: "informacional",
    createdAt: "2026-09-18",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d — issue OAuth persistente desde al menos 2026-09-10, sigue pendiente de reautorización manual, escalar a Dani, confirmado de nuevo esta ejecución). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 5 de la lista (ítems 1, 2 y 4 ya publicados; ítem 3 descartado por solapar con el ítem 1). Tema sobre qué necesita un estudio pensado para grabar redes sociales de forma recurrente (equipo vertical, dirección con criterio de venta, ritmo de sesión), ángulo distinto de contenido orgánico vs pago y de multi-red ya cubiertos. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "mejor-estudio-spots-publicitarios-madrid",
    keyword: "mejor estudio para grabar spots publicitarios en madrid",
    intent: "informacional",
    createdAt: "2026-09-21",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 6 de la lista (ítems 1, 2, 4 y 5 ya publicados; ítem 3 descartado por solapar con el ítem 1). Ángulo: cómo elegir estudio para spots con criterio de venta (luz, montaje, dirección con experiencia en ads), distinto del post heredado 'grabacion-spots-publicitarios-estudio' (proceso de grabación, sin foco local ni criterio de elección). Imágenes Unsplash.",
  },
  {
    slug: "estudio-grabacion-direccion-marketing-madrid",
    keyword: "estudio de grabacion con direccion de marketing en madrid",
    intent: "informacional",
    createdAt: "2026-09-22",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual desde hace varias ejecuciones consecutivas). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 9 de la lista (ítems 1, 2, 4, 5 y 6 ya publicados; ítem 3 descartado por solapar con el ítem 1; ítem 7 'reels y TikToks en Madrid' descartado por solapar con 'grabacion-reels-madrid-que-necesitas' ya en memoria; ítem 8 'Meta Ads en Madrid' descartado por solapar con 'donde-grabar-anuncios-en-madrid', que ya cubre Meta/TikTok Ads). Tema nuevo sobre por qué el diferencial de un estudio no es el espacio sino la dirección con criterio de marketing (guion, hook, formatos que salen de una sesión), reforzando el pitch de venta actualizado. Imágenes Unsplash.",
  },
  {
    slug: "alquiler-estudio-horas-grabar-anuncios-madrid",
    keyword: "alquiler de estudio por horas para grabar anuncios en madrid",
    intent: "informacional",
    createdAt: "2026-09-23",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual desde hace varias ejecuciones consecutivas, escalar a Dani). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 10 de la lista (ítems 1, 2, 4, 5, 6 y 9 ya publicados; ítem 3 descartado por solapar con el ítem 1; ítem 7 descartado por solapar con 'grabacion-reels-madrid-que-necesitas'; ítem 8 descartado por solapar con el ítem 1). Tema nuevo sobre el modelo de alquiler por horas en sí (qué incluye la tarifa, cómo planificar la sesión para sacar varias variantes testeables de anuncio), ángulo de logística/precio de la sesión distinto de 'donde-grabar-anuncios-en-madrid' (decisión de dónde grabar) y 'mejor-estudio-spots-publicitarios-madrid' (criterio de elección del estudio). Imágenes Unsplash.",
  },
  {
    slug: "estudio-grabacion-madrid-centro-founders-marcas",
    keyword: "estudio de grabacion en madrid centro para founders y marcas",
    intent: "informacional",
    createdAt: "2026-09-24",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual, mismo issue OAuth documentado desde hace varias ejecuciones consecutivas, escalar a Dani). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 11 de la lista (ítems 1, 2, 4, 5, 6, 9 y 10 ya publicados; ítem 3 descartado por solapar con el ítem 1; ítem 7 descartado por solapar con 'grabacion-reels-madrid-que-necesitas'; ítem 8 descartado por solapar con el ítem 1). Tema nuevo sobre por qué la ubicación en pleno centro de Madrid (Ronda de Atocha 16) importa específicamente para founders y marcas personales con agenda apretada, ángulo de perfil de cliente + localización distinto del checklist genérico 'como-elegir-estudio-grabacion-marca-personal' y de 'estudio-grabacion-direccion-marketing-madrid' (criterio de dirección, no ubicación). Imágenes Unsplash.",
  },
  {
    slug: "diferencia-alquilar-estudio-contratar-direccion-contenido",
    keyword: "diferencia entre alquilar un estudio y contratar direccion de contenido",
    intent: "informacional",
    createdAt: "2026-09-25",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual, mismo issue OAuth documentado desde hace varias ejecuciones consecutivas, escalar a Dani). Fallback evergreen Prioridad 1 (SEO local/comercial) ítem 12 de la lista — última pendiente de esa lista (ítems 1, 2, 4, 5, 6, 9, 10 y 11 ya publicados; ítem 3 descartado por solapar con el ítem 1; ítem 7 descartado por solapar con 'grabacion-reels-madrid-que-necesitas'; ítem 8 descartado por solapar con el ítem 1). Tema sobre la diferencia entre alquilar solo el espacio (Solo Grabación) y contratar dirección de contenido con criterio de venta, ángulo de modelo de servicio no cubierto por ningún post anterior. Con este post se agota también la lista Prioridad 1 completa; la siguiente ejecución deberá pasar a la lista genérica de buyer persona (Prioridad 2). Imágenes Unsplash.",
  },
  {
    slug: "grabacion-contenido-clinicas-consultas",
    keyword: "grabacion de contenido para clinicas y consultas",
    intent: "informacional",
    createdAt: "2026-09-28",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual, mismo issue OAuth documentado desde hace varias ejecuciones consecutivas, escalar a Dani). Lista Prioridad 1 (SEO local/comercial) ya agotada por completo desde 2026-09-25, así que esta ejecución pasa a la lista genérica de buyer persona (Prioridad 2): ítem 14 'Grabación de contenido para clínicas y consultas'. Ítems 1, 2, 4, 5, 6 y 10 de esa lista ya publicados previamente; ítem 3 descartado por solapar con 'grabacion-de-testimonios-para-empresa' (mismo tema, ese post ya cubre errores a evitar); ítem 7 descartado por solapar con 'dirigir-a-alguien-sin-experiencia-en-camara' y 'perder-el-miedo-a-la-camara'; ítem 8 descartado por solapar con 'como-elegir-estudio-grabacion-marca-personal' (checklist antes de reservar); ítem 9 descartado por solapar con 'content-day' y 'jornada-intensiva-de-contenido'; ítem 11 descartado por solapar con 'roi-de-grabar-contenido-en-video'; ítem 12 descartado por solapar con 'grabacion-de-testimonios-para-empresa'; ítem 13 descartado por solapar con 'content-day' y 'jornada-intensiva-de-contenido'. Ítem 14 es un vertical nuevo (salud/clínicas) no cubierto por ningún post existente. Imágenes Unsplash (Vitaly Gariev, Alexander Dummer).",
  },
  {
    slug: "making-of-publicidad-que-es-para-que-sirve",
    keyword: "video making-of para publicidad",
    intent: "informacional",
    createdAt: "2026-09-29",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: 5 impresiones, pos 28,4 (query 'vídeo making-of para publicidad', 90d, sin post propio, solo /blog índice). Search Console funciona de nuevo esta ejecución (sin RefreshError). El resto de candidates SC descartados por estar ya cubiertos en memoria o por URL ya existente (reels, estudio de grabación, color grading, horizontal/vertical, teleprompter, content day, sizzle reel, etc.). Imágenes Unsplash (Brands&People, Sam McGhee).",
  },
  {
    slug: "filmmaker-madrid-como-elegir-contratar",
    keyword: "filmmaker madrid",
    intent: "informacional",
    createdAt: "2026-09-30",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: 28 impresiones, pos 39,9 (query 'filmmaker madrid', 90d, sin post propio, solo home). Search Console vuelve a funcionar en esta ejecución. Resto de candidates descartados por URL ya cubierta o solape con keywords en memoria. Tema sobre cómo elegir filmmaker en Madrid: diferencia entre quien solo graba y quien dirige con criterio de venta. Imágenes Unsplash.",
  },
  {
    slug: "produccion-de-video-madrid-fases-que-incluye",
    keyword: "produccion de video",
    intent: "informacional",
    createdAt: "2026-10-01",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: 19 impresiones, pos 34 (query 'producción de video', 90d, sin post propio, solo /blog índice). Resto de candidates SC descartados por URL ya cubierta o solape con keywords en memoria (estudio de grabación, reels, content day, color grading, teleprompter, filmmaker madrid, etc.). Tema sobre fases de la producción de vídeo en Madrid (pre, rodaje, post) y dónde se paga de más. Imágenes Unsplash (Brands&People, Peter Stumpf).",
  },
  {
    slug: "estudio-para-grabar-anuncios-en-madrid",
    keyword: "estudio para grabar anuncios en madrid",
    intent: "informacional",
    createdAt: "2026-10-02",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin candidate válido (todas las queries caen en URLs o keywords ya cubiertas); soporte débil: query 'estudio ode grabacion de anuncios', 2 impresiones, pos 16,5. Fallback evergreen prioridad 1 (#3). Imágenes Unsplash (Alexander Dummer, Brands&People).",
  },
  {
    slug: "video-para-reuniones-comerciales-que-grabar",
    keyword: "video para reuniones comerciales",
    intent: "informacional",
    createdAt: "2026-10-05",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin candidate válido (todas las queries caen en URLs o keywords ya cubiertas; sin datos de la keyword objetivo). Fallback evergreen: lista Prioridad 1 agotada (ítems 7 y 8 descartados por solape con posts ya publicados), se usa ítem 20 de la lista genérica. Tema sobre qué grabar antes de una venta importante: vídeo de presentación, demo corta y clips de objeciones. Imágenes Unsplash (Campaign Creators, 2H Media).",
  },
  {
    slug: "video-landing-page-formato-duracion-que-convierte",
    keyword: "video para landing page",
    intent: "informacional",
    createdAt: "2026-10-06",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant, pendiente de reautorización manual). Fallback evergreen: lista Prioridad 1 agotada, se usa ítem 15 de la lista genérica. Tema sobre qué formato y duración de vídeo usar en una landing page (oferta, demo, testimonio) y cómo grabarlos en una sesión. Imágenes Unsplash (Ofspace LLC, Sanjeev Nagaraj).",
  },
  {
    slug: "dirigir-entrevista-que-no-se-note-el-guion",
    keyword: "como dirigir una entrevista en video",
    intent: "informacional",
    createdAt: "2026-10-07",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant, pendiente de reautorización manual). Fallback evergreen: lista Prioridad 1 agotada, se usa ítem 16 de la lista genérica. Tema sobre cómo dirigir una entrevista en cámara con temas y no respuestas, repetición de tomas y silencios. Imágenes Unsplash (Ansis Kančs, 2H Media).",
  },
  {
    slug: "preparar-lanzamiento-producto-grabar-estudio",
    keyword: "como preparar el lanzamiento de un producto para grabar en estudio",
    intent: "informacional",
    createdAt: "2026-10-08",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 (SEO local/comercial) agotada (ítems 7 y 8 descartados por solapar con posts ya publicados); Prioridad 2 ítem 19 de la lista genérica, ángulo de preparación de lanzamiento (mensaje, piezas y destino de cada una, orgánico + anuncios), distinto de grabacion-videos-producto-estudio (foco en técnica de plano de producto). Imágenes Unsplash.",
  },
  {
    slug: "preguntas-estudio-grabacion-antes-de-reservar",
    keyword: "que preguntar a un estudio de grabacion antes de reservar sesion",
    intent: "informacional",
    createdAt: "2026-10-09",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada (ítems 7 y 8 descartados por solapar con posts ya publicados); Prioridad 2 ítem 8 de la lista genérica, ángulo de preguntas previas a reservar (dirección, equipo, entregables, condiciones, derechos para anuncios), distinto de como-elegir-estudio-grabacion-marca-personal. Imágenes Unsplash (Sam McGhee, Christin Hume).",
  },
  {
    slug: "plan-contenido-trimestral-una-sola-sesion-grabacion",
    keyword: "plan de contenido trimestral con una sola sesion de grabacion",
    intent: "informacional",
    createdAt: "2026-10-12",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada; Prioridad 2 ítem 13 de la lista genérica (plan de contenido trimestral con una sola sesión), ángulo de planificación por bloques y reparto orgánico/anuncio, distinto de kit-contenido-mensual-empresas-que-grabar (mensual) y roi-contenido-video-marca. Imágenes Unsplash (Eric Rothermel, Voyage Pro).",
  },
  {
    slug: "contenido-todo-el-ano-un-solo-evento-corporativo",
    keyword: "como sacar contenido para todo el ano de un solo evento corporativo",
    intent: "informacional",
    createdAt: "2026-10-13",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada; Prioridad 2 ítem 9 de la lista genérica (contenido para todo el año de un solo evento corporativo), ángulo de planificar piezas antes del evento + sesión posterior en estudio, distinto de aftermovie-evento-corporativo y cobertura-audiovisual-eventos-corporativos. Imágenes Unsplash (Headway, Sam McGhee).",
  },
  {
    slug: "grabacion-contenido-founders-antes-primera-sesion",
    keyword: "grabacion de contenido para founders antes de la primera sesion",
    intent: "informacional",
    createdAt: "2026-10-14",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada; Prioridad 2 ítem 22 de la lista genérica (founders, qué necesitas antes de la primera sesión), ángulo de preparación (objetivo, ideas, vestuario, reparto orgánico/anuncio), distinto de perder-miedo-camara-primera-grabacion y como-preparar-sesion-grabacion-contenido-madrid. Imágenes Unsplash (Jesus Loves Austin, Radek Grzybowski).",
  },
  {
    slug: "donde-grabar-contenido-meta-ads-madrid",
    keyword: "donde grabar contenido para meta ads en madrid",
    intent: "informacional",
    createdAt: "2026-10-15",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 ítem 8 (dónde grabar contenido para Meta Ads en Madrid), aún sin cubrir en memoria; ángulo de variantes para testeo y dirección con criterio de venta, distinto de donde-grabar-anuncios-en-madrid y video-anuncios-pago-vs-contenido-organico. Imágenes Unsplash (Alexander Dummer, dole777).",
  },
  {
    slug: "cuanto-dura-sesion-grabacion-aprovecharla",
    keyword: "cuanto dura una sesion de grabacion",
    intent: "informacional",
    createdAt: "2026-10-16",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada; Prioridad 2 ítem 18 de la lista genérica (duración de la sesión y cómo aprovecharla), ángulo de reparto de bloques y horas, distinto de run-of-show-sesion-grabacion-como-planificarla y como-preparar-sesion-grabacion-contenido-madrid. Imágenes Unsplash (Alexander Dummer, Jakob Owens).",
  },
  {
    slug: "empezar-grabar-contenido-linkedin-primera-vez",
    keyword: "grabar contenido para linkedin si nunca has salido en camara",
    intent: "informacional",
    createdAt: "2026-10-19",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada; Prioridad 2 ítem 21 (empezar en LinkedIn sin haber salido nunca en cámara), ángulo de primera sesión y guion corto, distinto de contenido-autoridad-linkedin-formatos-madrid, perder-miedo-camara-primera-grabacion y grabar-instagram-linkedin-youtube-misma-sesion. Imágenes Unsplash (Vitaly Gariev, Standsome Worklifestyle).",
  },
  {
    slug: "calcular-retorno-sesion-contenido-recurrente",
    keyword: "retorno de una sesion de contenido recurrente",
    intent: "informacional",
    createdAt: "2026-10-20",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console sigue fallando con RefreshError invalid_grant en ambas consultas 90d/28d, pendiente de reautorización manual). Fallback evergreen: Prioridad 1 agotada; Prioridad 2 ítem 11 (retorno de una sesión de contenido recurrente), ángulo de coste por pieza, objetivo por canal y comparación contra coste de anuncios, distinto de roi-contenido-video-marca y contenido-recurrente-marca-constancia. Imágenes Unsplash (dlxmedia.hu, Voyage Pro).",
  },
  {
    slug: "estudio-podcast-madrid-expats-founders",
    keyword: "estudio de podcast en madrid para expats y founders",
    intent: "informacional",
    createdAt: "2026-10-21",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin candidatos nuevos (los 100 queries de 90d/28d ya cubiertos por posts existentes, pos 5-35). Tema público extranjero (rotación 1/3): ítem 1 de la lista, ángulo expats/founders internacionales (idioma, reserva, qué llevar), distinto de grabar-podcast-madrid-estudio. Imágenes Unsplash (Jonathan Velasquez, Austin Distel).",
  },
  {
    slug: "grabacion-contenido-abogados-despachos-madrid",
    keyword: "grabar contenido para abogados en madrid",
    intent: "informacional",
    createdAt: "2026-10-22",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin candidatos nuevos (queries de 90d/28d ya cubiertas por URLs existentes: podcast remoto, content day, cursos online, aftermovie, precios estudio). Fallback Prioridad 1 y 2 agotadas en memoria; tema original sector servicios jurídicos en Madrid, misma línea que grabacion-contenido-clinicas-consultas. Imágenes Unsplash (Gylain Omer, Fatemeh Rezvani).",
  },
  {
    slug: "plato-grabacion-madrid-estudio-rodaje",
    keyword: "plató para grabación en madrid",
    intent: "informacional",
    createdAt: "2026-10-23",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: 5 impresiones, pos 6.8 (query 'plató para grabación en madrid', URL estudio-grabacion-madrid-precios) + 'estudios de rodaje' 17 impr pos 28.9. Ángulo guía de elección plató vs estudio de rodaje vs ático-estudio, distinto de estudio-grabacion-madrid-precios (precios). Imágenes Unsplash (Brands&People, Jakob Owens).",
  },
  {
    slug: "que-llevar-sesion-grabacion-atico-madrid",
    keyword: "qué llevar a una sesión de grabación en madrid",
    intent: "informacional",
    createdAt: "2026-10-26",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin candidatos nuevos (queries de 90d/28d ya cubiertas por URLs existentes: podcast remoto, curso online, content day, aftermovie, estudio anuncios). Tema público extranjero (rotación 1/3): ítem 3 de la lista (ítem 2 descartado por solapar con alquiler-estudio-horas-grabar-anuncios-madrid y plato-grabacion-madrid-estudio-rodaje). Ángulo checklist de llegada (ropa, guion, documento, logística) distinto de como-preparar-sesion-grabacion-contenido-madrid. Imágenes Unsplash (Gordon Cowie, Jonah De Oliveira).",
  },
  {
    slug: "estudio-grabar-reels-tiktok-madrid",
    keyword: "estudio para grabar reels y tiktoks en madrid",
    intent: "informacional",
    createdAt: "2026-10-27",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d — token OAuth expirado o revocado, requiere reautorización manual, escalar a Dani). Fallback evergreen Prioridad 1 ítem 7 (único que quedaba sin publicar). Ángulo estudio + sesión por lotes de 12-15 clips verticales con dirección de ads, distinto de grabacion-reels-madrid-que-necesitas y reels-verticales-empresa-ceos. Imágenes Unsplash (Sam McGhee, Mr Catographer).",
  },
  {
    slug: "grabar-contenido-asesorias-consultoras-madrid",
    keyword: "grabar contenido para asesorias y consultoras en madrid",
    intent: "informacional",
    createdAt: "2026-10-28",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 agotada y todos los ítems de Prioridad 2 ya publicados o solapados con posts existentes, así que se elige un vertical nuevo (asesorías, gestorías y consultoras), sin cubrir en memoria; vertical hermano de clínicas y abogados. Imágenes Unsplash/Pexels (Vitaly Gariev, Boris Hamer).",
  },
  {
    slug: "estudio-contenido-madrid-cerca-atocha-como-llegar-reservar",
    keyword: "estudio de contenido en madrid cerca de atocha",
    intent: "informacional",
    createdAt: "2026-10-29",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Tema público extranjero (rotación 1/3): ítem 4 de la lista (ítems 1 y 3 ya publicados, 2 descartado por solape). Ángulo cómo llegar + pasos de reserva, distinto de que-llevar-sesion-grabacion-atico-madrid y preguntas-estudio-grabacion-antes-de-reservar. Imágenes Unsplash (Andres Garcia, Sam McGhee).",
  },
  {
    slug: "grabar-contenido-inmobiliarias-madrid",
    keyword: "grabar contenido para inmobiliarias en madrid",
    intent: "informacional",
    createdAt: "2026-10-30",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en la consulta 90d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (inmobiliarias en Madrid), hermano de clínicas, abogados y asesorías. Imágenes Unsplash (Huy Nguyen, Prydumano Design).",
  },
  {
    slug: "grabar-contenido-startups-saas-madrid",
    keyword: "grabar contenido para startups y saas en madrid",
    intent: "informacional",
    createdAt: "2026-10-31",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (startups y SaaS en Madrid), hermano de inmobiliarias, asesorías, clínicas y abogados. Imágenes Unsplash (Annie Spratt, Flipsnack).",
  },
  {
    slug: "alquiler-estudio-grabacion-madrid-por-horas-visitantes",
    keyword: "alquiler de estudio de grabación en madrid por horas",
    intent: "informacional",
    createdAt: "2026-11-01",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Tema público extranjero (rotación 1/3), ítem 2. Ángulo visitante, distinto de 'alquiler-estudio-horas-grabar-anuncios-madrid'. Imágenes Unsplash.",
  },
  {
    slug: "grabar-contenido-ecommerce-marcas-dtc-madrid",
    keyword: "grabar contenido para ecommerce y marcas dtc en madrid",
    intent: "informacional",
    createdAt: "2026-11-02",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (ecommerce y marcas DTC en Madrid), hermano de startups, inmobiliarias, asesorías, clínicas y abogados. Imágenes Unsplash (Mildlee, Laura Chouette).",
  },
  {
    slug: "grabar-contenido-agencias-marketing-madrid",
    keyword: "estudio de grabacion para agencias de marketing en madrid",
    intent: "informacional",
    createdAt: "2026-11-03",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (agencias de marketing en Madrid, B2B), hermano de ecommerce, startups, inmobiliarias y asesorías. Imágenes Unsplash (Campaign Creators, Voyage Pro).",
  },
  {
    slug: "grabar-podcast-ingles-madrid-estudio-logistica",
    keyword: "grabar un podcast en ingles en madrid",
    intent: "informacional",
    createdAt: "2026-11-04",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Tema público extranjero (rotación 1/3): ítem 5 de la lista. Ángulo equipo y logística con invitados internacionales, distinto de estudio-podcast-madrid-expats-founders. Imágenes Unsplash (Jonathan Velasquez, Flipsnack).",
  },
  {
    slug: "grabar-contenido-coaches-mentores-madrid",
    keyword: "grabar contenido para coaches y mentores en madrid",
    intent: "informacional",
    createdAt: "2026-11-04",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (coaches y mentores en Madrid), hermano de asesorías, clínicas, abogados y startups; ángulo vídeo de presentación + clips + aperturas para anuncios. Segundo post del día (ejecución manual). Imágenes Unsplash/Pexels (Mr Catographer, Vanessa Garcia).",
  },
  {
    slug: "grabar-contenido-asesores-financieros-fintech-madrid",
    keyword: "grabar contenido para asesores financieros y fintech en madrid",
    intent: "informacional",
    createdAt: "2026-11-05",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (asesores financieros y fintech en Madrid), hermano de coaches, asesorías, startups y abogados; ángulo educativo sin promesas de rentabilidad y revisión de cumplimiento. Imágenes Unsplash (Sam McGhee, Headway).",
  },
  {
    slug: "grabar-contenido-arquitectos-interioristas-madrid",
    keyword: "grabar contenido para arquitectos e interioristas en madrid",
    intent: "informacional",
    createdAt: "2026-11-06",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas de Prioridad 1 y 2 agotadas, se elige vertical nuevo (arquitectos e interioristas en Madrid), hermano de asesores financieros, coaches, asesorías y startups; ángulo proceso + clips de método + aperturas para anuncios. Imágenes Unsplash (Sable Flow, Mohammad Lotfian).",
  },
  {
    slug: "grabar-contenido-psicologos-terapeutas-madrid",
    keyword: "grabar contenido para psicologos y terapeutas en madrid",
    intent: "informacional",
    createdAt: "2026-11-07",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 y 2 agotadas, se elige vertical nuevo (psicólogos y terapeutas), hermano de clínicas, abogados y coaches; sin cubrir en memoria. Imágenes Unsplash (FlippingBook, Flipsnack). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-entrenadores-personales-fitness-madrid",
    keyword: "grabar contenido para entrenadores personales y centros de fitness en madrid",
    intent: "informacional",
    createdAt: "2026-11-08",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 y 2 agotadas, se elige vertical nuevo (entrenadores personales y fitness), hermano de psicólogos, coaches y clínicas; sin cubrir en memoria. Imágenes Unsplash (maxhome fitness, Vitaly Gariev). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-academias-centros-formacion-madrid",
    keyword: "grabar contenido para academias y centros de formacion en madrid",
    intent: "informacional",
    createdAt: "2026-11-09",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1, 2 y rotación público extranjero agotadas, se elige vertical nuevo (academias y centros de formación), hermano de coaches, startups y asesorías; sin cubrir en memoria. Imágenes Unsplash (Quilia, CoWomen). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-rrhh-headhunters-madrid",
    keyword: "grabar contenido para consultoras de rrhh y headhunters en madrid",
    intent: "informacional",
    createdAt: "2026-11-10",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 y 2 agotadas, se elige vertical nuevo (consultoras de RRHH y headhunters), hermano de asesorías, coaches y academias; sin cubrir en memoria. Imágenes Unsplash (Vitaly Gariev, Albert Stoynov). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-marcas-moda-belleza-madrid",
    keyword: "grabar contenido para marcas de moda y belleza en madrid",
    intent: "informacional",
    createdAt: "2026-11-11",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en ambas consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 agotada; los temas libres de Prioridad 2 (directivo sin experiencia, errores en testimoniales) canibalizan posts existentes, se elige vertical nuevo (moda y belleza), hermano de ecommerce DTC y arquitectos; sin cubrir en memoria. Imágenes Unsplash (Vitaly Gariev). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-restaurantes-hoteles-madrid",
    keyword: "grabar contenido para restaurantes y hoteles en madrid",
    intent: "informacional",
    createdAt: "2026-11-12",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consulta 90d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1, 2 y rotación público extranjero agotadas, se elige vertical nuevo (restaurantes y hoteles), hermano de moda y belleza y ecommerce; sin cubrir en memoria. Imágenes Unsplash (Pylyp Sukhenko, Steven Van Elk). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-empresas-b2b-industriales-madrid",
    keyword: "grabar contenido para empresas b2b industriales y tecnicas en madrid",
    intent: "informacional",
    createdAt: "2026-11-13",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consultas 90d y 28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1, 2 y rotación público extranjero agotadas, se elige vertical nuevo (B2B industrial y técnico), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Cemrecan Yurtman, Evgeniy Bezkorovayniy). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-corredurias-seguros-madrid",
    keyword: "grabar contenido para corredurias de seguros y mediadores en madrid",
    intent: "informacional",
    createdAt: "2026-11-14",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consulta 28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1, 2 y rotación público extranjero agotadas, se elige vertical nuevo (corredurías y mediadores de seguros), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Md Ishak Rahman, Vitaly Gariev). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-ponentes-speakers-formadores-madrid",
    keyword: "grabar contenido para ponentes speakers y formadores en madrid",
    intent: "informacional",
    createdAt: "2026-11-15",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consultas 90d y 28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1, 2 y rotación público extranjero agotadas, se elige vertical nuevo (ponentes, speakers y formadores), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Kane Reinholdtsen, Jeswin Thomas). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-reformas-construccion-madrid",
    keyword: "grabar contenido para empresas de reformas y construccion en madrid",
    intent: "informacional",
    createdAt: "2026-11-16",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consultas 90d y 28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 y 2 agotadas, se elige vertical nuevo (empresas de reformas y construcción), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Annie Gray, Lucas Kepner). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-veterinarios-mascotas-madrid",
    keyword: "grabar contenido para veterinarios y marcas de mascotas en madrid",
    intent: "informacional",
    createdAt: "2026-11-17",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consultas 90d y 28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 y 2 agotadas, se elige vertical nuevo (veterinarios y marcas de mascotas), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Karlo Tottoc, Nan Zhou). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-energia-solar-madrid",
    keyword: "grabar contenido para empresas de energia solar y autoconsumo en madrid",
    intent: "informacional",
    createdAt: "2026-11-18",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consultas 90d y 28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: Prioridad 1 y 2 agotadas, se elige vertical nuevo (empresas de energía solar y autoconsumo), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Bill Mead, Sergio Martins). EN publicado en el mismo commit.",
  },
  {
    slug: "preparar-directivo-primer-video-estudio-madrid",
    keyword: "preparar a un directivo para grabar un video en madrid",
    intent: "informacional",
    createdAt: "2026-11-19",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen Prioridad 2 (#7 Cómo preparar a un directivo que nunca ha grabado un vídeo). Imágenes Unsplash (Vitaly Gariev, Sam McGhee). EN publicado en el mismo commit.",
  },
  {
    slug: "errores-grabar-testimoniales-empresa-madrid",
    keyword: "errores al grabar testimoniales de empresa",
    intent: "informacional",
    createdAt: "2026-11-20",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen Prioridad 2 (#12 Errores comunes al grabar testimoniales de empresa). Imágenes Unsplash (Leuchtturm Entertainment, Sam McGhee). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-clinicas-dentales-madrid",
    keyword: "grabar contenido para clinicas dentales y dentistas en madrid",
    intent: "informacional",
    createdAt: "2026-11-23",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant en consultas 90d/28d, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación 1/3 agotadas, se elige vertical nuevo (clínicas dentales), hermano de los verticales por sector; sin cubrir en memoria. Imágenes Unsplash (Atikah Akhtar, National Cancer Institute). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-clinicas-estetica-madrid",
    keyword: "grabar contenido para clinicas de estetica y medicina estetica en madrid",
    intent: "informacional",
    createdAt: "2026-11-23",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación agotadas, se elige vertical nuevo (clínicas de estética y medicina estética), hermano de clínicas dentales; sin cubrir en memoria. Imágenes Pexels (Nico Becker) y Unsplash (engin akyurt). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-fisioterapeutas-clinicas-madrid",
    keyword: "grabar contenido para fisioterapeutas y clinicas de fisioterapia en madrid",
    intent: "informacional",
    createdAt: "2026-11-23",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1 y 2 agotadas; tema vertical sanitario siguiendo la serie grabar-contenido-<sector>-madrid, ángulo de demostración de ejercicios y captación de valoraciones, distinto de clínicas dentales, estética y psicólogos. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "grabar-contenido-nutricionistas-dietistas-madrid",
    keyword: "grabar contenido para nutricionistas y dietistas en madrid",
    intent: "informacional",
    createdAt: "2026-11-24",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación agotadas; tema vertical sanitario siguiendo la serie grabar-contenido-<sector>-madrid, ángulo de divulgación sin promesas y anuncio de captación, distinto de fisioterapeutas, psicólogos y clínicas. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "grabar-contenido-gestorias-asesorias-fiscales-madrid",
    keyword: "grabar contenido para gestorias y asesorias fiscales en madrid",
    intent: "informacional",
    createdAt: "2026-11-25",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación agotadas; vertical de servicios profesionales siguiendo la serie grabar-contenido-<sector>-madrid, distinto de asesores financieros y fintech. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "grabar-contenido-opticas-oftalmologia-madrid",
    keyword: "grabar contenido para opticas y clinicas oftalmologicas en madrid",
    intent: "informacional",
    createdAt: "2026-11-26",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación agotadas; vertical de salud siguiendo la serie grabar-contenido-<sector>-madrid, distinto de clínicas dentales, estética, fisioterapia y nutrición. Imágenes Unsplash.",
  },
  {
    slug: "grabar-contenido-franquicias-madrid",
    keyword: "grabar contenido para franquicias y franquiciadores en madrid",
    intent: "informacional",
    createdAt: "2026-11-27",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (Search Console falla con RefreshError invalid_grant, token OAuth expirado o revocado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación agotadas; vertical de captación de franquiciados siguiendo la serie grabar-contenido-<sector>-madrid. Imágenes Unsplash.",
  },
  {
    slug: "grabar-contenido-concesionarios-talleres-madrid",
    keyword: "grabar contenido para concesionarios y talleres de coches en madrid",
    intent: "informacional",
    createdAt: "2026-11-28",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical. Imágenes Unsplash.",
  },
  {
    slug: "grabar-contenido-farmacias-parafarmacias-madrid",
    keyword: "grabar contenido para farmacias y parafarmacias en madrid",
    intent: "informacional",
    createdAt: "2026-11-29",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical. Imágenes Unsplash/Pexels.",
  },
  {
    slug: "grabar-contenido-wedding-planners-eventos-madrid",
    keyword: "grabar contenido para wedding planners y empresas de eventos en madrid",
    intent: "informacional",
    createdAt: "2026-11-30",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (rotación 1/3 agotada: los 5 temas de público extranjero ya publicados). Imágenes Unsplash (Alexa Williams, HamZa NOUASRIA).",
  },
  {
    slug: "grabar-contenido-ong-fundaciones-madrid",
    keyword: "grabar contenido para ong y fundaciones en madrid",
    intent: "informacional",
    createdAt: "2026-12-01",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (abogados ya cubierto, se elige tercer sector). Imágenes Unsplash (Camylla Battani, Voyage Pro).",
  },
  {
    slug: "grabar-contenido-agencias-viajes-turismo-madrid",
    keyword: "grabar contenido para agencias de viajes y turismo en madrid",
    intent: "informacional",
    createdAt: "2026-12-02",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (nuevo sector tras ONG). Imágenes Unsplash (Leandro Barreto, Jesus Loves Austin).",
  },
  {
    slug: "grabar-contenido-colegios-escuelas-infantiles-madrid",
    keyword: "grabar contenido para colegios y escuelas infantiles en madrid",
    intent: "informacional",
    createdAt: "2026-12-03",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector educación infantil). Imágenes Unsplash (2y.kang, Immo Wegmann).",
  },
  {
    slug: "grabar-contenido-galerias-arte-artistas-madrid",
    keyword: "grabar contenido para galerias de arte y artistas en madrid",
    intent: "informacional",
    createdAt: "2026-12-04",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector arte). Imágenes Unsplash (Jessica Pamp, Caroline Veronez).",
  },
  {
    slug: "grabar-contenido-peluquerias-barberias-madrid",
    keyword: "grabar contenido para peluquerias y barberias en madrid",
    intent: "informacional",
    createdAt: "2026-12-05",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector peluquería y barbería). Imágenes Unsplash (Michael DeMoya, Frederick Medina).",
  },
  {
    slug: "grabar-contenido-tatuadores-estudios-tatuaje-madrid",
    keyword: "grabar contenido para tatuadores y estudios de tatuaje en madrid",
    intent: "informacional",
    createdAt: "2026-12-06",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector tatuadores y estudios de tatuaje). Imágenes Unsplash (Bradley Andrews, Ilya Godze).",
  },
  {
    slug: "grabar-contenido-escritores-autores-madrid",
    keyword: "grabar contenido para escritores y autores en madrid",
    intent: "informacional",
    createdAt: "2026-12-07",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector escritores y autores). Imágenes Unsplash (Jodie Cook, Araix Rand).",
  },
  {
    slug: "grabar-contenido-chefs-obradores-panaderias-madrid",
    keyword: "grabar contenido para chefs obradores y panaderias en madrid",
    intent: "informacional",
    createdAt: "2026-12-08",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector chefs, obradores y panaderías). Imágenes Unsplash (Pylyp Sukhenko, Theme Photos).",
  },
  {
    slug: "grabar-contenido-joyerias-marcas-joyeria-madrid",
    keyword: "grabar contenido para joyerias y marcas de joyeria en madrid",
    intent: "informacional",
    createdAt: "2026-12-09",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector joyerías y marcas de joyería). Imágenes Unsplash (Brooks Leibee, Tahlia Doyle).",
  },
  {
    slug: "grabar-contenido-estudios-yoga-pilates-madrid",
    keyword: "grabar contenido para estudios de yoga y pilates en madrid",
    intent: "informacional",
    createdAt: "2026-12-10",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector estudios de yoga y pilates). Imágenes Unsplash (Alex Shaw, Roxana Popovici).",
  },
  {
    slug: "grabar-contenido-musicos-artistas-madrid",
    keyword: "grabar contenido para musicos y artistas en madrid",
    intent: "informacional",
    createdAt: "2026-12-11",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector músicos y artistas). Imágenes Unsplash (Austin Neill, Jonathan Farber).",
  },
  {
    slug: "grabar-contenido-bodegas-vinotecas-bebidas-madrid",
    keyword: "grabar contenido para bodegas vinotecas y marcas de bebidas en madrid",
    intent: "informacional",
    createdAt: "2026-12-12",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (listas prioridad 1/2 y rotación agotadas; nuevo sector bodegas, vinotecas y bebidas). Imágenes Unsplash (Caroline Attwood, Javier Balseiro).",
  },
  {
    slug: "grabar-contenido-decoracion-muebles-hogar-madrid",
    keyword: "grabar contenido para marcas de decoracion muebles y hogar en madrid",
    intent: "informacional",
    createdAt: "2026-12-13",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (abogados ya cubierto; nuevo sector decoración, muebles y hogar). Imágenes Unsplash (Spacejoy, Annie Spratt).",
  },
  {
    slug: "grabar-contenido-empresas-industriales-b2b-madrid",
    keyword: "grabar contenido para empresas industriales y b2b en madrid",
    intent: "informacional",
    createdAt: "2026-12-14",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (nuevo sector empresas industriales y B2B, distinto de startups-saas y asesorias-consultoras). Imágenes Unsplash (Adrian Sulyok, Campaign Creators).",
  },
  {
    slug: "grabar-contenido-youtubers-streamers-madrid",
    keyword: "grabar contenido para youtubers streamers y creadores en madrid",
    intent: "informacional",
    createdAt: "2026-12-15",
    status: "published",
    notes: "Auto-generado por blog-auto-a0studios. SC: sin datos (invalid_grant en API), fallback evergreen vertical (nuevo sector youtubers, streamers y creadores; listas prioridad 1/2 y rotación agotadas). Imágenes Unsplash (Will Francis, TheRegisti).",
  },
  {
    slug: "grabar-contenido-escuelas-idiomas-profesores-madrid",
    keyword: "grabar contenido para escuelas de idiomas y profesores en madrid",
    intent: "informacional",
    createdAt: "2026-12-16",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas Prioridad 1 y 2 agotadas, se elige vertical nuevo (escuelas de idiomas y profesores), hermano de academias, ponentes y coaches. Imágenes Unsplash (Centre for Ageing Better, Wes Hicks). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-servicios-a-domicilio-oficios-madrid",
    keyword: "grabar contenido para empresas de servicios a domicilio y oficios en madrid",
    intent: "informacional",
    createdAt: "2026-12-17",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas Prioridad 1 y 2 agotadas, se elige vertical nuevo (servicios a domicilio y oficios). Imágenes Unsplash (Danielle-Claude Bélanger, Anirban Sarkar). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-autoescuelas-formacion-vial-madrid",
    keyword: "grabar contenido para autoescuelas y formacion vial en madrid",
    intent: "informacional",
    createdAt: "2026-12-18",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas Prioridad 1 y 2 agotadas, se elige vertical nuevo (autoescuelas y formación vial). Imágenes Unsplash (Bas Peperzak, Sam McGhee). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-administradores-fincas-madrid",
    keyword: "grabar contenido para administradores de fincas en madrid",
    intent: "informacional",
    createdAt: "2026-12-19",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas Prioridad 1 y 2 agotadas, se elige vertical nuevo (administradores de fincas). Imágenes Unsplash (ftodne, Dylan Gillis). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-empresas-ciberseguridad-it-madrid",
    keyword: "grabar contenido para empresas de ciberseguridad e it en madrid",
    intent: "informacional",
    createdAt: "2026-12-20",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas Prioridad 1 y 2 agotadas, se elige vertical nuevo (ciberseguridad e IT). Imágenes Unsplash (Markus Spiske, Sam McGhee). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-empresas-logistica-transporte-madrid",
    keyword: "grabar contenido para empresas de logistica y transporte en madrid",
    intent: "informacional",
    createdAt: "2026-12-21",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consulta 90d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas Prioridad 1, 2 y rotación público extranjero agotadas, se elige vertical nuevo (logística y transporte). Imágenes Unsplash (Marcin Jozwiak) y Pexels (Kampus Production). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-empresas-limpieza-facility-services-madrid",
    keyword: "grabar contenido para empresas de limpieza y facility services en madrid",
    intent: "informacional",
    createdAt: "2026-12-22",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant, token OAuth caducado, escalar a Dani). Fallback evergreen: listas agotadas, vertical nuevo (limpieza y facility services). Imágenes Unsplash (Towfiqu barbhuiya, Sam McGhee). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-coworkings-oficinas-flexibles-madrid",
    keyword: "grabar contenido para coworkings y oficinas flexibles en madrid",
    intent: "informacional",
    createdAt: "2026-12-23",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant en consultas 90d/28d, token OAuth caducado, escalar a Dani). Fallback evergreen: listas agotadas, vertical nuevo (coworkings y oficinas flexibles). Imágenes Unsplash (CoWomen, Sam McGhee). EN publicado en el mismo commit.",
  },
  {
    slug: "grabar-contenido-ingenierias-consultoria-tecnica-madrid",
    keyword: "grabar contenido para ingenierias y consultoras tecnicas en madrid",
    intent: "informacional",
    createdAt: "2026-12-24",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant, token OAuth caducado, escalar a Dani). Fallback evergreen: listas agotadas (rotación 1/3 también agotada), vertical nuevo (ingenierías y consultoría técnica). Backlog EN: grabar-contenido-psicologos-terapeutas-madrid ya estaba traducido (falso positivo del grep por clave en misma línea que '},'). Imágenes Unsplash (Daniel McCullough, Alvis Wolff).",
  },
  {
    slug: "grabar-contenido-empresas-mudanzas-guardamuebles-madrid",
    keyword: "grabar contenido para empresas de mudanzas y guardamuebles en madrid",
    intent: "informacional",
    createdAt: "2026-12-25",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant, token OAuth caducado, escalar a Dani). Fallback evergreen: listas agotadas (rotación 1/3 no aplica), vertical nuevo (mudanzas y guardamuebles). Backlog EN: ninguno (psicologos ya traducido, falso positivo del grep). Imágenes Unsplash (Dina Badamshina, CHUTTERSNAP).",
  },
  {
    slug: "grabar-contenido-catering-banquetes-madrid",
    keyword: "grabar contenido para empresas de catering y banquetes en madrid",
    intent: "informacional",
    createdAt: "2026-12-26",
    status: "published",
    notes:
      "Auto-generado por blog-auto-a0studios. SC: sin datos (RefreshError invalid_grant, token OAuth caducado, escalar a Dani). Fallback evergreen: listas agotadas (rotación 1/3 no aplica), vertical nuevo (catering y banquetes). Backlog EN: ninguno (psicologos ya traducido, falso positivo del grep). Imágenes Unsplash (Saile Ilyas, Pylyp Sukhenko).",
  },
];

export function findSimilarTopic(term: string) {
  const normalized = term.toLowerCase();
  return blogMemory.find(
    (entry) =>
      normalized.includes(entry.keyword.toLowerCase()) ||
      entry.keyword.toLowerCase().includes(normalized)
  );
}
