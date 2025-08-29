import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom"; 

const scm = yup.object().shape({
  email: yup
  .string().email("Invalid email").required(""),
  password: yup.string().min(6, "").required(""),
});

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(scm) });

  const onSubmit = async (data) => {
    setLoading(true);
    setTimeout(() => {
      console.log("Logged in with:", data);
      setLoading(false);
    //   alert("Login Successful!");
      navigate("/Dashboard"); 
    }, 1500);
  };
const onSubmit2 = (data)=>{
  // setLoading(false);
  // setTimeout(() => {
  //     console.log("Logged in with:", data);
  //     setLoading(false);
  //   //   alert("Login Successful!");
  //     navigate("/Dashboard"); 
  //   }, 15000);
  navigate("/Dashboard")
}
const onSubmit3 = (data)=>{
  setLoading(true)
  navigate("/Signup")

}
  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-red-500 ">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-green-700">Email</label>
            <input
              type="email"
              {...register("email")}
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
              placeholder=""
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-blue-700">Password</label>
            <input
              type="password"
              {...register("password")}
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-200 bg-color"
              placeholder="xxxxxxxx"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? "Login" : "Login"}
          </button>
        </form>
        <p className="text-sm text-center mt-4">
          Don’t have an account... 
          <button onClick={onSubmit3} className="mt-1 hover:underline text-blue-500 " >Signup</button>
        </p>
        <button className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-200 bg-color" onClick={onSubmit2}>
          Visit without Login 
        </button>
      </div>
    </div>
  );
}
// {/* <a 
//          onClick={onSubmit3} href="
//           "className="text-blue-500 hover:underline" */}
//           >Sign up</a>