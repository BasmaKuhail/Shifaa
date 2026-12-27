import Home from '@/components/home/HomePage';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import MainLayout from "@/layouts/MainLayout"


export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])), // load 'common' namespace
    },
  };
}

export default function Index() {
  return (
    <MainLayout>
      <Home/>
    </MainLayout>
   
  );
}
