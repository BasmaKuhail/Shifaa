import { useTranslation } from "next-i18next";
import ErrorContatiner from "@/components/errors/ErrorContainer";
import error404 from "@/public/images/errors/error404.png"
import Head from "next/head";


export default function NotFoundPage() {
  const { t } = useTranslation("common");
  return (
        <>
        <Head>
          <title> {t("accountFlows.errorTitle")}</title>
          <meta
            name="description"
            content={t("accountFlows.notFoundDesc")}
          />
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <main>
    <ErrorContatiner image={error404} title={t("accountFlows.notFound")} message={t("accountFlows.returnHomeMessage")}/>
    </main></>
  );
}