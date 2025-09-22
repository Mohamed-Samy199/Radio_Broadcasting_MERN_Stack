import { Fragment, useContext } from "react"
import { AzkarContext } from "../../Context/azkar"
import { NavLink } from "react-router-dom";

const Clesses = () => {
    const { classes } = useContext(AzkarContext);
    //console.log(classes);

    return (
        <Fragment>
            {
                classes.map((cls) => {
                    return <div className="col-md-4 col-sm-12 my-3" key={cls._id}>
                        <div className="d-flex justify-content-between align-items-center shadow-lg bg-white p-3 rounded-2">
                            <NavLink className="nav-link" to={`/${cls._id}`}>
                                <h4 className="fw-bolder text-dark">{cls.name}</h4>
                            </NavLink>
                            <div>
                                <i className="fa-regular fa-heart fs-4 text-secondary"></i>
                            </div>
                        </div>
                    </div>
                })
            }
        </Fragment>
    )
}

export default Clesses
