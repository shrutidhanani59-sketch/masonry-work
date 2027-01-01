import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Addworker() {

    const [photo, setPhoto] = useState("");
    const [name, setName] = useState();
    const [number, setPhonenumber] = useState();
    const [salary, setSalary] = useState();
    const [date, setDate] = useState();

    const navigate = useNavigate();

    const home = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("https://masonry-work-77rp.vercel.app/worker", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    photo,
                    name,
                    number,
                    salary,
                    date
                })
            });

            const data = await response.json();

            if (response.ok) {
                console.log(data);

                navigate("/");
            } else {
                console.log(data);
                alert(data.msg);
            }

        } catch (error) {
            console.log("Error:", error);
        }
    };

    // const data = await response.json();



    return (
        <div className="w-full min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">

            <form
                onSubmit={home}
                className="bg-slate-900/90 w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-blue-500/30 flex flex-col gap-5"
            >

                <h1 className="text-3xl font-bold text-white text-center mb-3">
                    Add <span className="text-blue-400">Worker</span>
                </h1>

                <label className="text-gray-200 font-semibold">
                    Add Photo
                </label>

                <input
                    type="file"
                    accept="image/*"
                    required
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-600"
                    onChange={(e) => {
                        const file = e.target.files[0];

                        if (file) {
                            const imageUrl = URL.createObjectURL(file);
                            const img = new Image();

                            img.onload = () => {
                                const canvas = document.createElement("canvas");

                                const maxSize = 800;

                                const scale = Math.min(
                                    1,
                                    maxSize / Math.max(img.width, img.height)
                                );

                                canvas.width = img.width * scale;
                                canvas.height = img.height * scale;

                                const ctx = canvas.getContext("2d");

                                ctx.drawImage(
                                    img,
                                    0,
                                    0,
                                    canvas.width,
                                    canvas.height
                                );

                                const compressedImage = canvas.toDataURL(
                                    "image/jpeg",
                                    0.7
                                );

                                setPhoto(compressedImage);

                                URL.revokeObjectURL(imageUrl);
                            };

                            img.src = imageUrl;
                        }
                    }}
                />
                <label className="text-gray-200 font-semibold">
                    Enter Name
                </label>

                <input
                    type="text"
                    placeholder="Enter Worker Name"
                    required
                    className="w-full p-3 rounded-lg bg-slate-800 text-white placeholder-gray-400 border border-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                    onChange={(e) => setName(e.target.value)}
                />

                <label className="text-gray-200 font-semibold">
                    Enter Phone Number
                </label>

                <input
                    type="number"
                    placeholder="Enter Worker Phone Number"
                    required
                    className="w-full p-3 rounded-lg bg-slate-800 text-white placeholder-gray-400 border border-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                    onChange={(e) => setPhonenumber(e.target.value)}
                />

                <label className="text-gray-200 font-semibold">
                    Enter Salary
                </label>

                <input
                    type="number"
                    placeholder="Enter Worker Salary"
                    required
                    className="w-full p-3 rounded-lg bg-slate-800 text-white placeholder-gray-400 border border-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                    onChange={(e) => setSalary(e.target.value)}
                />

                <label className="text-gray-200 font-semibold">
                    Enter Joining Date
                </label>

                <input
                    type="date"
                    required
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                    onChange={(e) => setDate(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full py-3 mt-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/30 transition duration-300"
                >
                    Add Worker
                </button>

            </form>
        </div>
    );

}
export default Addworker;