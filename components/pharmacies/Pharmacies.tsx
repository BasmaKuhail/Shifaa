import { IconImage as Image } from "@/components/home/Icon";
import MobileHeader from "../header/MobileHeader";
import SecondaryHeader from "../home/secondaryHeader/SecondaryHeader";

import search from "@/public/icons/search"
import { useEffect, useState } from "react";
import HeaderText from "../home/HeaderText";
import SubHeader from "../home/SubHeader";
import PharmCard from "./PharmCard";
import { getAllPharmacies, searchPharmacies } from "@/services/pharmacies";
import { PharmacyApiResponse } from "@/services/pharmacy";
import PharmCardSkeleton from "./CardSkelleton";
import Arrow from "@/public/icons/pharmacies/arrowHeadR"

import pharmaciesBgDark from "@/public/images/pharmaciesbg-dark.svg"
import pharmaciesBg from "@/public/images/pharmaciesbg.svg"
import verifyIcon from "@/public/icons/pharmacies/verify";
import locationIcon from "@/public/icons/pharmacies/location2";
import timeIcon from "@/public/icons/pharmacies/time";
import PharmacyNetworkFeature, {
  PharmacyNetworkFeatureItem,
} from "./PharmacyNetworkFeature";
import GridIcon from "@/public/icons/pharmacies/grid";
import ListIcon from "@/public/icons/pharmacies/list";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";

const pharmacyNetworkFeatures: PharmacyNetworkFeatureItem[] = [
  {
    icon: verifyIcon,
    title: "صيدليات موثوقة",
    description: "جميع الصيدليات موثوقة لضمان سلامتك",
  },
  {
    icon: locationIcon,
    title: "مواقع دقيقة",
    description: "اعثر على الصيدليات القريبة منك بسهولة",
  },
  {
    icon: timeIcon,
    title: "معلومات محدثة",
    description: "تعرّف على الصيدليات النشطة حالياً",
  },
];

export default function Pharmacies() {
    const { t } = useTranslation("common");
    const isEnglish = useRouter().locale === "en";
    const translatedFeatures = t("pharmacies.features", { returnObjects: true });
    const [userInput, setUserInput] = useState("");
    const [pharmacies, setPharmacies] = useState<PharmacyApiResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    const isSortedDescending = sortOrder === "desc";
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [loadingMore, setLoadingMore] = useState(false);
    useEffect(() => {
      const normalizedInput = userInput.trim();
      let isCancelled = false;

      const timeoutId = window.setTimeout(async () => {
        setLoading(true);
        setErrorMessage("");
        setPage(1);

        try {
          const result = normalizedInput
            ? await searchPharmacies({
                input: normalizedInput,
                page: 1,
                sortDescending: isSortedDescending,
              })
            : await getAllPharmacies({
                page: 1,
                sortDescending: isSortedDescending,
              });

          if (isCancelled) {
            return;
          }

          setPharmacies(result.pharmacies);
          setLastPage(result.pagination?.lastPage ?? 1);
        } catch (error: unknown) {
          if (isCancelled) {
            return;
          }

          console.error("Failed to load pharmacies:", error);

          setPharmacies([]);
          setLastPage(1);
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "تعذر تحميل الصيدليات",
          );
        } finally {
          if (!isCancelled) {
            setLoading(false);
          }
        }
      }, 400);

      return () => {
        isCancelled = true;
        window.clearTimeout(timeoutId);
      };
}, [userInput, isSortedDescending]);

const hasMorePharmacies = page < lastPage;

const handleLoadMore = async () => {
  if (loadingMore || !hasMorePharmacies) {
    return;
  }

  const nextPage = page + 1;
  const normalizedInput = userInput.trim();

  setLoadingMore(true);
  setErrorMessage("");

  try {
    const result = normalizedInput
      ? await searchPharmacies({
          input: normalizedInput,
          page: nextPage,
          sortDescending: isSortedDescending,
        })
      : await getAllPharmacies({
          page: nextPage,
          sortDescending: isSortedDescending,
        });

    setPharmacies((currentPharmacies) => {
      const pharmacyMap = new Map(
        currentPharmacies.map((pharmacy) => [pharmacy.id, pharmacy]),
      );

      result.pharmacies.forEach((pharmacy) => {
        pharmacyMap.set(pharmacy.id, pharmacy);
      });

      return Array.from(pharmacyMap.values());
    });

    setPage(result.pagination?.currentPage ?? nextPage);
    setLastPage(result.pagination?.lastPage ?? nextPage);
  } catch (error: unknown) {
    console.error("Failed to load more pharmacies:", error);

    setErrorMessage(
      error instanceof Error
        ? error.message
        : "تعذر تحميل المزيد من الصيدليات",
    );
  } finally {
    setLoadingMore(false);
  }
};

    const skeletonCount = Math.max(pharmacies.length, 8);
    const visiblePharmacies = [...pharmacies].sort((firstPharmacy, secondPharmacy) =>
        firstPharmacy.name.localeCompare(secondPharmacy.name, isEnglish ? "en" : "ar") * (isSortedDescending ? -1 : 1),
    );

    return (
       <div dir={isEnglish ? "ltr" : "rtl"} className='w-full flex flex-col overflow-x-hidden'>
            <div className="bg-blue-100 relative inline-block ">
                <div className="relative overflow-hidden w-full flex flex-col gap-20 pb-30 ">
                    {/* Light mode background */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat md:block dark:!hidden"
                        style={{
                            backgroundImage: `url(${pharmaciesBg.src})`,
                            transform: isEnglish ? "none" : "scaleX(-1)",
                        }}
                    />

                    {/* Dark mode background */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat md:dark:block"
                        style={{
                            backgroundImage: `url(${pharmaciesBgDark.src})`,
                            transform: isEnglish ? "none" : "scaleX(-1)",
                        }}
                    />
                    <div className="absolute inset-0 z-10 pt-[75px] hidden lg:block">
                        <div className="px-4 md:px-8 lg:px-20 xl:px-30 pt-4"><SecondaryHeader/></div>
                    </div>
                    {/* mobile view */}

                    <div className="absolute inset-0 -top-full block lg:hidden w-full flex items-center justify-center">
                        <MobileHeader/>
                    </div>
                    <div className="mt-30 lg:mt-50 xl:mt-50 flex flex-col items-start justify-start gap-10 px-4 md:px-8 lg:px-20 xl:px-30">     
                        <div dir={isEnglish ? "ltr" : "rtl"} className="relative z-10 flex w-full flex-col items-start justify-start gap-0 lg:w-1/2">
                            <div className="flex flex-col items-start gap-4 mb-10">
                                <HeaderText text={t("pharmacies.title")} color="black"/>
                                <div className="flex items-start">
                                   <SubHeader text={t("pharmacies.subtitle")} color="black"/>
                                </div>
                            </div>
                            <div className="flex w-full items-center justify-center pb-10">
                                <div dir={isEnglish ? "ltr" : "rtl"} className="relative w-full">
                                    <Image 
                                        alt=""
                                        width={15}
                                        src={search} 
                                        className={`hidden lg:block md:block absolute ${isEnglish ? "left-5" : "right-5"} top-1/2 -translate-y-1/2 cursor-pointer z-10`}
                                    />                 
                                    <input 
                                        onChange={(e) => setUserInput(e.target.value)}
                                        type="text" 
                                        value={userInput}
                                        placeholder={t("pharmacies.search")}
                                        className={`w-full
                                            h-[52px] md:h-[65px]
                                            bg-white
                                            border border-black-200
                                            rounded-[30px]
                                            text-start ps-12 pe-4
                                            focus:outline-none
                                            text-sm
                                            text-black-500
                                        `}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full relative z-20 -mt-17 flex w-full justify-center px-4 md:px-8 lg:px-20 xl:px-30">
                    <div
                      dir={isEnglish ? "ltr" : "rtl"}
                      className="flex w-full flex-col divide-y divide-black-200 rounded-[10px] bg-white px-2 py-5 shadow-sm md:flex-row md:divide-x md:divide-y-0 md:px-4"
                    >
                      {pharmacyNetworkFeatures.map((feature, index) => (
                        <PharmacyNetworkFeature
                          key={feature.title}
                          {...feature}
                          {...(Array.isArray(translatedFeatures) ? translatedFeatures[index] as { title: string; description: string } : {})}
                        />
                      ))}
                    </div>
                </div>
                <div className="mt-8 flex w-full items-center justify-start gap-5 px-4 md:px-8 lg:px-20 xl:px-30">
                    <div className="flex items-center rounded-[10px] border border-black-200 bg-white">
                        <button
                            type="button"
                            aria-label={t("pharmacies.grid")}
                            aria-pressed={viewMode === "grid"}
                            onClick={() => setViewMode("grid")}
                            className={`flex h-10 w-10 items-center justify-center rounded-[8px] ${viewMode === "grid" ? "bg-blue-100" : "bg-white"}`}
                        >
                            <GridIcon active={viewMode === "grid"} />
                        </button>
                        <button
                            type="button"
                            aria-label={t("pharmacies.list")}
                            aria-pressed={viewMode === "list"}
                            onClick={() => setViewMode("list")}
                            className={`flex h-10 w-10 items-center justify-center rounded-[8px] ${viewMode === "list" ? "bg-blue-100" : "bg-white"}`}
                        >
                            <ListIcon active={viewMode === "list"} />
                        </button>
                    </div>
                    <label className="relative flex h-10 shrink-0 items-center rounded-[10px] border border-black-200 bg-white px-4 text-inpt text-black-500">
                        <span className="pointer-events-none whitespace-nowrap me-5">{t("pharmacies.sort")}</span>
                        <select
                        value={sortOrder}
                        onChange={(event) =>
                          setSortOrder(event.target.value as "asc" | "desc")
                        }
                        aria-label={t("pharmacies.sortLabel")}
                        className="w-full cursor-pointer appearance-none bg-transparent pe-5 text-inpt font-medium text-black-600 outline-none"
                      >
                        <option value="asc">{t("pharmacies.ascending")}</option>
                        <option value="desc">{t("pharmacies.descending")}</option>
                      </select>
                        <span className="pointer-events-none absolute end-4 top-1/2 h-2 w-2 -translate-y-3/4 rotate-45 border-b-2 border-r-2 border-black-600" />
                    </label>
                </div>
                <div aria-busy={loading} className={`my-10 ${viewMode === "grid" ? "grid grid-cols-1 items-stretch gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "flex flex-col gap-4"} px-4 md:px-8 lg:px-20 xl:px-30 min-h-[360px] w-full content-start`}>
                    {loading && Array.from({ length: skeletonCount }, (_, index) => (
                        <PharmCardSkeleton key={`pharmacy-skeleton-${index}`} />
                    ))}
                    {!loading && errorMessage && (
                        <p role="alert" className="col-span-full flex min-h-[260px] w-full items-center justify-center px-6 text-center text-base font-semibold text-red">
                            {errorMessage || "حدث خطأ في تحميل صيدليات شفاء"}
                        </p>
                    )}
                    {!loading && !errorMessage && pharmacies.length === 0 && (
                        <p role="status" className="col-span-full flex min-h-[260px] w-full items-center justify-center px-6 text-center text-base font-semibold text-blue-800">
                            {t("pharmacies.none")}
                        </p>
                    )}

                    {!loading && visiblePharmacies.map((pharmacy, index) =>
                        <PharmCard isLcpCandidate={index === 0} key={pharmacy.id} pharmacy={pharmacy} isList={viewMode === "list"}/>
                    )}
                    
                </div>
              {!loading && !errorMessage && pharmacies.length > 0 && hasMorePharmacies && (
                <div className="flex w-full items-center justify-center">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="
                      cursor-pointer
                      mb-20 flex w-fit items-center gap-2 rounded-full
                      bg-white px-6 py-1 text-blue-1000
                      hover:bg-blue-10
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  >
                    <span>
                      {t(loadingMore ? "pharmacies.loading" : "pharmacies.loadMore")}
                    </span>

                    {!loadingMore && (
                      <Arrow className="rotate-90 text-blue-1000" />
                    )}
                  </button>
                </div>
              )}   
            </div>
      </div>
    )
}
