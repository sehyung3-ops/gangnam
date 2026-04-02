import '@mantine/core/styles.css';
import { ColorSchemeScript, MantineProvider, createTheme, mantineHtmlProps } from '@mantine/core';
import { Inter, Oswald } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' });

export const metadata = {
  title: 'KNU COMPASS',
  description: '스마트 캠퍼스 라이프 자기개발 앱',
};

const theme = createTheme({
  primaryColor: 'neon',
  colors: {
    neon: [
      '#f4ffcc',
      '#eaff99',
      '#dbff66',
      '#ccff33',
      '#beff00', // Our neon green
      '#98cc00',
      '#729900',
      '#4c6600',
      '#263300',
      '#000000',
    ],
    dark: [
      '#C1C2C5',
      '#A6A7AB',
      '#909296',
      '#5C5F66',
      '#373A40',
      '#2C2E33',
      '#25262B',
      '#1A1B1E',
      '#141517', // Very dark near-black
      '#101113', // Pitch black
    ],
  },
  fontFamily: inter.style.fontFamily,
  headings: {
    fontFamily: oswald.style.fontFamily,
    fontWeight: '700',
  },
  defaultRadius: 'md',
});

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="ko" {...mantineHtmlProps} className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body style={{ backgroundColor: '#101113', margin: 0 }}>
        <MantineProvider theme={theme} defaultColorScheme="dark">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
