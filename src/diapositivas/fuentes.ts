// Orden de primera aparición. El identificador permanece estable si se reordena la lista.
type Ficha = { autor: string; titulo: string; detalle: string; url?: string; licencia?: string }
const doi = (id: string) => 'https://doi.org/' + id
const commons = (archivo: string) => 'https://commons.wikimedia.org/wiki/File:' + archivo
const catalogo = {
  Prince: {
    autor: 'J. L. Prince y J. M. Links (2015)', titulo: 'Medical Imaging Signals and Systems',
    detalle: 'Pearson · 2.ª edición · ISBN 9780132145183',
  },
  Suetens: {
    autor: 'P. Suetens (2017)', titulo: 'Fundamentals of Medical Imaging',
    detalle: 'Cambridge University Press · 3.ª edición', url: doi('10.1017/9781316671849'),
  },
  Mano: {
    autor: 'M. Häggström (2017)', titulo: 'X-ray of normal hand by dorsoplantar projection',
    detalle: 'Wikimedia Commons · Radiografía de la mano · CC0', url: commons('X-ray_of_normal_hand_by_dorsoplantar_projection.jpg'),
    licencia: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  Eco: {
    autor: 'Isis (2005)', titulo: 'Eco – 12 semanas',
    detalle: 'Wikimedia Commons · Ecografía obstétrica · Dominio público', url: commons('Eco_-_12_semanas.jpg'),
  },
  RM: {
    autor: "everyone’s idle (2009)", titulo: 'MRI brain sagittal section',
    detalle: 'Wikimedia Commons · Resonancia magnética · CC BY-SA 2.0', url: commons('MRI_brain_sagittal_section.jpg'),
    licencia: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  Palma: {
    autor: 'Y. Matsumoto et al. (2018)', titulo: 'Label-free photoacoustic imaging of human palmar vessels: a structural morphological analysis',
    detalle: 'Scientific Reports 8, 786 · Recortes de la fig. 1a y 1b · CC BY 4.0', url: doi('10.1038/s41598-018-19161-z'),
    licencia: 'https://creativecommons.org/licenses/by/4.0/',
  },
  WangHu: {
    autor: 'L. V. Wang y S. Hu (2012)', titulo: 'Photoacoustic tomography: In vivo imaging from organelles to organs',
    detalle: 'Science 335, 1458–1462', url: doi('10.1126/science.1216210'),
  },
  Beard: {
    autor: 'P. Beard (2011)', titulo: 'Biomedical photoacoustic imaging',
    detalle: 'Interface Focus 1, 602–631', url: doi('10.1098/rsfs.2011.0028'),
  },
  Janus: {
    autor: 'F. Castro Chaves', titulo: 'JanusPA · Phantom mamario y simulaciones fotoacústicas',
    detalle: 'TFG, cap. 4 · Geometría, máscara de oro y datos de presión · Visualizaciones propias a 810, 840 y 931 nm',
  },
  Murray: {
    autor: 'C. D. Murray (1926)', titulo: 'The physiological principle of minimum work: I. The vascular system and the cost of blood volume',
    detalle: 'PNAS 12, 207–214 · Ramificación vascular', url: doi('10.1073/pnas.12.3.207'),
  },
  Kruger: {
    autor: 'R. A. Kruger et al. (2010)', titulo: 'Photoacoustic angiography of the breast',
    detalle: 'Medical Physics 37 · Referencia anatómica del phantom', url: doi('10.1118/1.3497677'),
  },
  Jacques: {
    autor: 'S. L. Jacques (2014)', titulo: 'Coupling 3D Monte Carlo light transport in optically heterogeneous tissues to photoacoustic signal generation',
    detalle: 'Photoacoustics 2, 137–142', url: doi('10.1016/j.pacs.2014.09.001'),
  },
  MCML: {
    autor: 'L. Wang, S. L. Jacques y L. Zheng (1995)', titulo: 'MCML—Monte Carlo modeling of light transport in multi-layered tissues',
    detalle: 'Computer Methods and Programs in Biomedicine 47, 131–146', url: doi('10.1016/0169-2607(95)01640-F'),
  },
  Treeby: {
    autor: 'B. E. Treeby y B. T. Cox (2010)', titulo: 'k-Wave: MATLAB toolbox for the simulation and reconstruction of photoacoustic wave fields',
    detalle: 'Journal of Biomedical Optics 15, 021314 · Propagación acústica', url: doi('10.1117/1.3360308'),
  },
  Einstein: {
    autor: 'O. J. Turner (1947)', titulo: 'Albert Einstein Head',
    detalle: 'Wikimedia Commons · Retrato de Albert Einstein · Edición de PM_Poon y Dantadd', url: commons('Albert_Einstein_Head.jpg'),
  },
  Fielding: {
    autor: 'H. H. Fielding y G. A. Worth (2018)', titulo: 'Using time-resolved photoelectron spectroscopy to unravel the electronic relaxation dynamics of photoexcited molecules',
    detalle: 'Chemical Society Reviews 47, 309–321', url: doi('10.1039/C7CS00627F'),
  },
  Terazima: {
    autor: 'M. Terazima (2001)', titulo: 'Energy transfer from photoexcited electronic states to the thermal modes',
    detalle: 'Bulletin of the Chemical Society of Japan 74, 595–611', url: doi('10.1246/bcsj.74.595'),
  },
  Zhou: {
    autor: 'Y. Zhou, J. Yao y L. V. Wang (2016)', titulo: 'Tutorial on photoacoustic tomography',
    detalle: 'Journal of Biomedical Optics 21, 061007', url: doi('10.1117/1.JBO.21.6.061007'),
  },
  Xu: {
    autor: 'M. Xu y L. V. Wang (2005)', titulo: 'Universal back-projection algorithm for photoacoustic computed tomography',
    detalle: 'Physical Review E 71, 016706 · Fundamentos de la reconstrucción', url: doi('10.1103/PhysRevE.71.016706'),
  },
  WangGao: {
    autor: 'L. V. Wang y L. Gao (2014)', titulo: 'Photoacoustic microscopy and computed tomography: From bench to bedside',
    detalle: 'Annual Review of Biomedical Engineering 16, 155–185', url: doi('10.1146/annurev-bioeng-071813-104553'),
  },
  Yao: {
    autor: 'D. K. Yao et al. (2014)', titulo: 'Photoacoustic measurement of the Grüneisen parameter of tissue',
    detalle: 'Journal of Biomedical Optics 19, 017007 · Agua y grasa subcutánea porcina a 22 °C', url: doi('10.1117/1.JBO.19.1.017007'),
  },
  Sangre: {
    autor: 'Y. Villanueva-Palero et al. (2017)', titulo: 'Quantitative photoacoustic integrating sphere (QPAIS) platform for absorption coefficient and Grüneisen parameter measurements: Demonstration with human blood',
    detalle: 'Photoacoustics 6 · Sangre humana a 22 °C', url: doi('10.1016/j.pacs.2017.03.004'),
  },
  Mama: {
    autor: 'E. Fakhrejahani et al. (2015)', titulo: 'Clinical report on the first prototype of a photoacoustic tomography system with dual illumination for breast cancer imaging',
    detalle: 'PLOS ONE 10, e0139113 · Γ = 0,20 supuesto en el modelo a temperatura corporal', url: doi('10.1371/journal.pone.0139113'),
  },
  Prahl: {
    autor: 'S. Prahl (1998)', titulo: 'Tabulated molar extinction coefficient for hemoglobin in water',
    detalle: 'Oregon Medical Laser Center · Espectros de Hb y HbO₂', url: 'https://omlc.org/spectra/hemoglobin/summary.html',
  },
  Agua: {
    autor: 'G. M. Hale y M. R. Querry (1973)', titulo: 'Optical constants of water in the 200-nm to 200-μm wavelength region',
    detalle: 'Applied Optics 12, 555–563 · Espectro de agua distribuido por OMLC', url: doi('10.1364/AO.12.000555'),
  },
  Lipidos: {
    autor: 'R. L. P. van Veen et al. (2004)', titulo: 'Determination of VIS-NIR absorption coefficients of mammalian fat, with time- and spatially resolved diffuse reflectance and transmission spectroscopy',
    detalle: 'Biomedical Optics, SF4 · Espectro de lípidos distribuido por OMLC', url: doi('10.1364/BIO.2004.SF4'),
  },
  Bosschaart: {
    autor: 'N. Bosschaart et al. (2014)', titulo: 'A literature review and novel theoretical approach on the optical properties of whole blood',
    detalle: 'Lasers in Medical Science 29 · Parámetros nominales de la sangre', url: doi('10.1007/s10103-013-1446-7'),
  },
  Cox: {
    autor: 'B. Cox et al. (2012)', titulo: 'Quantitative spectroscopic photoacoustic imaging: A review',
    detalle: 'Journal of Biomedical Optics 17, 061202', url: doi('10.1117/1.JBO.17.6.061202'),
  },
  Tarvainen: {
    autor: 'T. Tarvainen y B. Cox (2024)', titulo: 'Quantitative photoacoustic tomography: Modeling and inverse problems',
    detalle: 'Journal of Biomedical Optics 29, S11509', url: doi('10.1117/1.JBO.29.S1.S11509'),
  },
  Tzoumas: {
    autor: 'S. Tzoumas y V. Ntziachristos (2017)', titulo: 'Spectral unmixing techniques for optoacoustic imaging of tissue pathophysiology',
    detalle: 'Philosophical Transactions of the Royal Society A 375, 20170262', url: doi('10.1098/rsta.2017.0262'),
  },
  Dumani: {
    autor: 'D. Dumani, I.-C. Sun y S. Emelianov (2017)', titulo: 'In vivo photoacoustic detection of lymph node metastasis using glycol-chitosan-coated gold nanoparticles',
    detalle: 'IEEE International Ultrasonics Symposium · Fig. 3 y método de cuatro longitudes de onda', url: doi('10.1109/ULTSYM.2017.8091666'),
  },
  Oro: {
    autor: 'D. Dumani', titulo: 'Espectro fotoacústico normalizado de nanopartículas de oro recubiertas con glicol quitosano',
    detalle: 'Datos proporcionados al autor · 680–970 nm · Respuesta relativa usada en JanusPA, TFG, cap. 4',
  },
  Propuesta: {
    autor: 'F. Castro Chaves', titulo: 'Anteproyecto del TFG · Selección espectral y montaje experimental propuesto',
    detalle: 'TFG, cap. 1 · Producto de cocientes, esquema del montaje y objetivos iniciales',
  },
  Kim: {
    autor: 'S. Kim et al. (2011)', titulo: 'In vivo three-dimensional spectroscopic photoacoustic imaging for monitoring nanoparticle delivery',
    detalle: 'Biomedical Optics Express 2, 2540–2550 · Método de comparación', url: doi('10.1364/BOE.2.002540'),
  },
  Garcia: {
    autor: 'A. Garcia-Uribe et al. (2015)', titulo: 'Dual-modality photoacoustic and ultrasound imaging system for noninvasive sentinel lymph node detection in patients with breast cancer',
    detalle: 'Scientific Reports 5, 15748 · Paneles de la fig. 6 · Azul de metileno', url: doi('10.1038/srep15748'),
  },
  Dana: {
    autor: 'N. Dana et al. (2017)', titulo: 'Optimization of dual-wavelength intravascular photoacoustic imaging of atherosclerotic plaques using Monte Carlo optical modeling',
    detalle: 'Journal of Biomedical Optics 22, 106012 · Fig. 7a–c · Lípidos', url: doi('10.1117/1.JBO.22.10.106012'),
  },
  Toriwaki: {
    autor: 'J. Toriwaki y H. Yoshida (2009)', titulo: 'Fundamentals of Three-Dimensional Digital Image Processing',
    detalle: 'Springer · Representación de imágenes tridimensionales mediante vóxeles',
  },
  Kolda: {
    autor: 'T. G. Kolda y B. W. Bader (2009)', titulo: 'Tensor decompositions and applications',
    detalle: 'SIAM Review 51, 455–500 · Producto de Hadamard', url: doi('10.1137/07070111X'),
  },
  Analisis: {
    autor: 'F. Castro Chaves', titulo: 'Formulación del problema de detección e identificabilidad del par y de las operaciones algebraicas',
    detalle: 'Desarrollo propio del TFG, cap. 3, §§ 3.1–3.3 · Resultados 1–6 y 8–14, 16 y 18–20 · Márgenes y oscilación del fondo',
  },
  Tu: {
    autor: 'L. W. Tu (2011)', titulo: 'An Introduction to Manifolds',
    detalle: 'Springer · 2.ª edición, p. 133 · Definición de fibra', url: doi('10.1007/978-1-4419-7400-6'),
  },
  Detectores: {
    autor: 'F. Castro Chaves', titulo: 'Diseño de detectores y selección de longitudes de onda',
    detalle: 'TFG, cap. 4, § 4.2 · Espectros, barrido de 84 390 pares y controles de calibración',
  },
  Validacion: {
    autor: 'F. Castro Chaves', titulo: 'Validación numérica de los detectores',
    detalle: 'TFG, cap. 4, § 4.3 · Barrido de 12 millones de paquetes, cinco realizaciones de ruido y máscaras calibradas',
  },
  Comparacion: {
    autor: 'F. Castro Chaves', titulo: 'Comparación del desempeño de los métodos de detección',
    detalle: 'TFG, cap. 4, § 4.4 · Mapas y métricas con 32 adquisiciones por longitud de onda. Adaptación de Kim et al.',
  },
  Lasphys: {
    autor: 'F. Castro y D. Dumani', titulo: 'A Dual-Wavelength Spectroscopic Framework for Contrast-Agent Detection in Photoacoustic Imaging',
    detalle: 'Manuscrito LASPHYS · Conditional monotonicity and threshold separation',
  },
} satisfies Record<string, Ficha>

export type Fuente = keyof typeof catalogo
export const claves: Fuente[] = Object.keys(catalogo) as Fuente[]
export const numero = (clave: Fuente) => claves.indexOf(clave) + 1
export const ficha = (clave: Fuente): Ficha => catalogo[clave]

// Las fuentes específicas de cada panel o fila se citan junto al contenido.
type Citas = readonly Fuente[]
const porDiapositiva: Record<string, Citas | ((paso: number) => Citas)> = {
  'imagenes-biomedicas': ['Prince','Suetens'],
  disposicion: paso => ([
    ['WangHu','Beard','Janus','Murray','Kruger'], ['Beard','Janus'], ['Janus','Jacques','MCML'],
    ['Janus','Jacques'], ['Beard','Janus','Treeby'],
  ] satisfies Citas[])[paso],
  'experimento-mental': ['Einstein'],
  equilibrio: paso => paso===3 || paso===4 ? ['Fielding','Terazima'] : paso===5 ? ['Beard','Terazima'] : ['WangHu','Beard'],
  'arreglo-transductores': ['Janus','Treeby','Zhou'],
  reconstruccion: ['Janus','Zhou','Xu'],
  'formula-presion-inicial': ['Beard','Zhou','WangGao'],
  'espectros-absorcion': paso => paso===0 ? ['Janus','Prahl','Agua','Lipidos','Bosschaart'] : ['Cox','Tarvainen'],
  fluencia: ['Janus','Jacques','MCML'],
  'presion-inicial': ['Beard','Janus'],
  'vasos-palmares': ['Palma','WangHu'],
  cuantificacion: ['Cox','Tarvainen'],
  'spectral-unmixing': ['Cox','Tzoumas'],
  'spectral-coloring': ['Cox','Tarvainen','Tzoumas'],
  'metodo-dumani': ['Prahl','Dumani','Oro'],
  'producto-directo-inverso': ['Prahl','Oro','Propuesta'],
  'operacion-algebraica': ['Propuesta'],
  ganglios: ['Dumani'],
  'ejemplo-guia': ['Janus','Murray','Kruger'],
  voxeles: paso => paso<4 ? ['Toriwaki'] : ['Janus','Toriwaki'],
  'hipotesis-modelo': ['Tarvainen','Toriwaki'],
  'factorizacion-hadamard': ['Cox','Kolda'],
  'colision-local': ['Janus','Analisis'],
  observaciones: paso => paso===4 ? ['Analisis'] : ['Janus','Analisis'],
  'formulacion-deteccion': ['Janus','Analisis'],
  fibras: ['Analisis','Tu'],
  'criterio-fibras': ['Analisis'],
  instancias: ['Janus','Analisis'],
  'deteccion-binaria': paso => paso===3 ? ['Analisis'] : ['Janus','Analisis'],
  'criterio-disjuncion': ['Analisis'],
  'firmas-espectrales': ['Janus','Prahl'],
  'direccion-fluencia': ['Cox','Analisis'],
  'representacion-par': ['Janus','Prahl','Oro','Analisis'],
  'colision-particular': ['Oro','Analisis'],
  'resultado-combinacion': ['Oro','Analisis'],
  'cono-fondos': ['Analisis'],
  'espacio-generado': ['Analisis'],
  'criterio-conico': ['Analisis'],
  'clasificacion-espectral': ['Analisis'],
  'parametros-libres': ['Analisis'],
  'herencia-colisiones': ['Analisis'],
  'fibras-operaciones': ['Analisis','Tu'],
  'suma-libre': ['Analisis'],
  'resta-libre': ['Analisis'],
  'producto-libre': ['Analisis'],
  'cociente-libre': ['Analisis'],
  'cociente-fijo': ['Analisis'],
  'margenes-separacion': ['Analisis'],
  'respuesta-concentracion': ['Analisis'],
  estadisticos: ['Detectores'],
  'calibracion-umbrales': ['Janus','Detectores'],
  'criterios-seleccion': ['Detectores'],
  'resumen-simulacion': paso => {
    if (paso === 0) return ['Janus','Murray','Kruger','Oro']
    if (paso === 4) return []
    const fuentes: Fuente[] = ['Janus','Jacques','Prahl','Agua','Lipidos','Bosschaart']
    if (paso >= 2) fuentes.push('MCML')
    if (paso === 3) fuentes.push('Cox')
    return fuentes
  },
  'variacion-fluencia': ['Analisis'],
  'critica-cociente': ['Analisis'],
  'derivada-cociente': ['Analisis','Lasphys'],
  'critica-resta': ['Analisis'],
  'construccion': ['Janus','Murray','Kruger'],
  'carga-agente': ['Janus','Oro'],
  'imagenes-simuladas': ['Janus','MCML'],
  'condiciones-evaluacion': ['Janus','Validacion'],
  'detector-resta': ['Detectores'],
  'calibracion': ['Detectores'],
  'espectros-diseno': ['Detectores','Prahl','Agua','Lipidos','Oro'],
  'barrido': ['Detectores'],
  'pares-seleccionados': ['Detectores','Validacion'],
  'metricas': ['Janus','Kim','Comparacion'],
  'respuesta-carga': ['Validacion'],
  'ruido': ['Validacion'],
  'adquisiciones': ['Validacion'],
  'umbrales': ['Validacion'],
  'localizacion': ['Janus','Validacion'],
  'metodos-kim': ['Kim','Comparacion'],
  'conclusion-deteccion': ['Analisis','Tu'],
  'conclusion-factores': ['Janus','Analisis'],
  'conclusion-simulacion': ['Janus','Validacion'],
  'comparacion-kim': ['Kim','Comparacion'],
  'comparacion3d': ['Kim','Comparacion'],
  'comparacion-f1': ['Kim','Comparacion','Validacion'],
  'requisitos': ['Kim','Comparacion'],
}

export function fuentesDe(id: string, paso: number): Citas {
  const fuentes = porDiapositiva[id]
  return typeof fuentes === 'function' ? fuentes(paso) : fuentes ?? []
}
