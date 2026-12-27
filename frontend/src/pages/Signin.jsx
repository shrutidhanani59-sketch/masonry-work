import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signin(){

  const [email , setEmail] = useState();
  const [password , setPassword] = useState();
  const [compassword , setCompassword] = useState();
  const [phone , setPhone] = useState();

  const navigate = useNavigate();
    const handlelogin = (e)=>{

      e.preventDefault();


  if (password !== compassword) {
    alert("Password and Confirm Password does not match");
    return;
  }

      const data = {
        email:email,
        password:password,
        compassword:compassword,
        phone:phone
      }

      localStorage.setItem("Userdata" , JSON.stringify(data));
        navigate("/");
         
    }
    return(
       <div className="min-h-screen w-full">
      <div className="bg-[url('/imges/LoginBackground.png')] bg-center bg-cover bg-no-repeat min-h-screen w-full flex items-center justify-center md:justify-end">

        <div className="form flex flex-col items-center justify-center text-white text-center w-full min-h-screen px-6 py-12 bg-black/50 backdrop-blur-sm border-white/10 shadow-2xl
        sm:px-10
        md:w-[60%]
        lg:w-[50%]
        xl:w-[45%]">

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-wider mb-3">
            Sign <span className="text-orange-400">Up!</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base lg:text-lg mb-10">
            Login to continue your journey
          </p>

          <div className="w-full max-w-md text-left">

            <label className="text-sm text-gray-300 font-medium">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full mt-2 mb-6 px-4 py-3 sm:py-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30 placeholder:text-gray-400 transition"
            />

            <label className="text-sm text-gray-300 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full mt-2 mb-4 px-4 py-3 sm:py-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30 placeholder:text-gray-400 transition"
            />

            <label className="text-sm text-gray-300 font-medium">
             Cofirm Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your cofirm password"
              required
              onChange={(e)=>setCompassword(e.target.value)}
              className="w-full mt-2 mb-4 px-4 py-3 sm:py-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30 placeholder:text-gray-400 transition"
            />

            <label className="text-sm text-gray-300 font-medium">
             Phone Number
            </label>

            <input
              type="number"
              name="phone"
              placeholder="Enter your phone number"
              required
              onChange={(e)=>setPhone(e.target.value)}
              className="w-full mt-2 mb-4 px-4 py-3 sm:py-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30 placeholder:text-gray-400 transition"
            />


            <button className="w-full py-3 sm:py-4 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white text-lg sm:text-xl font-bold shadow-lg shadow-orange-500/30 hover:scale-[1.02] hover:shadow-orange-500/50 transition duration-300"
            onClick={handlelogin}
            >
              Create Account
            </button>

       

          </div>
        </div>

      </div>
    </div>
    )
}

export default Signin;