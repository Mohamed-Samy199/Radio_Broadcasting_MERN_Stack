import { createContext, useEffect, useState } from "react";
import moment from "moment-hijri";
import 'moment/locale/ar'; // تأكد من استيراد اللغة العربية
import axios from "axios";
import { toast } from "react-toastify";
import { baseUrl } from "../Utils/baseUrl";
import { useParams } from "react-router-dom";


export let AzkarContext = createContext(null);
export function AzkarContextProvider(props) {



    //date gregorian & date hijri 
    // 📌 أسماء الأشهر الهجرية باللغة العربية
    const hijriMonths = [
        "محرم", "صفر", "ربيع الأول", "ربيع الآخر",
        "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان",
        "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
    ];

    const [gregorianDate, setGregorianDate] = useState("");
    const [hijriDate, setHijriDate] = useState("");

    useEffect(() => {
        // 📅 ضبط اللغة إلى العربية
        moment.locale("ar");

        // 📆 التاريخ الميلادي
        const today = moment();
        setGregorianDate(today.format("dddd، D MMMM YYYY"));

        // 🕌 الحصول على التاريخ الهجري بالأرقام
        const hijriDay = today.iDate();
        const hijriMonthIndex = today.iMonth(); // يعيد رقم الشهر من 0 إلى 11
        const hijriYear = today.iYear();

        // 🕌 بناء التاريخ الهجري باللغة العربية
        const hijriFormatted = `${hijriDay} ${hijriMonths[hijriMonthIndex]} ${hijriYear} هـ`;
        setHijriDate(hijriFormatted);
    }, []);


    // azkar notifications
    const [azkar, setAzkar] = useState('');
    const [classes, setClasses] = useState([]);

    useEffect(() => {
        // Function to fetch azkar from the backend
        const fetchAzkar = async () => {
            try {
                const { data } = await axios.get(`${baseUrl}/azkar`);

                setAzkar(data.azkar);
                toast.success(data.azkar);

            } catch (error) {
                console.error('Error fetching azkar:', error);
            }
        };

        // Fetch azkar every 5 minutes (300000 ms)
        fetchAzkar();
        const interval = setInterval(fetchAzkar, 300000);

        // Cleanup interval on component unmount
        return () => clearInterval(interval);
    }, []);

    // get classes
    const getAllClasses = async () => {
        const { data } = await axios.get(`${baseUrl}/clesses`);
        setClasses(data.clesses);
    };

    useEffect(() => {
        getAllClasses();
    }, []);

    

    return <AzkarContext.Provider value={{
        gregorianDate,
        hijriDate,
        azkar,
        classes
    }}>
        {props.children}
    </AzkarContext.Provider>
}
