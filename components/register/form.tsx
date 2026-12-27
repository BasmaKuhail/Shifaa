import { useCallback, useState } from "react";
import { useRouter } from "next/router";

import ButtonFull from "./ButtonFull";
import Input from "./input";
import Title from "./Title";
import ButtonEmpty from "./ButtonEmpty";

import Link from "next/link";

import { validateInput, validateConfirmPassword} from "@/utils/ValidateInput";
import { useAuthForm } from "@/hooks/useAuthForm";
import { useTranslation } from "next-i18next";
import { localizeValidation } from "@/utils/localizeValidation";

export default function Form({ isRegister }: { isRegister: boolean }) {
    const { t } = useTranslation("common");
    const {
        formData,
        isSubmitting,
        updateField,
        submit,
    } = useAuthForm(isRegister);

    const router = useRouter();

    const [userInfo, setUserInfo] = useState({
        firstName: { value: '', isTrueData: false, errorMsg: '' },
        lastName: { value: '', isTrueData: false, errorMsg: '' },
        email: { value: '', isTrueData: false, errorMsg: '' },
        password: { value: '', isTrueData: false, errorMsg: '' },
        confirmPassword: { value: '', isTrueData: false, errorMsg: '' }
    });


    const inputOnChange = useCallback((field: keyof typeof userInfo, value: string) => {
        const validationType =
            field === "email" ? "email" :
            field === "password" || field === "confirmPassword" ? "password" :
            "text";
        const validation = validateInput(value, validationType);

        setUserInfo((prev) => ({
            ...prev,
            [field]: {
                ...prev[field],
                value,
                isTrueData: validation.isValid,
                errorMsg: validation.errorMsg,
            },
        }));
    }, []);

    const btnText = () => {
        if(isSubmitting)
            return t("auth.submitting")
        if(isRegister)
            return t("auth.signUp")
        else
            return t("auth.logIn")
        
    }
    return (
        <div dir={router.locale === "en" ? "ltr" : "rtl"} className="flex flex-col gap-2 md:gap-5">
            <div className="flex flex-col gap-1.5 items-center">
                <Title title={t(isRegister ? "auth.signUp" : "auth.logIn")} />
                {isRegister && <p className="mt-4 text-inpt">{t("auth.alreadyHaveAccount")} <Link href="/auth/login" className="font-bold hover:underline">{t("auth.logIn")}</Link></p>}
             </div>
                        
            <div className="flex flex-col gap-3 w-full ">
                {isRegister && <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-3 md:flex-row md:gap-6 justify-between w-full">
                        {/* nombers are not accepted as name */} 
                        <Input 
                            label={t("auth.firstName")}
                            type="text" 
                            inputText={t("auth.firstName")}
                            value={formData.firstName} 
                            onChange={(value) => {inputOnChange('firstName', value as string); updateField('firstName', value as string)}} 
                            isTrue={userInfo.firstName.isTrueData} 
                            errorMsg={userInfo.firstName.value ? localizeValidation(userInfo.firstName.errorMsg, t) : ""}
                        />
                        {/* <p >{userInfo.firstName.errorMsg}</p> */}
                        <Input 
                            label={t("auth.lastName")}
                            type="text" 
                            inputText={t("auth.lastName")}
                            value={formData.lastName} 
                            onChange={(value) => {updateField('lastName', value as string); inputOnChange('lastName', value as string)}} 
                            isTrue={userInfo.lastName.isTrueData} 
                            errorMsg={userInfo.lastName.value ? localizeValidation(userInfo.lastName.errorMsg, t) : ""}
                        />
                    </div>
                }

                <Input 
                    label={t("auth.email")}
                    type="email" 
                    inputText="youremail@domain.com" 
                    value={formData.email} 
                    onChange={(value) => {updateField('email', value as string); inputOnChange('email', value as string)}} 
                    isTrue={userInfo.email.isTrueData} 
                    errorMsg={userInfo.email.value ? localizeValidation(userInfo.email.errorMsg, t) : ""}
                />


                <div className={`grid grid-cols-1 gap-3 md:flex-row-reverse md:gap-6 justify-between w-full ${isRegister ? 'md:grid-cols-2' : 'md:grid-cols-1'}`}>
                    <Input 
                        label={t("auth.password")}
                        type="password" 
                        inputText={t("auth.password")}
                        value={formData.password} 
                        onChange={(value) => {updateField('password', value as string); inputOnChange('password', value as string)}} 
                        isTrue={userInfo.password.isTrueData} 
                        errorMsg={userInfo.password.value ? localizeValidation(userInfo.password.errorMsg, t) : ""}
                    />
                    {isRegister && 
                        <Input 
                            label={t("auth.confirmPassword")}
                            type="password" 
                            inputText={t("auth.confirmPassword")}
                            passwordHint={false}
                            value={formData.confirmPassword} 
                            onChange={(value) => {updateField('confirmPassword', value as string); inputOnChange('confirmPassword', value as string)}} 
                            isTrue={userInfo.confirmPassword.isTrueData && validateConfirmPassword(userInfo.password.value, userInfo.confirmPassword.value)}
                            errorMsg={userInfo.confirmPassword.value ? validateInput(userInfo.confirmPassword.value, 'password').errorMsg ? t("auth.passwordMismatch") : "" : ""}
                        />
                    }
                </div>
            </div>
            <div className="flex flex-col items-center w-full gap-4">
                <div className="w-full md:w-[70%] flex flex-col items-center gap-4 mt-2">
                    <ButtonFull text={btnText()} onClick={submit} />
                    {/* <GoogleBtn text={isRegister ? "التسجيل باستخدام جوجل" : "المتابعة باستخدام جوجل"}/> */}
                    {!isRegister && <>
                        <div className="w-full flex items-center gap-3 mt-4"> 
                            <hr className="flex-1 border-gray-300 border-1" /><p className="text-gray-500">{t("auth.newHere")}</p><hr className="flex-1 border-gray-300 border-1" />
                        </div>
                                
                        <ButtonEmpty text={t("auth.signUp")} onClick={() => {router.push('/auth/signup')}} />
                    </>}
                </div>
                
                {isRegister && <p className="text-xs md:text-12px text-center underline md:no-underline">{t("auth.terms")}</p>}

            </div>
        </div>         
    )
}
