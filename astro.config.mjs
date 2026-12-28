
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://culturatec.com.br',
  base: '/',

  integrations: [
    starlight({
      title: 'CulturaTEC',
      description: 'Tutoriais práticos de Engenharia de Software orientados a projetos.',
      components: {
        Footer: './src/components/CustomFooter.astro',
      },
      favicon: '/favicon.ico',

      locales: {
        root: {
          label: 'Português (Brasil)',
          lang: 'pt-BR',
        },
      },

      logo: {
        src: './src/assets/logo_banner.jpg',
        replacesTitle: true,
      },

      social: [
        {
          icon: 'youtube',
          label: 'YouTube',
          href: 'https://youtube.com/@culturatec',
        },
        {
          icon: 'instagram',
          label: 'Instagram',
          href: 'https://www.instagram.com/culturatec_engsoft',
        },
      ],
      
      head: [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: `https://www.googletagmanager.com/gtag/js?id=GTM-NHD6VH9M`,
          },
        },
        {
          tag: 'script',
          content: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GTM-NHD6VH9M');
          `,
        },
      ],

      customCss: ['./src/styles/custom.css'],

      sidebar: [
        {
          label: 'CulturaTEC',
          items: [
            '00-inicio/01-institucional',
            '00-inicio/02-presenca-digital',
            '00-inicio/03-quem',
            '00-inicio/04-como',
          ]
        },
        {
          label: 'Programação para Iniciantes',
          collapsed: true,
          items: [
            {
              label: "Introdução",
              items: [
                '01-programacao-iniciantes/01-introducao/01-pensamento-computacional',
                '01-programacao-iniciantes/01-introducao/02-conceito-de-logica',
                '01-programacao-iniciantes/01-introducao/03-algoritmos',
                '01-programacao-iniciantes/01-introducao/04-programacao',
              ],
            },
            {
              label: "Python",
              items: [
                '01-programacao-iniciantes/02-python-basico/01-primeiros-passos',
                '01-programacao-iniciantes/02-python-basico/02-operadores-aritmeticos',
                '01-programacao-iniciantes/02-python-basico/03-funcoes',
                '01-programacao-iniciantes/02-python-basico/04-bibliotecas-datas',
              ],
            },
            {
              label: "Javascript",
              items: [
                '01-programacao-iniciantes/03-js-basico/01-primeiros-passos',
                '01-programacao-iniciantes/03-js-basico/02-ambiente-desenvolvimento',
                '01-programacao-iniciantes/03-js-basico/03-entrada-processamento-saida',
                '01-programacao-iniciantes/03-js-basico/04-indentacao',
              ],
            },
            {
              label: "Java",
              items: [
                '01-programacao-iniciantes/04-java-basico/01-primeiros-passos',
                '01-programacao-iniciantes/04-java-basico/02-ambiente-desenvolvimento',
                '01-programacao-iniciantes/04-java-basico/03-hello-world',
              ],
            },
          ],
        },
        {
          label: 'Modelagem de Dados e SQL',
          collapsed: true,
          items: [
            {
              slug: '02-modelagem-dados-sql',
              label: 'Visão geral',
            },
          ],
        },        
        {
          label: 'Desenvolvimento Web',
          collapsed: true,
          items: [
            {
              slug: '03-desenvolvimento-web',
              label: 'Visão geral',
            },            
          ],
        },        
        {
          label: 'Engenharia de Software',
          collapsed: true,
          items: [
            {
              slug: '04-engenharia-de-software',
              label: 'Visão geral',
            },            
          ],
        },
        {
          label: 'Domain-Driven Design',
          collapsed: true,
          items: [
            {
              slug: '05-domain-driven-design',
              label: 'Visão geral',
            },
          ],
        },
      ],
    }),
  ],
});
