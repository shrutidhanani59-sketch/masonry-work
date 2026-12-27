import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    const addworker = () => {
        navigate("/addworker")
    }

    const data = JSON.parse(localStorage.getItem("workerdata")) || [];

    const worker = Array.isArray(data) ? data : [data];


    const deleteWorker = (index) => {
        const updatedWorker = worker.filter((item, i) => i !== index);

        localStorage.setItem("workerdata", JSON.stringify(updatedWorker));

        window.location.reload();
    };

    const workerinfo = ()=>{
        navigate("/workerinfo");
    }

    // console.log(worker);
    return (
        <>
            <nav className=" p-5 flex flex-wrap items-center justify-between gap-5 shadow-lg border-b-4 border-orange-500">

                <h1 className="text-4xl font-extrabold tracking-wide">
                    Build<span className="text-orange-500">Mate</span>
                </h1>

                <input
                    type="text"
                    placeholder="🔍 Search Worker Name..."
                    className="px-5 py-3 w-full md:w-80 rounded-xl  border border-gray-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                />

                <button
                    className="bg-orange-500 hover:bg-orange-600 px-7 py-3 rounded-xl text-lg font-bold shadow-lg shadow-orange-500/20 transition duration-300 hover:scale-105"
                    onClick={addworker}
                >
                    + Add Worker
                </button>
            </nav>

            <div className="min-h-screen  p-8">

                <h2 className="text-3xl font-bold mb-8">
                    Our <span className="text-orange-500">Workers</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                    
{worker.map((item, index) => (
    <div
        key={index}
        className="border border-orange-500/40 rounded-2xl p-5 shadow-xl hover:border-orange-500 hover:shadow-orange-500/10 transition duration-300 hover:-translate-y-2 bg-white"
        onClick={() => navigate("/workerinfo", { state: item })}
    >

        <button
            onClick={(e) => {
                e.stopPropagation();
                deleteWorker(index);
            }}
            className="block ml-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition mb-4"
        >
            Delete
        </button>

        <div className="flex items-center gap-5">

            <div className="shrink-0">
                <div className="shrink-0">

    <img
    src={item.photo}
    alt={item.name}
    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-orange-500 shadow-lg"
/>

</div>
            </div>

            <div className="flex-1 min-w-0">

                <h2 className="text-xl sm:text-2xl font-bold mb-3 break-words">
                    {item.name}
                </h2>

                <div className="space-y-2 text-sm sm:text-base">

                    <p className="break-words">
                        <span className="text-orange-500 font-semibold">Phone:</span>
                        {" "}{item.phonenumber}
                    </p>

                    <p>
                        <span className="text-orange-500 font-semibold">Salary:</span>
                        {" "}₹{item.salary}
                    </p>

                    <p>
                        <span className="text-orange-500 font-semibold">Joining:</span>
                        {" "}{item.date}
                    </p>

                </div>

            </div>

        </div>

    </div>
))}

                </div>
            </div>



        </>
    )
}

export default Home;