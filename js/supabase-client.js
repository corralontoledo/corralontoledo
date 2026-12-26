const SUPABASE_URL = "https://lawiuqwhuwsnlnpljclx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxhd2l1cXdodXdzbmxucGxqY2x4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MDU4OTcsImV4cCI6MjExMzI4MTg5N30.6BEpprvZfo7QmAtBBMdMtQtaEJ6Gj2ajzKzkG1fAkaM";

if (window.supabase && typeof window.supabase.createClient === "function") {
    window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
    console.warn("SDK de Supabase no cargado antes de supabase-client.js");
}

const sb = window.sb || null;
let catalogoCache = new Map();

async function cargarCatalogoRemoto() {
    if (!window.sb) return [];

    const { data, error } = await window.sb
        .from("productos")
        .select("id, sku, nombre, categoria, unidad, precio_unitario, activo")
        .eq("activo", true)
        .order("nombre", { ascending: true });

    if (error) {
        console.warn("Error cargando catálogo remoto:", error.message);
        return [];
    }

    const lista = Array.isArray(data) ? data : [];
    catalogoCache.clear();
    for (const item of lista) {
        if (item.sku) catalogoCache.set(String(item.sku).trim().toLowerCase(), item);
        if (item.nombre) catalogoCache.set(String(item.nombre).trim().toLowerCase(), item);
    }
    return lista;
}

function buscarPrecioCatalogo(clave) {
    if (!clave) return 0;
    const hit = catalogoCache.get(String(clave).trim().toLowerCase());
    return hit ? Number(hit.precio_unitario) || 0 : 0;
}

async function crearPresupuestoEnSupabase(registro) {
    if (!window.sb) return { ok: false, motivo: "Cliente Supabase no inicializado" };

    const nombreCliente = registro.cliente || "Borrador web";

    const { data: cabecera, error: errCab } = await window.sb
        .from("presupuestos")
        .insert({
            codigo: registro.codigo,
            fecha_texto: registro.fecha,
            hora_texto: registro.hora,
            cliente: nombreCliente,
            cliente_nombre: nombreCliente,
            celular: registro.celular || "",
            obra: registro.obra || "",
            canal: registro.canal || "Web",
            estado: registro.estado || "borrador",
            total: Number(registro.total) || 0,
            creado_en: new Date().toISOString()
        })
        .select("id")
        .single();

    if (errCab) {
        console.error("Error insertando presupuesto:", errCab);
        return { ok: false, motivo: errCab.message };
    }

    if (cabecera?.id && Array.isArray(registro.items) && registro.items.length) {
        const filas = registro.items.map((it) => {
            const desc = it.nombre || it.descripcion || "Producto";
            return {
                presupuesto_id: cabecera.id,
                sku: it.codigo || "",
                nombre: desc,
                descripcion: desc,
                precio_unitario: Number(it.precio) || 0,
                cantidad: Number(it.cantidad) || 1,
                subtotal: Number(it.subtotal) || 0
            };
        });

        const { error: errItems } = await window.sb
            .from("presupuesto_items")
            .insert(filas);

        if (errItems) {
            console.error("Error insertando ítems:", errItems);
            return { ok: false, motivo: errItems.message };
        }
    }

    return { ok: true, id: cabecera?.id || null };
}

async function listarPresupuestosSupabase() {
    if (!window.sb) return { ok: false, data: [], motivo: "Cliente Supabase no inicializado" };

    const { data, error } = await window.sb
        .from("presupuestos")
        .select(`
            id,
            codigo,
            fecha_texto,
            hora_texto,
            cliente,
            cliente_nombre,
            celular,
            obra,
            canal,
            estado,
            total,
            creado_en,
            presupuesto_items (
                id,
                sku,
                nombre,
                descripcion,
                precio_unitario,
                cantidad,
                subtotal
            )
        `)
        .order("creado_en", { ascending: false });

    if (error) {
        console.error("Error listando presupuestos:", error);
        return { ok: false, data: [], motivo: error.message };
    }

    return { ok: true, data: Array.isArray(data) ? data : [] };
}

async function actualizarEstadoPresupuestoSupabase(id, estado) {
    if (!window.sb || !id) return { ok: false, motivo: "Parámetros inválidos" };

    const { error } = await window.sb
        .from("presupuestos")
        .update({ estado })
        .eq("id", id);

    if (error) {
        console.error("Error actualizando estado:", error);
        return { ok: false, motivo: error.message };
    }
    return { ok: true };
}