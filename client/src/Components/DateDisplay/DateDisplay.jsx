import { useContext } from "react";
import { AzkarContext } from "../../Context/azkar";
import { NavLink } from "react-router-dom";



const DateDisplay = () => {
    const { azkar } = useContext(AzkarContext);

    return (
        <div className="fw-bolder d-flex justify-content-center align-items-center" style={{
            flexDirection: "column"
        }}>
            {/*<h2>📅 التاريخ اليوم</h2>
            <p>📆 <strong>الميلادي:</strong> {gregorianDate}</p>
            <p>🕌 <strong>الهجري:</strong> {hijriDate}</p>*/}
            <h2 className="mt-3">ذكر اليوم</h2>
            <p className="mb-4">{azkar}</p>

            <div className="d-flex justify-content-center gap-4 align-items-center w-25 home-data p-1 text-dark"
                style={{
                    background: "#afbdee",
                }}>
                <NavLink className="nav-link p-3" to="/">الإذاعة الصوتية</NavLink>
                <NavLink className="nav-link p-3" to="/blog">المداونات الكتابية</NavLink>
            </div>
        </div>
    );
};

export default DateDisplay;
