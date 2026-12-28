
import { useState } from "react";
import { useLocation } from "react-router-dom";

function Workerinfo() {

    const location = useLocation();
    const worker = location.state;

    const storageKey = `Attendanceinfo_${worker.name}`;
    const salaryKey = `WorkerSalary_${worker.name}`;
    const sideKey = `WorkerSide_${worker.name}`;

    const [date, setDate] = useState("");
    const [attendance, setattendance] = useState("");
    const [withdrawal, setWithdrawal] = useState("");
    const [side, setSide] = useState("");

    const [salary, setSalary] = useState(() => {
        return localStorage.getItem(salaryKey) || worker.salary || "";
    });

    const [sidelist, setSidelist] = useState(() => {
        const data = JSON.parse(localStorage.getItem(sideKey)) || [];
        return Array.isArray(data) ? data : [];
    });

    const [selectedSide, setSelectedSide] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const [total, setTotal] = useState(() => {
        const data = JSON.parse(localStorage.getItem(storageKey)) || [];
        return Array.isArray(data) ? data : [];
    });


    // Add Side
    const handleside = () => {

        if (!side.trim()) {
            alert("Please Enter Side Name");
            return;
        }

        const sideName = side.trim();

        const alreadyExists = sidelist.some(
            (item) => item.toLowerCase() === sideName.toLowerCase()
        );

        if (alreadyExists) {
            alert("Side Already Exists");
            return;
        }

        const newSide = [...sidelist, sideName];

        localStorage.setItem(sideKey, JSON.stringify(newSide));

        setSidelist(newSide);
        setSide("");
    };


    // Delete Side
    const deleteSide = (e, index) => {

        e.stopPropagation();

        const deletedSide = sidelist[index];

        const newSide = sidelist.filter(
            (item, i) => i !== index
        );

        localStorage.setItem(sideKey, JSON.stringify(newSide));

        setSidelist(newSide);

        if (selectedSide === deletedSide) {
            setSelectedSide("");
        }
    };


    // Select Side
    const selectSide = (item) => {
        setSelectedSide(item);
        setDropdownOpen(false);
    };


    // Submit Attendance
    const Attendance = () => {

        if (!date || !attendance) {
            alert("Please select Date and Attendance");
            return;
        }

        const data = {
            date: date,
            salary: attendance === "present" ? salary : "",
            attendance: attendance,
            sidename: selectedSide,
            withdrawal: withdrawal || "",
        };

        const newdata = [...total, data];

        localStorage.setItem(storageKey, JSON.stringify(newdata));

        setTotal(newdata);

        setDate("");
        setattendance("");
        setWithdrawal("");
    };


    // Delete Attendance
    const deletdata = (index) => {

        const updatedWorker = total.filter(
            (item, i) => i !== index
        );

        localStorage.setItem(storageKey, JSON.stringify(updatedWorker));

        setTotal(updatedWorker);
    };


    // Total Calculation
    const totalpresent = total.filter(
        (item) => item.attendance === "present"
    ).length;

    const totalsalary = total.reduce(
        (sum, item) => sum + Number(item.salary || 0),
        0
    );

    const totalwithdrawal = total.reduce(
        (sum, item) => sum + Number(item.withdrawal || 0),
        0
    );

    const totalamount = totalsalary - totalwithdrawal;


    return (
        <div className="min-h-screen bg-orange-50 p-4 sm:p-6 md:p-10">

            <h1 className="text-3xl md:text-5xl text-center font-bold text-orange-500 mt-5 mb-8">
                {worker.name} Attendance
            </h1>


            {/* Attendance Form */}

            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-5 sm:p-8">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Date */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Date
                        </label>

                        <input
                            type="date"
                            value={date}
                            className="border border-gray-300 rounded-xl p-3 w-full outline-none focus:ring-2 focus:ring-orange-400"
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>


                    {/* Attendance */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Present / Absent
                        </label>

                        <div className="flex gap-3">

                            <button
                                type="button"
                                className={`font-bold px-8 py-3 rounded-xl transition ${attendance === "present"
                                        ? "bg-green-500 text-white"
                                        : "bg-green-100 text-green-700"
                                    }`}
                                onClick={() => setattendance("present")}
                            >
                                P
                            </button>

                            <button
                                type="button"
                                className={`font-bold px-8 py-3 rounded-xl transition ${attendance === "absent"
                                        ? "bg-red-500 text-white"
                                        : "bg-red-100 text-red-700"
                                    }`}
                                onClick={() => setattendance("absent")}
                            >
                                A
                            </button>

                        </div>
                    </div>


                    {/* Salary */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Salary
                        </label>

                        <input
                            type="number"
                            value={salary}
                            disabled={attendance === "absent"}
                            placeholder="Enter Salary"
                            className="border border-gray-300 rounded-xl p-3 w-full outline-none focus:ring-2 focus:ring-orange-400 disabled:bg-gray-100"
                            onChange={(e) => {
                                setSalary(e.target.value);
                                localStorage.setItem(salaryKey, e.target.value);
                            }}
                        />
                    </div>


                    {/* Side Dropdown */}

                    <div className="relative">

                        <label className="block text-gray-700 font-semibold mb-2">
                            Side
                        </label>

                        {/* Dropdown Button */}
                        <button
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="border border-gray-300 rounded-xl p-3 w-full flex justify-between"
                        >
                            {selectedSide || "Select Side"}

                            {dropdownOpen ? "▲" : "▼"}
                        </button>


                        {/* Dropdown */}
                        {dropdownOpen && (

                            <div className="absolute top-full left-0 w-full mt-2 bg-white border rounded-xl shadow-lg p-3 z-30">

                                {/* Add Side */}
                                <div className="flex gap-2 mb-3">

                                    <input
                                        type="text"
                                        value={side}
                                        placeholder="Enter Side Name"
                                        className="border rounded-lg p-2 w-full"
                                        onChange={(e) => setSide(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                handleside();
                                            }
                                        }}
                                    />

                                    <button
                                        type="button"
                                        onClick={handleside}
                                        className="bg-orange-500 text-white px-3 rounded-lg"
                                    >
                                        Add
                                    </button>

                                </div>

                                <hr className="mb-2" />

                                {/* Side List */}
                                {sidelist.length === 0 && (
                                    <p className="text-center text-gray-400 p-3">
                                        No Side Found
                                    </p>
                                )}

                                {sidelist.map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex justify-between items-center bg-orange-50 p-3 rounded-lg mb-2"
                                    >

                                        <button
                                            type="button"
                                            onClick={() => selectSide(item)}
                                            className="text-left flex-1"
                                        >
                                            {item}
                                            {selectedSide === item && " ✓"}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={(e) => deleteSide(e, index)}
                                            className="bg-red-100 text-red-600 px-3 py-1 rounded-lg"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>



                    {/* Withdrawal */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Withdrawal
                        </label>

                        <input
                            type="number"
                            value={withdrawal}
                            placeholder="Enter Withdrawal"
                            className="border border-gray-300 rounded-xl p-3 w-full outline-none focus:ring-2 focus:ring-orange-400"
                            onChange={(e) => setWithdrawal(e.target.value)}
                        />
                    </div>

                </div>


                {/* Submit */}
                <div className="mt-7">

                    <button
                        type="button"
                        className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-xl hover:bg-orange-600 shadow-md transition w-full"
                        onClick={Attendance}
                    >
                        Submit
                    </button>

                </div>

            </div>


            {/* Attendance Table */}

            <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-10 mt-6">


                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">

                    <table className="w-full table-fixed border-collapse">

                        <thead>
                            <tr className="bg-orange-500 text-white">
                                <th className="p-4 rounded-tl-xl">Date</th>
                                <th className="p-4">Present / Absent</th>
                                <th className="p-4">Salary</th>
                                <th className="p-4">Side</th>
                                <th className="p-4">Withdrawal</th>
                                <th className="p-4 rounded-tr-xl">Delete</th>
                            </tr>
                        </thead>

                        <tbody>

                            {total.map((item, index) => (

                                <tr key={index} className="text-center hover:bg-orange-50 transition">

                                    <td className="border border-gray-200 p-4">
                                        {item.date}
                                    </td>

                                    <td className="border border-gray-200 p-4">
                                        <span className={`inline-block px-5 py-2 rounded-lg font-bold ${item.attendance === "present"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                            }`}>
                                            {item.attendance}
                                        </span>
                                    </td>

                                    <td className="border border-gray-200 p-4 font-medium">
                                        {item.salary ? `₹${item.salary}` : "—"}
                                    </td>

                                    <td className="border border-gray-200 p-4 font-medium">
                                        {item.sidename || "—"}
                                    </td>

                                    <td className="border border-gray-200 p-4 font-medium">
                                        {item.withdrawal ? `₹${item.withdrawal}` : "—"}
                                    </td>

                                    <td className="border border-gray-200 p-4">
                                        <button
                                            className="bg-red-100 px-5 py-2 text-red-700 font-bold rounded-lg hover:bg-red-500 hover:text-white transition"
                                            onClick={() => deletdata(index)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))}

                            {total.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-gray-400">
                                        No Attendance Records Found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>



                <div className="md:hidden space-y-4">

                    {total.map((item, index) => (

                        <div
                            key={index}
                            className="border border-gray-200 rounded-xl p-4 shadow-sm bg-white"
                        >

                            <div className="flex justify-between items-center mb-4">

                                <span className="font-bold text-gray-800">
                                    {item.date}
                                </span>

                                <span className={`px-3 py-1 rounded-lg text-sm font-bold ${item.attendance === "present"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}>
                                    {item.attendance}
                                </span>

                            </div>


                            <div className="space-y-3">

                                <div className="flex justify-between border-b pb-2">
                                    <span className="text-gray-500">Salary</span>
                                    <span className="font-semibold">
                                        ₹{item.salary || 0}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="text-gray-500">Side</span>
                                    <span className="font-semibold">
                                        {item.sidename || "—"}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="text-gray-500">Withdrawal</span>
                                    <span className="font-semibold">
                                        ₹{item.withdrawal || 0}
                                    </span>
                                </div>

                            </div>


                            <button
                                className="w-full mt-4 bg-red-100 text-red-600 font-bold py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                                onClick={() => deletdata(index)}
                            >
                                Delete
                            </button>

                        </div>

                    ))}


                    {total.length === 0 && (
                        <div className="text-center p-8 text-gray-400">
                            No Attendance Records Found
                        </div>
                    )}

                </div>


                {/* Total Section */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    <div className="bg-gray-100 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 font-semibold">
                            Total Present
                        </p>

                        <p className="text-2xl font-bold text-green-600 mt-2">
                            {totalpresent}
                        </p>
                    </div>


                    <div className="bg-orange-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 font-semibold">
                            Total Salary
                        </p>

                        <p className="text-2xl font-bold text-orange-600 mt-2">
                            ₹{totalsalary}
                        </p>
                    </div>


                    <div className="bg-orange-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 font-semibold">
                            Total Withdrawal
                        </p>

                        <p className="text-2xl font-bold text-orange-600 mt-2">
                            ₹{totalwithdrawal}
                        </p>
                    </div>


                    <div className="bg-orange-500 rounded-xl p-4 text-center">
                        <p className="text-sm text-white font-semibold">
                            Total Amount
                        </p>

                        <p className="text-2xl font-bold text-white mt-2">
                            ₹{totalamount}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Workerinfo;
