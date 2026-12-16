import Script from "next/script";

export const GoogleAnalyticsGA4 = () => {
  const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

  const gtagScript = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${googleAnalyticsId}');
    `;

  if (!googleAnalyticsId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
        strategy="lazyOnload"
      />

      <Script
        id="gtag-init"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{ __html: gtagScript }}
      />
    </>
  );
};
