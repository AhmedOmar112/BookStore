import { FaGoogle } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { ErrorMessage, Field, Form, Formik } from "formik";
import axios from "axios";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const Navigate= useNavigate();

  const handleLogin = async (values) => {
    console.log(values);
    try {
      const res = await axios.post(
        "https://bookstore.eraasoft.pro/api/login",
        values,
      );
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };
  const loginSchema = Yup.object({
    email: Yup.string().email().required(),
    password: Yup.string().required(''),
  });

  return (
    <div className="w-full bg-[#F5F5F5] h-dvh flex items-center justify-center font-sans">
      <div className="container flex items-center flex-col p-3">
        <div className=" w-[576] h-[432] flex flex-col">
          <p className="text-mainColor text-sm font-bold mb-3 text-center">
            Welcome Back !
          </p>
          <div className="flex flex-col space-y-4 items-start mt-5">
            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={loginSchema}
              onSubmit={(values) => {
                handleLogin(values);
              }}
            >
              <Form className="flex flex-col space-y-4 items-start mt-5">
                <label className="text-[#222] text-sm  font-semibold text-left  ">
                  Email
                </label>
                <Field
                  type="email"
                  name="email"
                  className="input bg-white text-[#222]/50 border-2 placeholder:text-gray-300"
                  placeholder="example@gmail.com"
                ></Field>
                <ErrorMessage
                  name="email"
                  component={"p"}
                  className="text-red-600 py-2 font-medium "
                ></ErrorMessage>
                <label className="text-[#222] text-sm  font-semibold">
                  Password
                </label>
                <Field
                  type="password"
                  name="password"
                  className="input bg-white text-[#222]/50 border-2 placeholder:text-gray-300"
                  placeholder="Enter Your Password"
                ></Field>
                <ErrorMessage
                  name="password"
                  component={"p"}
                  className="text-red-600 py-2 font-medium "
                ></ErrorMessage>

                <div className=" w-80 pt-2 flex items-center justify-between">
                  <div className=" flex items-center">
                    <Field
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className=" shrink-0  border-gray-300 rounded"
                    />
                    <label className="ml-3 block text-sm  text-[#222]">
                      Remember me
                    </label>
                  </div>

                  <div className="text-sm">
                    <a href="" className="font-medium text-mainColor">
                      Forgot password?
                    </a>
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-[#D9176c] mt-4 w-80 text-white text-center btn border-none shadow-none"
                >
                  Login in
                </button>
                <p className="text-[#333] flex items-center  mt-3">
                  Don’t have an account?
                  <span onClick={()=> {Navigate('/register') }} className="text-[#D9176c]"> SignUp</span>
                </p>
                <button className="flex items-center justify-center bg-white text-[#222] border border-[#616161]/5 p-2 my-2 w-80 ">
                  <FaGoogle /> Login with Google
                </button>
                <button className="flex items-center justify-center bg-white text-[#222] border border-[#616161]/5 p-2 my-2 w-80 ">
                  <FaFacebook />
                  Login with FaceBook
                </button>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
