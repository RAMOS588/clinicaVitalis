import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://azywljpnnfpfhqgzhgaa.supabase.co";
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const supabase = supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export async function listarServiciosSupabase() {
    if (!supabase) return [];
    const { data, error } = await supabase
        .from("servicios_clinica")
        .select("*")
        .order("id", { ascending: false });
    if (error) throw new Error(error.message);
    return data || [];
}

export async function crearServicioSupabase(servicio) {
    if (!supabase) throw new Error("Falta configurar VITE_SUPABASE_ANON_KEY en el archivo .env de la raíz.");
    const { data, error } = await supabase
        .from("servicios_clinica")
        .insert([servicio])
        .select()
        .single();
    if (error) throw new Error(error.message);
    return data;
}

export async function actualizarServicioSupabase(id, cambios) {
    if (!supabase) throw new Error("Falta configurar VITE_SUPABASE_ANON_KEY en el archivo .env de la raíz.");
    const { data, error } = await supabase
        .from("servicios_clinica")
        .update(cambios)
        .eq("id", id)
        .select()
        .single();
    if (error) throw new Error(error.message);
    return data;
}

export async function eliminarServicioSupabase(id) {
    if (!supabase) throw new Error("Falta configurar VITE_SUPABASE_ANON_KEY en el archivo .env de la raíz.");
    const { error } = await supabase
        .from("servicios_clinica")
        .delete()
        .eq("id", id);
    if (error) throw new Error(error.message);
    return true;
}

export async function registrarCitaSupabase(cita) {
    if (!supabase) throw new Error("Falta configurar VITE_SUPABASE_ANON_KEY en el archivo .env de la raíz.");
    const { data, error } = await supabase
        .from("citas")
        .insert([cita])
        .select()
        .single();
    if (error) throw new Error(error.message);
    return data;
}

export async function listarCitasSupabase() {
    if (!supabase) return [];
    const { data, error } = await supabase
        .from("citas")
        .select("*")
        .order("id", { ascending: false });
    if (error) throw new Error(error.message);
    return data || [];
}