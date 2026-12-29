
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
    const navigate = useNavigate();

    const [worker, setWorker] = useState([]);
    const [loading, setLoading] = useState(true);

    // GET API
    const getworker = async () => {
        try {
            const response = await fetch("http://localhost:3000/getworker");
            const data = await response.json();

            setWorker(data.workers);
        }
        catch (error) {
            console.log("Error:", error);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getworker();
    }, []);

    const addworker = () => {
        navigate("/addworker");
    };

    // DELETE API
    const deleteWorker = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:3000/worker/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (response.ok) {
                setWorker(worker.filter(item => item._id !== id));
            }
        }
        catch (error) {
            console.log("Delete Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">

            {/* Navbar */}
            <nav className="p-5 flex flex-wrap items-center justify-between gap-5 shadow-xl border-b-2 border-blue-500/40 bg-slate-900/80">

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide">
                    Build<span className="text-blue-400">Mate</span>
                </h1>

                <input
                    type="text"
                    placeholder="🔍 Search Worker Name..."
                    className="px-5 py-3 w-full md:w-80 rounded-xl bg-slate-800 text-white placeholder-gray-400 border border-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition"
                />

                <button
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-7 py-3 rounded-xl text-lg font-bold shadow-lg shadow-blue-500/20 transition duration-300 hover:scale-105"
                    onClick={addworker}
                >
                    + Add Worker
                </button>

            </nav>

            {/* Worker Section */}
            <div className="min-h-screen p-5 sm:p-8">

                <h2 className="text-3xl font-bold mb-8">
                    Our <span className="text-blue-400">Workers</span>
                </h2>

                {loading ? (
                    <p className="text-center text-xl">Loading Workers...</p>
                ) : (

                    <>
                        {/* Worker Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                            {worker.map((item) => (

                                <div
                                    key={item._id}
                                    className="border border-blue-500/30 rounded-2xl p-5 shadow-xl hover:border-blue-400 hover:shadow-blue-500/20 transition duration-300 hover:-translate-y-2 bg-slate-900/90 cursor-pointer"
                                    onClick={() => navigate("/workerinfo", { state: item })}
                                >

                                    <div className="flex items-center gap-4">

                                        {/* Worker Image */}
                                        <div className="shrink-0">
                                            <img
                                                src={item.photo}
                                                alt={item.name}
                                                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-blue-500 shadow-lg shadow-blue-500/20"
                                            />
                                        </div>

                                        {/* Worker Details */}
                                        <div className="flex-1 min-w-0">

                                            <p className="text-lg sm:text-xl font-bold text-white mb-3 break-words">
                                                {item.name}
                                            </p>

                                            <div className="space-y-2 text-sm sm:text-base text-gray-300">

                                                <p className="break-words">
                                                    <span className="text-blue-400 font-semibold">
                                                        Phone:
                                                    </span>
                                                    {" "}{item.number}
                                                </p>

                                                <p>
                                                    <span className="text-blue-400 font-semibold">
                                                        Salary:
                                                    </span>
                                                    {" "}₹{item.salary}
                                                </p>

                                                <p>
                                                    <span className="text-blue-400 font-semibold">
                                                        Joining:
                                                    </span>
                                                    {" "}{item.date?.slice(0, 10)}
                                                </p>

                                            </div>

                                        </div>

                                        {/* Delete Button */}
                                        <div className="shrink-0 self-start">

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteWorker(item._id);
                                                }}
                                                className="bg-red-400 hover:bg-red-600 text-white w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-bold text-lg transition duration-300 hover:scale-105"
                                            >
                                                X
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* Empty Message */}
                        {worker.length === 0 && (
                            <div className="text-center py-20">

                                <h2 className="text-2xl font-bold text-gray-300">
                                    No Workers Found!
                                </h2>

                                <p className="text-gray-400 mt-3">
                                    Click on Add Worker to add your first worker.
                                </p>

                            </div>
                        )}
                    </>
                )}

            </div>

        </div>
    );
}

export default Home;
