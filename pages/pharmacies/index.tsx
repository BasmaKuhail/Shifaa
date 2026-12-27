import Pharmacies from "@/components/pharmacies/Pharmacies";
import MainLayout from "@/layouts/MainLayout";
import Head from "next/head";
import { useRouter } from "next/router";

export default function PharmaciesIndex() {
    const isEnglish = useRouter().locale === "en";
    return(
        <>
        <Head>
          <title>{isEnglish ? "Pharmacies | Shifaa" : "الصيدليات | شفاء"}</title>
          <meta
            name="description"
            content={isEnglish ? "Shifaa's verified pharmacies." : "صيدليات شفاء المعتمدة."}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
            <MainLayout>
                <Pharmacies/>
            </MainLayout>
        </main>
        </>
        
    )
}
