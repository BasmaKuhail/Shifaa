// pages/_document.tsx

import NextDocument, { Html, Head, Main, NextScript, type DocumentContext } from "next/document";

export default function Document({ locale }: { locale?: string }) {
  return (
    <Html lang={locale === "en" ? "en" : "ar"} dir={locale === "en" ? "ltr" : "rtl"} suppressHydrationWarning>
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon0.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />

        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (ctx: DocumentContext) => ({
  ...(await NextDocument.getInitialProps(ctx)),
  locale: ctx.locale,
});
