const PRODUCTOS_BASE = [
    // Ladrillos y bloques (Construcción Tradicional)
    { codigo: "CAMPO-5X12X25", nombre: "GENERICO LADRILLO DE CAMPO 5 X 12 X 25 COMUN", rubro: "Construcción Tradicional", precio: 200 },
    { codigo: "LADRILLON-5X15X24", nombre: "GENERICO LADRILLON 5X15X24", rubro: "Construcción Tradicional", precio: 250 },
    { codigo: "FANTINI-P12", nombre: "CERAMICA FANTINI PORTANTE 12 X 120 UNI", rubro: "Construcción Tradicional", precio: 1180 },
    { codigo: "FANTINI-P18", nombre: "CERAMICA FANTINI PORTANTE 18 X 90 UNI", rubro: "Construcción Tradicional", precio: 1420 },
    { codigo: "TERGOPOL-12X40X100", nombre: "GENERICO LADRILLO TECHO TERGOPOL 12X40X100 LOZA", rubro: "Construcción Tradicional", precio: 6300 },

    // Mallas electrosoldadas
    { codigo: "52", nombre: "GERDAU MALLA 4.2 3X2 15X25", rubro: "Construcción Tradicional", precio: 32000 },
    { codigo: "SADASDA12", nombre: "GERDAU MALLA 4.2 6X2 15X15", rubro: "Construcción Tradicional", precio: 58000 },
    { codigo: "53", nombre: "GERDAU MALLA 5.5 3X2 15X25", rubro: "Construcción Tradicional", precio: 45000 },
    { codigo: "37219", nombre: "GENERICO MALLA 5.5 6 X 2 15X15", rubro: "Construcción Tradicional", precio: 82000 },

    // Materiales base y áridos
    { codigo: "CEM-50", nombre: "Cemento Portland x 50kg", rubro: "Construcción Tradicional", precio: 15000 },
    { codigo: "CAL-25", nombre: "Cal Hidratada x 25kg", rubro: "Construcción Tradicional", precio: 8500 },
    { codigo: "ARENA-M3", nombre: "Arena para Obra (m³)", rubro: "Construcción Tradicional", precio: 22000 },
    { codigo: "RIPIO-M3", nombre: "Ripio / Cascote (m³)", rubro: "Construcción Tradicional", precio: 25000 },

    // Construcción en Seco
    { codigo: "SEC-PLACA-125", nombre: "Placa de Yeso 12,5 mm", rubro: "Construcción en Seco", precio: 19500 },
    { codigo: "SEC-PLACA-9", nombre: "Placa de Yeso 9 mm", rubro: "Construcción en Seco", precio: 17500 },
    { codigo: "SEC-PLACA-RH", nombre: "Placa de Yeso RH Antihumedad 12,5 mm", rubro: "Construcción en Seco", precio: 24500 },
    { codigo: "SEC-SUPERBOARD", nombre: "Placa Cementicia Superboard", rubro: "Construcción en Seco", precio: 28000 },
    { codigo: "SEC-SOL-35", nombre: "Solera 35 mm", rubro: "Construcción en Seco", precio: 9500 },
    { codigo: "SEC-MON-35", nombre: "Montante 35 mm", rubro: "Construcción en Seco", precio: 11000 },
    { codigo: "SEC-SOL-70", nombre: "Solera 70 mm", rubro: "Construcción en Seco", precio: 13500 },
    { codigo: "SEC-MON-70", nombre: "Montante 70 mm", rubro: "Construcción en Seco", precio: 15500 },
    { codigo: "SEC-BUNA", nombre: "Cantonera / Buña Perimetral", rubro: "Construcción en Seco", precio: 4500 },
    { codigo: "SEC-T1", nombre: "Tornillos T1", rubro: "Construcción en Seco", precio: 6500 },
    { codigo: "SEC-T2", nombre: "Tornillos T2", rubro: "Construcción en Seco", precio: 7500 },
    { codigo: "SEC-CINTA-M", nombre: "Cinta Papel Microperforada", rubro: "Construcción en Seco", precio: 6000 },
    { codigo: "SEC-CINTA-T", nombre: "Cinta Tramada para Juntas", rubro: "Construcción en Seco", precio: 5500 },
    { codigo: "SEC-MASILLA", nombre: "Masilla / Enduido para Juntas", rubro: "Construcción en Seco", precio: 16500 },

    // Pinturería
    { codigo: "PIN-LATEX", nombre: "Látex Interior / Exterior x 20L", rubro: "Pinturería", precio: 68000 },
    { codigo: "PIN-SINTETICO", nombre: "Pintura Sintética", rubro: "Pinturería", precio: 24000 },
    { codigo: "PIN-IMP", nombre: "Impermeabilizante / Membrana x 20L", rubro: "Pinturería", precio: 84000 },
    { codigo: "PIN-ROD-22", nombre: "Rodillo 22 cm", rubro: "Pinturería", precio: 9500 },
    { codigo: "PIN-ROD-17", nombre: "Rodillo 17 cm", rubro: "Pinturería", precio: 8200 },
    { codigo: "PIN-PINCEL", nombre: "Pincel para Terminaciones", rubro: "Pinturería", precio: 4200 },
    { codigo: "PIN-LIJA", nombre: "Lija al Agua / Madera", rubro: "Pinturería", precio: 1800 }
];
