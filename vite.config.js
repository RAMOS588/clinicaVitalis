import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const page = name => fileURLToPath(new URL(`./${name}.html`, import.meta.url));

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: page("index"),
                catalogo: page("catalogo"),
                detalle: page("detalle"),
                especialidades: page("especialidades"),
                medicos: page("medicos"),
                promociones: page("promociones"),
                sedes: page("sedes"),
                carrito: page("carrito")
            }
        }
    }
});
