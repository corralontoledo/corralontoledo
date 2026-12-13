const RUBROS_CORRALON = [
    {
        id: "OBRA GRUESA",
        titulo: "Obra Gruesa",
        icono: "fa-cubes",
        resumen: "Base resistente para cimientos, paredes portantes, revoques y carpetas.",
        items: [
            "Cementos Portland y de albañilería",
            "Cales hidráulicas y áreas",
            "Ladrillos cerámicos y huecos",
            "Arena, ripio y piedra partida"
        ]
    },
    {
        id: "HIERROS",
        titulo: "Hierros y Mallas",
        icono: "fa-bars",
        resumen: "Armaduras y refuerzos estructurales para columnas, vigas, encadenados y losas.",
        items: [
            "Hierros nervados en barras de 12 m",
            "Mallas electrosoldadas de distintos diámetros",
            "Alambre negro recocido y galvanizado",
            "Estribos y fijaciones de obra"
        ]
    },
    {
        id: "TECHOS",
        titulo: "Techos y Cubiertas",
        icono: "fa-home",
        resumen: "Soluciones para cubiertas livianas y losas con aislación térmica.",
        items: [
            "Viguetas pretensadas Tensolite",
            "Ladrillos rapilosa y de tergopol para losa",
            "Chapas acanaladas y trapezoidales",
            "Aislantes térmicos e hidrófugos"
        ]
    },
    {
        id: "CONSTRUCCION EN SECO",
        titulo: "Construcción en Seco",
        icono: "fa-layer-group",
        resumen: "Tabiques interiores, revestimientos y cielorrasos con línea completa Durlock.",
        items: [
            "Placas de yeso estándar, antihumedad verde, PVC y Superboard",
            "Perfilería metálica (soleras, montantes, largueros y travesaños)",
            "Tornillos T1, T2 y fijaciones con tarugo",
            "Masillas, cintas tramadas y buñas perimetrales"
        ]
    },
    {
        id: "PINTURERIA",
        titulo: "Pinturería e Impermeabilizantes",
        icono: "fa-paint-roller",
        resumen: "Protección y terminación para fachadas, medianeras, techos e interiores.",
        items: [
            "Látex interior y exterior",
            "Membranas líquidas y fibradas",
            "Esmaltes sintéticos y anticorrosivos",
            "Rodillos, pinceles, enduidos y fijadores"
        ]
    },
    {
        id: "SANITARIOS Y ELECTRICIDAD",
        titulo: "Sanitarios y Electricidad",
        icono: "fa-faucet",
        resumen: "Instalaciones de agua, desagüe y distribución eléctrica para tu proyecto.",
        items: [
            "Cañerías de termofusión y PVC cloacal",
            "Tanques de agua y accesorios",
            "Cables normalizados, cajas y tableros",
            "Elementos de protección y comando"
        ]
    }
];

const PRODUCTOS_BASE = [
    // Obra gruesa, hierros y techos
    { codigo: "CEM01", nombre: "Cemento Portland Normal x 50 kg", rubro: "OBRA GRUESA", precio: 9800 },
    { codigo: "CAL01", nombre: "Cal Hidráulica x 25 kg", rubro: "OBRA GRUESA", precio: 4600 },
    { codigo: "LAD01", nombre: "Ladrillo rapilosa 12,2 x 40 x 25 cm", rubro: "OBRA GRUESA", precio: 420 },
    { codigo: "ARI01", nombre: "Arena Fina por m³", rubro: "OBRA GRUESA", precio: 24500 },
    { codigo: "HIE08", nombre: "Hierro Nervado ADN 420 Ø 8mm x 12m", rubro: "HIERROS", precio: 8900 },
    { codigo: "HIE10", nombre: "Hierro Nervado ADN 420 Ø 10mm x 12m", rubro: "HIERROS", precio: 13800 },
    { codigo: "MAL15", nombre: "Malla Electrosoldada", rubro: "HIERROS", precio: 19500 },
    { codigo: "VIG40", nombre: "Vigueta Pretensada Tensolite", rubro: "TECHOS", precio: 11200 },
    { codigo: "LADTER01", nombre: "Ladrillo Tergopol para Losa 12x40x100 cm", rubro: "TECHOS", precio: 5400 },

    // Construcción en Seco - Durlock y Fijaciones
    { codigo: "TRA122", nombre: "DURLOCK TRAVESAÑO 1.22MM X 26MM", rubro: "CONSTRUCCION EN SECO", precio: 2000 },
    { codigo: "TRA061", nombre: "DURLOCK TRAVESAÑO 0.61MM X 26MM", rubro: "CONSTRUCCION EN SECO", precio: 1100 },
    { codigo: "SOL70", nombre: "DURLOCK SOLERA 70MM X 2.600 ML 0.52", rubro: "CONSTRUCCION EN SECO", precio: 6300 },
    { codigo: "SOL35", nombre: "DURLOCK SOLERA 35MM X 2600ML (0.52)", rubro: "CONSTRUCCION EN SECO", precio: 4700 },
    { codigo: "PVC60", nombre: "DURLOCK PLACA YESO C/PVC RUGOSA 8UNI 60X60", rubro: "CONSTRUCCION EN SECO", precio: 42400 },
    { codigo: "PLAH12", nombre: "DURLOCK PLACA YESO ANTIHUMEDAD 12.5 1.20X2.40 - VERDE", rubro: "CONSTRUCCION EN SECO", precio: 35100 },
    { codigo: "PLA095", nombre: "DURLOCK PLACA YESO 9.5MM X 1.2X2.4", rubro: "CONSTRUCCION EN SECO", precio: 14900 },
    { codigo: "PLA12", nombre: "DURLOCK PLACA YESO 12.5MM X 1.2X2.4", rubro: "CONSTRUCCION EN SECO", precio: 16500 },
    { codigo: "SUP08", nombre: "DURLOCK PLACA SUPERBOARD 8 MM 2.4 X 1.2", rubro: "CONSTRUCCION EN SECO", precio: 67000 },
    { codigo: "SUP06", nombre: "DURLOCK PLACA SUPERBOARD 6 MM 2.4 X 1.2", rubro: "CONSTRUCCION EN SECO", precio: 50900 },
    { codigo: "MON35", nombre: "DURLOCK MONTANTE 35MM X 2.600 ML", rubro: "CONSTRUCCION EN SECO", precio: 5500 },
    { codigo: "MON70", nombre: "DURLOCK MONTANTE 0.52 70MM X 2.600 ML", rubro: "CONSTRUCCION EN SECO", precio: 6900 },
    { codigo: "LAR366", nombre: "DURLOCK LARGUERO 3.66MM X 2600MM", rubro: "CONSTRUCCION EN SECO", precio: 5900 },
    { codigo: "CIN90", nombre: "DURLOCK CINTA TRAMADA P/PLACA YESO 5 CM X 90 M - FIB-MA", rubro: "CONSTRUCCION EN SECO", precio: 5800 },
    { codigo: "CIN20", nombre: "DURLOCK CINTA TRAMADA 50 X 20", rubro: "CONSTRUCCION EN SECO", precio: 6700 },
    { codigo: "BUN040", nombre: "DURLOCK BUÑA PERIMETRAL 0.40 X 2600", rubro: "CONSTRUCCION EN SECO", precio: 3900 },
    { codigo: "MAS10L", nombre: "DURLOCK BALDE MASILLA/YESO P/PLACAS 10L", rubro: "CONSTRUCCION EN SECO", precio: 32500 },
    { codigo: "MAS7K", nombre: "DURLOCK BALDE MASILLA P/PLACA X 7 KG", rubro: "CONSTRUCCION EN SECO", precio: 15300 },
    { codigo: "MAS32K", nombre: "DURLOCK BALDE MASILLA P/PLACA X 32 KG", rubro: "CONSTRUCCION EN SECO", precio: 55900 },
    { codigo: "TORT1A", nombre: "TORNILLO T1 PUNTA AGUJA (caja x 200)", rubro: "CONSTRUCCION EN SECO", precio: 5200 },
    { codigo: "TORT1M", nombre: "TORNILLO T1 PUNTA MECHA (caja x 200)", rubro: "CONSTRUCCION EN SECO", precio: 5400 },
    { codigo: "TORT2", nombre: "TORNILLO T2 PUNTA AGUJA (caja x 200)", rubro: "CONSTRUCCION EN SECO", precio: 5200 },
    { codigo: "FIJ06", nombre: "Fijaciones Taco y tornillo 6 (bolsa x 50)", rubro: "CONSTRUCCION EN SECO", precio: 3200 },
    { codigo: "FIJ08", nombre: "Fijaciones Taco y tornillo 8 (bolsa x 50)", rubro: "CONSTRUCCION EN SECO", precio: 3900 },
    { codigo: "FIJ10", nombre: "Fijaciones Taco y tornillo 10 (bolsa x 50)", rubro: "CONSTRUCCION EN SECO", precio: 4800 },

    // Pinturería
    { codigo: "PIN20", nombre: "Látex Interior/Exterior Blanco x 20 Lts", rubro: "PINTURERIA", precio: 54000 },
    { codigo: "SIN04", nombre: "Esmalte Sintético Brillante x 4 Lts", rubro: "PINTURERIA", precio: 28500 },
    { codigo: "MEM20", nombre: "Membrana Líquida Impermeabilizante x 20 Lts", rubro: "PINTURERIA", precio: 69000 },

    // Sanitarios y Electricidad
    { codigo: "TAN10", nombre: "Tanque Tricapa 1000 Lts con Accesorios", rubro: "SANITARIOS Y ELECTRICIDAD", precio: 168000 }
];