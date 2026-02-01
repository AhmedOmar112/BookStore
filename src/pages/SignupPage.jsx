import { ErrorMessage, Field, Form, Formik } from "formik";
import { FaGoogle } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import axios from "axios";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();
  const handelRegister = async (values) => {
    if (values.password !== values.confirm_password) {
      alert("password not matching");
    } else {
      const data = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        password: values.password,
        password_confirmation: values.confirm_password,
      };
      console.log(values);
      try {
        const res = await axios.post(
          "https://bookstore.eraasoft.pro/api/register",
          data,
        );
        navigate("/");
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    }
  };
  const registerSchema = Yup.object({
    first_name: Yup.string().required().max(10),
    last_name: Yup.string().required().max(10),
    email :Yup.string().email().required(),
    password: Yup.string()
      .required()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirm_password: Yup.string().required("Confirm Password is required"),
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md bg-white p-8 rounded-lg shadow-sm">
        <Formik
          initialValues={{
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            password_confirmation: "",
          }}
          validationSchema={registerSchema}
          onSubmit={(values) => handelRegister(values)}
        >
          <Form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  First Name
                </label>
                <Field
                  name="first_name"
                  type="text"
                  placeholder="John"
                  className="w-full text-[#333] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Last Name
                </label>
                <Field
                  name="last_name"
                  type="text"
                  placeholder="Smith"
                  className="w-full text-[#333] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
                  <ErrorMessage
                  name="last_name"
                  component={"p"}
                  className="text-red-600 py-2 font-medium "
                ></ErrorMessage>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email
              </label>
              <Field
                name="email"
                type="email"
                placeholder="example@gmail.com"
                className="w-full text-[#333] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
              />
                <ErrorMessage
                  name="email"
                  component={"p"}
                  className="text-red-600 py-2 font-medium "
                ></ErrorMessage>
            </div>

            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Password
              </label>
              <Field
                name="password"
                type="password"
                placeholder="Enter password"
                className="w-full text-[#333] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
              />
                <ErrorMessage
                  name="password"
                  component={"p"}
                  className="text-red-600 py-2 font-medium "
                ></ErrorMessage>
              <span className="absolute right-3 top-9 text-gray-400 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </span>
            </div>

            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Confirm password
              </label>
              <Field
                name="confirm_password"
                type="password"
                placeholder="Enter password"
                className="w-full text-[#333] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
              />
                  <ErrorMessage
                  name="confirm_password"
                  component={"p"}
                  className="text-red-600 py-2 font-medium "
                ></ErrorMessage>
              <span className="absolute right-3 top-9 text-gray-400 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Field
                type="checkbox"
                className="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
              />
              <label className="text-sm text-gray-600">
                Agree with 
                <span className="text-pink-500 cursor-pointer hover:underline">
                  Terms & Conditions
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#d81b60] hover:bg-[#ad1457] text-white font-semibold py-3 rounded-md transition duration-200">

              Sign Up
            </button>
          </Form>
        </Formik>
        <div className="text-center  mt-6">
           <p className="text-center text-sm mt-2 text-black">
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/login")}
                  className="text-black underline cursor-pointer"
                >
                  Login
                </span>
              </p>
        </div>
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-400">or</span>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
            <FaGoogle />
            Sign up with Google
          </button>
          <button className="w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
            <FaFacebook />
            Sign up with Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
