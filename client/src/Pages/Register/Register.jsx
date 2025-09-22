import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import axios from "axios";
import { useState } from "react";
import { baseUrl } from "../../Utils/baseUrl";
import "./Register.modules.scss";

const Register = () => {
    const [loading, setLoading] = useState(false);
    let validationSchema = Yup.object({
        userName: Yup.string().min(2).max(20).required("يجب كتابة الاسم"),
        mil_no: Yup.string().required("يجب كتابة الرقم العسكري"),
        password: Yup.string().required("يجب كتابة كلمة السر"),
        cpassword: Yup.string().oneOf([Yup.ref("password")], 'ليست مطبقة لكلمة السر').required("يجب اعادة كتابة كلمة السر")
    });
    const url = `${baseUrl}/auth/signup`;
    const navigate = useNavigate();
    const registerFormik = useFormik({
        initialValues: {
            userName: '',
            mil_no: '',
            password: '',
            cpassword: ''
        },
        validationSchema,
        onSubmit: (values) => {
            setLoading(true);
            axios.post(url, values).then((data) => {
                if (data.status === 201) {
                    setLoading(false);
                    
                    navigate("/login");
                }
            }).catch((error) => {
                setLoading(false);
                console.log(error);
            })
        }
    })
    return (
        <section className="register-form d-flex justify-content-center align-items-center">
            <div className="register p-5">
                <div className="text-center pb-2">
                    <h2 className="fw-bolder fs-1">منظومة الكهروبصري</h2>
                    <p className="mb-0 pb-0" style={{color: "#aaa"}}>مراقبة و متابعة الكاميرات</p>
                </div>

                
                <form onSubmit={registerFormik.handleSubmit}>
                    <div className="my-3">
                        <input type="text" className="form-control my-2" placeholder="الاسم"
                            value={registerFormik.values.userName} name="userName" onChange={registerFormik.handleChange} onBlur={registerFormik.handleBlur} />
                        {
                            registerFormik.errors.userName && registerFormik.touched.userName ?
                                (<div className="alert alert-danger">{registerFormik.errors.userName}</div>) :
                                (null)
                        }
                    </div>
                    <div className="my-3">
                        <input type="text" className="form-control my-2" placeholder="الرقم العسكري"
                            value={registerFormik.values.mil_no} name="mil_no" onChange={registerFormik.handleChange} onBlur={registerFormik.handleBlur} />
                        {
                            registerFormik.errors.mil_no && registerFormik.touched.mil_no ?
                                (<div className="alert alert-danger">{registerFormik.errors.mil_no}</div>) :
                                (null)
                        }
                    </div>
                    <div className="my-3">
                        <input type="password" className="form-control my-2" placeholder="كلمة السر"
                            value={registerFormik.values.password} name="password" onChange={registerFormik.handleChange} onBlur={registerFormik.handleBlur} />
                        
                    </div>
                    <div className="my-3">
                        <input type="password" className="form-control my-2" placeholder="اعد كتابة كلمة السر"
                            value={registerFormik.values.cpassword} name="cpassword" onChange={registerFormik.handleChange} onBlur={registerFormik.handleBlur} />

                    </div>

                    <div className="my-4 text-center">
                        <button type="submit" disabled={!(registerFormik.dirty && registerFormik.isValid && !loading)} className="main-btn main-btn px-4 py-2">
                            {!loading ? "انشاء حساب " : <i className="fas fa-spinner fa-spin"></i>}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Register
