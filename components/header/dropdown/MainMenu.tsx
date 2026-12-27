import { IconImage as Image } from "@/components/home/Icon";
import { Dispatch } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { Contrast } from "lucide-react";

import profile from "@/public/icons/profile/profile";
import logout from "@/public/icons/profile/logout";
import medication from "@/public/icons/profile/medication";
import settings from "@/public/icons/profile/settings";
import switchTo from "@/public/icons/profile/switch";
import createPharm from "@/public/icons/profile/createPharm";
import invitaions from "@/public/icons/invitations"
import ArrowRight from "@/public/icons/profile/arrowRight";
import joinPharm from "@/public/icons/profile/joinPharm";

import { logout as logoutService } from "@/services/auth";
import { User } from "@/types/UserType";
import { clearUserNotifications } from "@/lib/notifications";
import ProfileIconContainer from "../ProfileIconContainer";
import { useTranslation } from "next-i18next";

type Props = {
  user: User;
  setIsSettingsOpen: Dispatch<React.SetStateAction<boolean>>;
};

export default function MainMenu({ user, setIsSettingsOpen }: Props) {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { theme, setTheme } = useTheme();
  const menuLabels: Record<string, string> = {
    "حسابي": "profileMenu.account",
    "تغيير كلمة المرور": "profileMenu.password",
    "انضمام كصيدلي": "profileMenu.pharmacist",
    "إنشاء صيدلية": "profileMenu.createPharmacy",
    "الطلبات والدعوات": "profileMenu.invitations",
    "طلب دواء": "profileMenu.requestMedicine",
    "طلب انضمام لصيدلية": "profileMenu.joinPharmacy",
    "تسجيل خروج": "profileMenu.logout",
  };

  const dropDownItems = [
    {
      title: "حسابي",
      icon: profile,
      opened: true,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/editProfile");
      },
    },
    {
      title: "تغيير كلمة المرور",
      icon: settings,
      opened: false,
      arrow: ArrowRight,
      onclick: () => setIsSettingsOpen(true),
    },
    {
      title: "انضمام كصيدلي",
      icon: switchTo,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/switch-to-pharmacist");
      },
    },
    {
      title: "إنشاء صيدلية",
      icon: createPharm,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/create-pharmacy");
      },
    },
    {
      title: "الطلبات والدعوات",
      icon: invitaions,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/requests&received-invitaions");
      },
    },
    {
      title: "طلب دواء",
      icon: medication,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/request-medication");
      },
    },
    {
      title: "طلب انضمام لصيدلية",
      icon: joinPharm,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/join-pharmacy-request");
      },
    },
    {
      title: "تسجيل خروج",
      icon: logout,
      opened: false,
      onclick: async () => {
        try {
          await logoutService();
        } catch (e) {
          console.error(e);
        }

        localStorage.removeItem("token");
        clearUserNotifications(user.id);
        localStorage.removeItem("user");
        localStorage.removeItem("shifaa-medical-chat-messages");
        localStorage.removeItem(`shifaa-medical-chat-v2-${user.id}`);
        window.location.href = "/auth/login";
      },
    },
  ];

  const pharmacistArr = dropDownItems.filter((item) => {
    if (item.title === "انضمام كصيدلي") {
      return false;
    }

    if (user?.pharmacy_id && (item.title === "إنشاء صيدلية" || item.title === "طلب انضمام لصيدلية")) {
      return false;
    }

    return true;
  });

  const userArr = dropDownItems.filter(
    (item) => item.title !== "إنشاء صيدلية" && item.title !== "طلب انضمام لصيدلية" 
  );
  const adminArr = dropDownItems.filter(
    (item) =>
      item.title !== "انضمام كصيدلي" &&
      item.title !== "إنشاء صيدلية" &&
      item.title !== "طلب دواء"
  );

  const itemsToShow =
    user.role === "pharmacist" ? pharmacistArr : user.role === "admin" ? adminArr : userArr;

  return (
    <div>
      <div className="flex w-full flex-row justify-between border-b border-b-black-200 pb-5">
        <div className="flex flex-row items-center gap-4">
          <ProfileIconContainer width={40} isCircle={false} />

          <div className="flex flex-col">
            <p className="text-sm font-semibold">{user.firstName}</p>
            <p className="text-sm text-black-500">{user.email}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 px-6 pt-5">
        <label htmlFor="profile-theme" className="flex items-center gap-4 text-sm font-[500]">
          <Contrast size={24} aria-hidden="true" />
          {t("profileMenu.appearance")}
        </label>
        <select
          id="profile-theme"
          aria-label={t("profileMenu.appearance")}
          className="rounded-sm border border-black-200 bg-white p-2 text-sm text-black-600"
          value={theme ?? "system"}
          disabled={!theme}
          onChange={(event) => setTheme(event.target.value)}
        >
          <option value="system">{t("profileMenu.system")}</option>
          <option value="light">{t("profileMenu.light")}</option>
          <option value="dark">{t("profileMenu.dark")}</option>
        </select>
      </div>
      <div className="flex flex-col gap-2 pt-5">
        {itemsToShow.map((item, index) => (
          <div
            key={index}
            className="flex cursor-pointer flex-row items-center justify-between p-2 px-6 hover:bg-black-100"
            onClick={item.onclick}
          >
            <div className="flex flex-row gap-4">
              <Image src={item.icon} alt="icon" width={24} />
              <p className="text-sm font-[500]">{t(menuLabels[item.title])}</p>
            </div>
            {item.arrow && <Image className={router.locale === "en" ? "" : "scale-x-[-1]"} src={item.arrow} alt="" />}
          </div>
        ))}
      </div>
    </div>
  );
}
