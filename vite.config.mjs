import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        tailwindcss(),
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
    ],
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    const chunks = {
                        lodash: '/node_modules/lodash/',
                        moment: '/node_modules/moment/',
                        daisyui: '/node_modules/daisyui/',
                        sonner: '/node_modules/sonner/',
                        reactapexcharts: '/node_modules/react-apexcharts/',
                        fullcalendarcore: '/node_modules/@fullcalendar/core/',
                        fullcalendardaygrid:
                            '/node_modules/@fullcalendar/daygrid/',
                        fullcalendarreact: '/node_modules/@fullcalendar/react/',
                        reacttailwindcssdatepicker:
                            '/node_modules/react-tailwindcss-datepicker/',
                    }
                    for (const [name, pkgPath] of Object.entries(chunks)) {
                        if (id.includes(pkgPath)) {
                            return name
                        }
                    }
                },
            },
        },
    },
})
