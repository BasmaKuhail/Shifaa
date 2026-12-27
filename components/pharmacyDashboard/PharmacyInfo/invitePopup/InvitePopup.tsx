import { useTranslation } from "next-i18next";
import { IconImage as Image } from "@/components/home/Icon";
import { FormEvent, useContext, useRef, useState } from "react";
import axios from "axios";
import invite from "@/public/icons/phcyInfo/invite";
import searchIcon from "@/public/icons/search";
import Result from "./SearchResults";
import PopupContainer from "../PopUpContainer";
import { searchPharmacists } from "@/services/pharmacist";
import { Pharmacist } from "@/types/Pharmacist";
import { invitePharmacist } from "@/services/pharmacy";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";
import { showAlert } from "@/components/alerts/AlertContainer";

export default function InvitePopup({onClose}: {onClose: () => void}) {
  const { t } = useTranslation("common");
  const {pharmacy, loading} = useContext(PharmacyContext)
  const [searchInput, setSearchInput] = useState("");
  const [results, setResults] = useState<Pharmacist[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [invitingPharmacistId, setInvitingPharmacistId] = useState<number | null>(null);
  const requestIdRef = useRef(0);
  const [hasSearched, setHasSearched] = useState(false);

const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const normalizedInput = searchInput.trim();

  if (!normalizedInput || isSearching) {
    return;
  }

  const requestId = ++requestIdRef.current;

  try {
    setIsSearching(true);
    setHasSearched(false);
    setErrorMessage("");

    const response = await searchPharmacists(normalizedInput, 1);

    if (requestId !== requestIdRef.current) {
      return;
    }

    const pharmacists: Pharmacist[] = Array.isArray(response.data)
      ? response.data
      : [];

    const mappedResults: Pharmacist[] = pharmacists.map((pharmacist) => ({
      id: pharmacist.id,
      user: {
        name: pharmacist.user.name ?? "",
        email: pharmacist.user.email ?? "",
      },
      phone_number: pharmacist.phone_number ?? "",
    }));

    setResults(mappedResults);
    setHasSearched(true);
  } catch (error: unknown) {
    if (requestId !== requestIdRef.current) {
      return;
    }

    setResults([]);
    setHasSearched(true);

    if (axios.isAxiosError(error)) {
      setErrorMessage(
        error.response?.data?.message ?? t("dashboard.anErrorOccurredWhileSearching"),
      );
    } else {
      setErrorMessage(t("dashboard.anUnexpectedErrorOccurred"));
    }
  } finally {
    if (requestId === requestIdRef.current) {
      setIsSearching(false);
    }
  }
};
const handleInvite = async (pharmacistId: number) => {
  if (invitingPharmacistId !== null) {
    return;
  }

  if (!pharmacy) {
    setErrorMessage(t("dashboard.couldNotIdentifyThePharmacy"));
    return;
  }

  try {
    setInvitingPharmacistId(pharmacistId);
    setErrorMessage("");

    await invitePharmacist(
      pharmacy.id,
      pharmacistId,
    );

    console.log("Invitation sent to pharmacist:", pharmacistId);
    showAlert({
      type:"Success",
      title:t("dashboard.invitationSent"),
      message:t("dashboard.invitationSentSuccessfully")
    })
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const validationErrors = Object.values(error.response?.data?.errors ?? {}).flat().join(" ");
      const message = error.response?.data?.message || validationErrors || t("dashboard.couldNotSendInvitation");
      setErrorMessage(message);
      showAlert({
        type:"Error",
        title:t("dashboard.error"),
        message
      })
    } else {
      setErrorMessage(
        t("dashboard.anUnexpectedErrorOccurredWhileSendingThe"),
      );
    }
  } finally {
    setInvitingPharmacistId(null);
  }
};
  return (
    <PopupContainer onClose={onClose}>
      <div className="flex w-full items-center justify-start gap-2">
        <Image src={invite} alt="" />
          <p className="text-lg font-[500]">{t("dashboard.inviteAPharmacist")}</p>
      </div>

      <form
        
        onSubmit={handleSearch}
        className="relative w-full"
      >
        <button
          type="submit"
          disabled={isSearching}
          aria-label={t("dashboard.searchForAPharmacist")}
          className="absolute right-5 top-1/2 z-10 -translate-y-1/2 disabled:opacity-50"
        >
          <Image
            src={searchIcon}
            alt=""
            width={15}
          />
        </button>

        <input
          value={searchInput}
          type="search"
          placeholder={t("dashboard.searchByNameEmailOrPhoneNumber")}
          onChange={(event) => {
            setSearchInput(event.target.value);
            setHasSearched(false);
          }}
          className="h-[40px] w-full rounded-[12px] border border-black-200 bg-white px-12 text-start text-black-500 focus:outline-none"
        />
      </form>

      {isSearching && (
        <p className="text-sm text-gray-500"> {t("dashboard.searching")}</p>
      )}

      {errorMessage && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {hasSearched &&
        !isSearching &&
        results.length === 0 &&
        !errorMessage && (
          <p className="w-full py-4 text-center text-sm text-gray-500">
            {t("dashboard.noPharmacistsFound")}
          </p>
      )}

    <div
      
      className="
        flex max-h-[420px] w-full flex-col gap-2
        overflow-y-auto pr-1
      "
    >
      {results.map((result) => (
        <Result
          key={result.id}
          name={result.user.name}
          contactNumber={result.phone_number}
          email={result.user.email}
          isInviting={invitingPharmacistId === result.id}
          onInvite={() => handleInvite(result.id)}
        />
      ))}
    </div>
    </PopupContainer>
  );
}
