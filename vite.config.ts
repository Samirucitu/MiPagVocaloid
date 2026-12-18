import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve, relative } from 'node:path'
import { readdirSync } from 'node:fs'
import handlebars from 'vite-plugin-handlebars';
import personajes from './src/personajes.json';
import artistas from './src/artistas.json';

function getHtmlInputs(
    directory: string,
    root = directory,
    inputs: Record<string, string> = {},
) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        if (entry.name.startsWith('.') || ['node_modules', 'dist'].includes(entry.name)) {
            continue
        }

        const fullPath = resolve(directory, entry.name)

        if (entry.isDirectory()) {
            getHtmlInputs(fullPath, root, inputs)
        } else if (entry.isFile() && entry.name.endsWith('.html')) {
            const name = relative(root, fullPath)
                .replace(/\\/g, '/')
                .replace(/\.html$/, '')

            inputs[name] = fullPath
        }
    }

    return inputs
}



export default defineConfig({
    base: '/MiPagVocaloid/',
    plugins: [handlebars({
        partialDirectory: resolve(import.meta.dirname, 'partials'),
        context: {
            personaje: personajes, 
            artista: artistas[0]["enArtistas"],
            artista2: artistas[1]["enCanciones"],
            canciones: artistas[1]["enCanciones"]![0]["canciones"],
        },
        helpers: {
            eq: (a: unknown, b: unknown) => a === b, 
            getName: (arr:string[], ind:number) => {
                const nombre:string = arr[ind];
                return nombre;
            },
            getLink: (arr: string[], ind: number) => {
                const link: string = arr[ind].split(" ").join("");
                return link;
            }
        },
    }), tailwindcss()],
    build: {
        rollupOptions: {
            input: getHtmlInputs(import.meta.dirname),
        },
    },
})