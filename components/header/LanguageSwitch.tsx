import { useRouter } from "next/router";
import LanguageIcon from "@/public/icons/languge";

export default function LanguageSwitch() {
  const router = useRouter();
  const isEnglish = router.locale === "en";
  const nextLocale = isEnglish ? "ar" : "en";

  const switchLanguage = () => {
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    void router.push({ pathname: router.pathname, query: router.query }, router.asPath, { locale: nextLocale, scroll: false });
  };

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={isEnglish ? "التبديل إلى العربية" : "Switch to English"}
      className="group flex items-center gap-2 rounded-[9px] text-input font-bold transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-900"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-[9px] bg-black-100 transition-colors group-hover:bg-black-200">
        <LanguageIcon aria-hidden="true" width={20} height={20} />
      </span>
      <span lang={nextLocale} dir={isEnglish ? "rtl" : "ltr"}>{isEnglish ? "العربية" : "English"}</span>
    </button>
  );
}
