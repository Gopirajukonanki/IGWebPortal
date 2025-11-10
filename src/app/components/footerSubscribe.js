"use client";
import { useState } from "react";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import LoadingButton from "@/app/components/ui/LoadingButton";

export default function FooterSubscribe() {
  const router = useRouter();
  const [result, setResult] = useState(); //form result variable
  const [loading, setLoading] = useState();
  const apiRoute = process.env.API_ROUTE; //base url

  //form field validation
  const validate = (values) => {
    const errors = {};
    if (!values.firstName) {
      errors.firstName = "Required";
    } 
    if (!values.email) {
      errors.email = "Required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
    ) {
      errors.email = "Invalid email address";
    }

    return errors;
  };

  //form field initial value
  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
    },
    validate,
    onSubmit: (values) => {
      const setresult = () => {
        if (result.id == "") {
          alert("not valid");
        } else {
          alert("subcription done successfully");
        }
      };
      setLoading(true);
      var myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      var raw = JSON.stringify({ name: values.firstName, email: values.email });
      var requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
      };

      fetch(`${apiRoute}/addnewsletter`, requestOptions)
        .then((response) => response.text())
        .then((result) => {
          setResult(result);
          router.push("/thankyousubscribe");
          setLoading(false);
        })
        //.then(finalresult=>setResult(finalresult))
        //.then(console.log(result))
        //.then(setLoading(false))
        // .then(setresult)
        .catch((error) => console.log("error", error));
    },
  });

  return (
    <>
      <div className="subcribe-box">
        <h3>
          <span>Subscribe</span>
          <br /> Read & Share your views with us
        </h3>

        <form onSubmit={formik.handleSubmit}>
          <div className="subcribe-wrapp">
            <div className="">
              <input
                id="firstName"
                name="firstName"
                type="text"
                onChange={formik.handleChange}
                value={formik.values.firstName}
                placeholder="Name *"
                onKeyDown={(e) => {
                  if (e.key === " " && formik.values.firstName === "") {
                    e.preventDefault(); // Prevent space if it's the first character
                  }
                }}
              />
              {formik.errors.firstName && formik.touched.firstName  ? (
                <span className="error-messages">*{formik.errors.firstName}</span>
              ) : null}
            </div>

            <div className="">
              <input
                id="email"
                name="email"
                type="email"
                onChange={formik.handleChange}
                value={formik.values.email}
                placeholder="Email *"
                onKeyDown={(e) => {
                  if (e.key === " " && formik.values.email === "") {
                    e.preventDefault(); // Prevent space if it's the first character
                  }
                }}
              />
              {formik.errors.email && formik.touched.email ? <span className="error-messages">*{formik.errors.email}</span> : null}
            </div>
            <LoadingButton
              type="submit"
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
              Submit
            </LoadingButton>
          </div>
        </form>
      </div>
    </>
  );
}
