import '@once-ui-system/core/css/styles.css';
import '@once-ui-system/core/css/tokens.css';
import '@/resources/custom.css'

import classNames from "classnames";

import { Meta } from "@once-ui-system/core";
import { Footer, Header, RouteGuard, Providers, LanguageProvider, ContactProvider } from '@/components';
import { Effects } from '@/components/ui/Effects';
import { baseURL, fonts, style, dataStyle } from '@/resources';

export async function generateMetadata() {
  return Meta.generate({
    title: "Dario Moreno V. - Nutricionista",
    description: "Portfolio profesional de Dario Moreno Villamayor, especialista en nutrición y salud",
    baseURL: baseURL,
    path: "/",
  });
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="es"
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  root.classList.add('dm-js');
                  const defaultTheme = 'system';
                  
                  // Set defaults from config
                  const config = ${JSON.stringify({
                    brand: style.brand,
                    accent: style.accent,
                    neutral: style.neutral,
                    solid: style.solid,
                    'solid-style': style.solidStyle,
                    border: style.border,
                    surface: style.surface,
                    transition: style.transition,
                    scaling: style.scaling,
                    'viz-style': dataStyle.variant,
                  })};
                  
                  // Apply default values
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });
                  
                  // Resolve theme
                  const resolveTheme = (themeValue) => {
                    if (!themeValue || themeValue === 'system') {
                      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    }
                    return themeValue;
                  };
                  
                  // Apply saved theme
                  const savedTheme = localStorage.getItem('data-theme');
                  const resolvedTheme = resolveTheme(savedTheme);
                  root.setAttribute('data-theme', resolvedTheme);
                  var tc = document.createElement('meta');
                  tc.name = 'theme-color';
                  tc.content = resolvedTheme === 'dark' ? '#0e100d' : '#f4f1e8';
                  document.head.appendChild(tc);
                  
                  // Apply any saved style overrides
                  const styleKeys = Object.keys(config);
                  styleKeys.forEach(key => {
                    const value = localStorage.getItem('data-' + key);
                    if (value) {
                      root.setAttribute('data-' + key, value);
                    }
                  });
                } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <Providers>
        <LanguageProvider>
          <ContactProvider>
            <body className="dm-body" suppressHydrationWarning>
              <Effects />
              <Header />
              <main className="dm-main">
                <RouteGuard>
                  {children}
                </RouteGuard>
              </main>
              <Footer/>
            </body>
          </ContactProvider>
        </LanguageProvider>
      </Providers>
    </html>
  );
}
