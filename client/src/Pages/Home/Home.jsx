import Clesses from "../../Components/Clesses/Clesses";
import DateDisplay from "../../Components/DateDisplay/DateDisplay";

export const Home = () => {

  return (
    <main>
      <div className="py-4" style={{ backgroundColor: "#20c997" }}>
        <div className="d-flex justify-content-center align-items-center">
          <h1 className="text-center fw-bolder">
            منظومة الإذاعة الإسلامية
          </h1>
        </div>
        <div>
          <DateDisplay />
        </div>
      </div>

      <div className="container m-5" style={{ clear: "both" }}>
        <div className="row">
          <Clesses />
        </div>
      </div>
    </main>
  );
};


