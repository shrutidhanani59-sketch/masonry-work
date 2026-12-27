import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Addworker() {

    const [photo , setPhoto] = useState();
    const [name , setName] = useState();
    const [phonenumber , setPhonenumber] = useState();
    const [salary , setSalary] = useState();
    const [date , setDate] = useState();
    const navigate = useNavigate();

   const home = (e) => {
    e.preventDefault();

    const Workerdata = {
        photo: photo,
        name: name,
        phonenumber: phonenumber,
        salary: salary,
        date: date
    };

    const olddata = JSON.parse(localStorage.getItem("workerdata")) || [];

    const workerArray = Array.isArray(olddata) ? olddata : [olddata];

    workerArray.push(Workerdata);

    localStorage.setItem("workerdata", JSON.stringify(workerArray));

    navigate("/home");
};
    
    return (
        <div className="w-full min-h-screen flex items-center justify-center p-5">

            <form className="bg-orange-200 w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-orange-500/20 flex flex-col gap-5">

                <h1 className="text-3xl font-bold text-white text-center mb-3">
                    Add <span className="text-orange-500">Worker</span>
                </h1>

                <label className="text-black font-semibold">Add Photo</label>
                <input
                    type="text"
                    placeholder="Add Worker image"
                    required
                    className="w-full p-3 rounded-lg border border-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    onChange={(e)=>setPhoto(e.target.value)}
                />

                <label className="text-black font-semibold">Enter Name</label>
                <input
                    type="text"
                    placeholder="Enter Worker Name"
                    required
                    className="w-full p-3 rounded-lg  border border-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    onChange={(e)=>setName(e.target.value)}
                />

                <label className="text-black font-semibold">Enter Phone Number</label>
                <input
                    type="number"
                    placeholder="Enter Worker Phone Number"
                    required
                    className="w-full p-3 rounded-lg  border border-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    onChange={(e)=>setPhonenumber(e.target.value)}
                />

                <label className="text-black font-semibold">Enter Salary</label>
                <input
                    type="number"
                    placeholder="Enter Worker Salary"
                    required
                    className="w-full p-3 rounded-lg  border border-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    onChange={(e)=>setSalary(e.target.value)}
                />

                <label className="text-black font-semibold">Enter Joining Date</label>
                <input
                    type="date"
                    required
                    className="w-full p-3 rounded-lg border border-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    onChange={(e)=>setDate(e.target.value)}
                />

                <button className="w-full py-3 mt-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold text-lg hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-500/30 transition duration-300"
                onClick={home}
                >
                    Add Worker
                </button>

            </form>
        </div>
    )
}

export default Addworker;
