"use client";
import { useState } from "react";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import LoadingButton from "@/app/components/ui/LoadingButton"; // inline loading button

export default function Careerform() {
  const router = useRouter(); //initiate router
  const [result, setResult] = useState(); // result variable
  const [loading, setLoading] = useState();
  const [selfie, setSelfie] = useState(); // resume upload variable
  const apiRoute = process.env.API_ROUTE; //base url

  //formik form validations
  const validate = (values) => {
    // console.log(values.cv.type);

    const errors = {};
    if (!values.phone) {
      errors.phone = "Required";
    } else if (values.phone.toString().length < 10) {
      errors.phone = "Number must be 10 digits";
    } else if (values.phone.toString().length > 10) {
      errors.phone = "Number must be 10 digits";
    }

    if (!values.fullName) {
      errors.fullName = "Required";
    }

    if (!values.email || values.email.trim() === "") {
      errors.email = "Required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email.trim())
    ) {
      errors.email = "Invalid email address";
    }

    // CV validation
    if (!values.cv) {
      errors.cv = "Required";
    } return errors;
  };

  const formik = useFormik({
    initialValues: { fullName: "", email: "", phone: "", cv: "" },
    validate,
    onSubmit: (values) => {
      // console.log(values);
      const setresult = () => {
        if (result.id === "") {
          alert("Not valid");
        } else {
          alert("Subscription done successfully");
        }
      };
      setLoading(true);
      var myHeaders = new Headers();

      const formdata = new FormData();
      formdata.append("name", values.fullName);
      formdata.append("email", values.email);
      formdata.append("mobile", values.phone);
      formdata.append("challenge_image", values.cv);

      const requestOptions = {
        method: "POST",
        body: formdata,
        redirect: "follow",
      };
      //add career enquiry form and redirect
      fetch(`${apiRoute}/addcareerform`, requestOptions)
        .then((response) => response.text())
        .then((result) => {
          setResult(result);
          if (result) {
            router.push("/thankyou");
          }
          setLoading(false);
        })
        .catch((error) => console.log("error", error));
    },
  });

  return (
    <>
      <div className="contact_form">
        <div className="row">
          <div className="col-lg-1"></div>
          <div className="col-md-12 col-lg-10">
            <form onSubmit={formik.handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="input-contact">
                    <label>Full Name*</label>
                    <input
                      type="text"
                      placeholder="Eg: Aakash Sharma"
                      id="fullName"
                      name="fullName"
                      onChange={formik.handleChange}
                      value={formik.values.fullName}
                      onKeyDown={(e) => {
                        if (e.key === " " && formik.values.fullName === "") {
                          e.preventDefault(); // Prevent space if it's the first character
                        }
                      }}
                    />
                    {formik.errors.fullName && formik.touched.fullName && (
                      <span className="error-message">
                        {formik.errors.fullName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="input-contact">
                    <label>E-mail*</label>
                    <input
                      type="email"
                      placeholder="Eg: abc@gmail.com"
                      id="email"
                      name="email"
                      onChange={formik.handleChange}
                      value={formik.values.email}
                      onKeyDown={(e) => {
                        if (e.key === " " && formik.values.email === "") {
                          e.preventDefault(); // Prevent space if it's the first character
                        }
                      }}
                    />
                    {formik.touched.email && formik.errors.email && (
                      <span className="error-message">
                        {formik.errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="input-contact">
                    <label>Mobile*</label>
                    <input
                      type="number"
                      placeholder="Eg: 98726XXXXX"
                      id="phone"
                      name="phone"
                      onChange={formik.handleChange}
                      value={formik.values.phone}
                      onKeyDown={(e) => {
                        if (e.key === " " && formik.values.phone === "") {
                          e.preventDefault(); // Prevent space if it's the first character
                        }
                      }}
                    />
                    {formik.errors.phone && formik.touched.phone && (
                      <span className="error-message">
                        {formik.errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div>
                    <label>Upload CV*</label>
                    <input
                      type="file"
                      name="cv"
                      onChange={(event) => {
                        const file = event.currentTarget.files[0];
                        const allowedExtensions = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

                        if (file && allowedExtensions.includes(file.type)) {
                          formik.setFieldValue("cv", file);
                        } else {
                          alert("Invalid file type. Please upload a .doc, .docx, or .pdf file.");
                          event.target.value = ""; // Reset file input
                        }
                      }}
                      accept=".doc, .docx, .pdf"
                    />
                  </div>
                  {formik.errors.cv && formik.touched.cv && (
                    <span className="error-message" style={{ paddingLeft: "15px" }}>
                      {formik.errors.cv}
                    </span>
                  )}
                </div>


                <div className="col-md-12">
                  <div className="input-contact">
                    <LoadingButton
                      loading={!!loading}
                      onClick={async () => {
                        const errors = await formik.validateForm();
                        formik.setTouched(
                          Object.keys(formik.initialValues).reduce((acc, key) => {
                            acc[key] = true;
                            return acc;
                          }, {})
                        );

                        if (Object.keys(errors).length === 0) {
                          formik.handleSubmit();
                        }
                      }}
                    >
                      Send
                    </LoadingButton>
                  </div>
                </div>
              </div>
            </form>
            <p style={{ fontSize: "12px", color: "red", marginTop: "10px" }}>
              Please note that fields marked with an asterisk (*) are required
              for form submission.
            </p>
            <div className="col-md-1"></div>
          </div>
        </div>
      </div>
    </>
  );
}
