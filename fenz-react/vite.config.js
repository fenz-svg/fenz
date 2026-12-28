import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Rutas relativas: el mismo resultado sirve en fenzweb.com y en una vista previa.
export default defineConfig({ plugins: [react()], base: "./" });
