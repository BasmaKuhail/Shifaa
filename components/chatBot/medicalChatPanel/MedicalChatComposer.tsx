import { FormEvent } from "react";
import { IconImage as Image } from "@/components/home/Icon";
import sendIcon from "@/public/icons/send";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";

type Props = {
  input: string;
  isSending: boolean;
  onInputChange: (input: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function MedicalChatComposer({
  input,
  isSending,
  onInputChange,
  onSubmit,
}: Props) {
  const { t } = useTranslation("common");
  const isEnglish = useRouter().locale === "en";
  return (
    <form onSubmit={onSubmit} className="bg-white px-4 pb-4 pt-3 dark:bg-[#182b35]">
      <div className="flex items-end gap-2 rounded-[14px] bg-[#EEF1F5] px-4 py-3 dark:bg-[#29424e]">
        <textarea
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          placeholder={t("chat.placeholder")}
          aria-label={t("chat.placeholder")}
          dir="auto"
          className="max-h-24 min-h-8 flex-1 resize-none bg-transparent text-sm text-[#454545] outline-none placeholder:text-[#727272] dark:text-[#f1f5f7] dark:placeholder:text-[#b0c0c9]"
          rows={1}
        />
        <button
          type="submit"
          disabled={isSending || !input.trim()}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#31A8D9] transition hover:bg-white dark:text-[#8bcbe7] dark:hover:bg-[#3c5561] disabled:cursor-not-allowed disabled:opacity-45 ${isEnglish ? "" : "rotate-180"}`}
          aria-label={t("chat.send")}
        >
          <Image
            className="pointer-events-none"
            src={sendIcon}
            alt=""
            width={24}
            height={24}
          />
        </button>
      </div>
    </form>
  );
}

