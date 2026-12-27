import Input from "@/components/register/input";
import HeaderText from "../HeaderText";
import Title from "../SectionTitle";
import { useState } from "react";
import { validateInput } from "@/utils/ValidateInput"
import GradientBrn from "../GradiantBtn";
import { showAlert } from "@/components/alerts/AlertContainer";
import { useRouter } from "next/router";

export default function ContactForm(){
    const isEnglish = useRouter().locale === "en";
    const [userContactFornInfo, setUserContactFornInfo] = useState({
            firstName: { value: '', isTrueData: false },
            lastName: { value: '', isTrueData: false },
            email: { value: '', isTrueData: false },
            password: { value: '', isTrueData: false },
            message: { value: '', isTrueData: false }
        });
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    // const [phone, setPhone] = useState("")
    // const [countryCode, setCounteryCode] = useState("")

    // const countryCodes = [
    //     { name: "Palestine", dialCode: "+970", iso: "ps" },
    //     { name: "Saudi Arabia", dialCode: "+966", iso: "sa" },
    //     { name: "Egypt", dialCode: "+20", iso: "eg" }
    // ]

    const submitForm = async () => {
        const { firstName, lastName, email, message } = userContactFornInfo;

        if(
            userContactFornInfo.lastName.value.trim() === "" || 
            userContactFornInfo.firstName.value.trim() === "" || 
            userContactFornInfo.message.value.trim() === "" || 
            userContactFornInfo.email.value.trim() === ""  
        ){
            showAlert({
                type:"Warning",
                title: isEnglish ? "Notice" : "تحذير!",
                message: isEnglish ? "Please complete all required fields." : "يرجلى تعبئة جميع الحقول المطلوبة"
            })
            return
        }
        
        const isValid = validateInput(firstName.value, 'text').isValid &&
            validateInput(lastName.value, 'text').isValid &&
            validateInput(email.value, 'email').isValid

        if (!isValid) {
            setStatus({ type: 'error', text: isEnglish ? 'Please complete the required fields correctly.' : 'يرجى تعبئة الحقول المطلوبة بشكل صحيح.' });
            return;
        }

        setIsSending(true);
        setStatus(null);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: firstName.value,
                    lastName: lastName.value,
                    email: email.value,
                    message: message.value,
                }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(result.error || (isEnglish ? `Could not send message (${response.status})` : `تعذر الإرسال (رمز الخطأ: ${response.status})`));
            }
            setStatus({ type: 'success', text: isEnglish ? 'Your message was sent successfully.' : 'تم إرسال رسالتك بنجاح.' });
            setUserContactFornInfo({
                firstName: { value: '', isTrueData: false },
                lastName: { value: '', isTrueData: false },
                email: { value: '', isTrueData: false },
                password: { value: '', isTrueData: false },
                message: { value: '', isTrueData: false },
            });
        } catch (error) {
            const message = error instanceof Error ? error.message : (isEnglish ? 'An unknown error occurred.' : 'حدث خطأ غير معروف.');
            setStatus({ type: 'error', text: `${isEnglish ? 'Error' : 'خطأ'}: ${message}` });
        } finally {
            setIsSending(false);
        }
    };

    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="bg-white flex flex-col p-10 lg:py-0 md:py-0 lg:mb-20 md:mb-20 rounded-[10px] md:rounded-e-none h-full gap-7 justify-center">
            <div className="flex flex-col gap-2 lg:items-start lg:text-start md:items-start md:text-start items-center text-center">
                <Title title={isEnglish ? "Contact us" : "اتصل بنا"} />
                <HeaderText text={isEnglish ? "Get in touch" : "تواصل معنا"} color="black"/>
                <p className="font-[500] lg:text-btn text-inpt">{isEnglish ? "We are here for you. If you have a question or need help, please get in touch." : "نحن هنا من أجلك. إذا كان لديك أي استفسار أو كنت بحاجة إلى مساعدة، فلا تتردد في التواصل معنا."}</p>

            </div>
            
            <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-4">
                <div className="lg:flex-1 w-full">
                    <Input 
                    
                        label={isEnglish ? "First name" : "الاسم الأول"}
                        type="text" 
                        inputText={isEnglish ? "First name" : "الاسم الأول"}
                        value={userContactFornInfo.firstName.value} 
                        onChange={(value) => 
                            setUserContactFornInfo({ 
                                ...userContactFornInfo, 
                                firstName: { value: value as string, isTrueData: true } 
                            })
                        } 
                        isTrue={validateInput(userContactFornInfo.firstName.value, 'text').isValid}/>
                </div>
                <div className="lg:flex-1 w-full">
                    <Input 
                        label={isEnglish ? "Last name" : "اسم العائلة"}
                        type="text" 
                        inputText={isEnglish ? "Last name" : "اسم العائلة"}
                        value={userContactFornInfo.lastName.value } 
                        onChange={(value) => 
                            setUserContactFornInfo({
                                ...userContactFornInfo,
                                lastName: { value: value as string, isTrueData: true }
                            })
                        }
                        isTrue={validateInput(userContactFornInfo.lastName.value, 'text').isValid}/>
                </div>
            </div>
            <Input 
                label={isEnglish ? "Email" : "البريد الالكتروني"}
                type="email" 
                inputText="youremail.com" 
                value={userContactFornInfo.email.value} 
                onChange={(value) => 
                    setUserContactFornInfo({ 
                        ...userContactFornInfo, 
                        email: { value: value as string, isTrueData: true } 
                    })
                } 
                isTrue={validateInput(userContactFornInfo.email.value, 'email').isValid}/>
            {/* <PhoneNum
                label="رقم الهاتف"
                inputText=""
                value={phone}
                onChange={setPhone}
                isTrue={validateInput(userContactFornInfo.email.value, 'text')}
                codes={countryCodes}
                countryCode={countryCode}
            /> */}
            <Input 
                label={isEnglish ? "Message" : "الرسالة"}
                type="textarea" 
                inputText={isEnglish ? "Leave your message here..." : "اترك رسالتك هنا..."}
                value={userContactFornInfo.message.value} 
                onChange={(value) => setUserContactFornInfo({ ...userContactFornInfo, message: { value: value as string, isTrueData: true } })} 
                isTrue={true}/>

            <div className="flex w-fit h-[51px] justify-center lg:justify-start md:justify-start w-full">
                <GradientBrn text={isSending ? (isEnglish ? "Sending..." : "جاري الإرسال...") : (isEnglish ? "Send message" : "إرسال الرسالة")} onClick={submitForm} px={10}/>
            </div>
            {status && (
                <p className={status.type === 'success' ? 'text-green-600' : 'text-red-600'} role="status">
                    {status.text}
                </p>
            )}
        </div>
    )
}
