
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Workerinfo() {

    const location = useLocation();
    const worker = location.state;

    const API = "https://masonry-work-77rp.vercel.app";

    const [date, setDate] = useState("");
    const [attendance, setattendance] = useState("");
    const [withdrawal, setWithdrawal] = useState("");
    const [side, setSide] = useState("");

    const [salary, setSalary] = useState(worker.salary || "");

    const [sidelist, setSidelist] = useState(
        Array.isArray(worker.sides) ? worker.sides : []
    );

    const [selectedSide, setSelectedSide] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const [total, setTotal] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // =====================================
    // GET WORKER INFO
    // =====================================

    const getworkerinfo = async () => {

        try {
            const response = await fetch(
                `${API}/getworkerinfo/${worker._id}`
            );

            const data = await response.json();

            if (response.ok) {
                setTotal(data.workers);
            } else {
                console.log(data.msg);
            }

        } catch (error) {
            console.log("Get Worker Info Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getworkerinfo();
    }, [worker._id]);

    // =====================================
    // UPDATE WORKER API
    // =====================================

    const updateWorker = async (updatedData) => {

        try {
            const response = await fetch(
                `${API}/worker/${worker._id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                alert(result.msg || "Worker Update Failed");
                return false;
            }

            return true;

        } catch (error) {
            console.log("Update Worker Error:", error);
            alert("Server Connection Failed");
            return false;
        }
    };

    // =====================================
    // UPDATE SALARY
    // =====================================

    const handleSalary = async () => {

        if (salary === "" || Number(salary) < 0) {
            alert("Please Enter Valid Salary");
            return;
        }

        const success = await updateWorker({
            salary: Number(salary)
        });

        if (success) {
            setSalary(Number(salary));
            console.log("Salary Updated Successfully");
        }
    };

    // =====================================
    // ADD SIDE
    // =====================================

    const handleside = async () => {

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

        const success = await updateWorker({
            sides: newSide
        });

        if (success) {
            setSidelist(newSide);
            setSide("");
        }
    };

    // =====================================
    // DELETE SIDE
    // =====================================

    const deleteSide = async (e, index) => {

        e.stopPropagation();

        const deletedSide = sidelist[index];

        const newSide = sidelist.filter(
            (item, i) => i !== index
        );

        const success = await updateWorker({
            sides: newSide
        });

        if (success) {
            setSidelist(newSide);

            if (selectedSide === deletedSide) {
                setSelectedSide("");
            }
        }
    };

    // =====================================
    // SELECT SIDE
    // =====================================

    const selectSide = (item) => {
        setSelectedSide(item);
        setDropdownOpen(false);
    };

    // =====================================
    // SUBMIT ATTENDANCE - POST API
    // =====================================

    const Attendance = async () => {

        if (!date || !attendance) {
            alert("Please select Date and Attendance");
            return;
        }

        if (saving) return;

        let finalSalary = 0;

        if (attendance === "present") {
            finalSalary = Number(salary);
        } else if (attendance === "half") {
            finalSalary = Number(salary) / 2;
        }

        const data = {
            workerId: worker._id,
            date: date,
            attendance: attendance,
            salary: finalSalary,
            withdrawal: Number(withdrawal || 0),
            side: selectedSide || ""
        };

        try {

            setSaving(true);

            const response = await fetch(
                `${API}/workerinfo`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert("Attendance Saved Successfully");

                setDate("");
                setattendance("");
                setWithdrawal("");
                setSelectedSide("");

                getworkerinfo();

            } else {
                alert(result.msg || "Attendance Not Saved");
            }

        } catch (error) {
            console.log("Attendance Error:", error);
            alert("Server Connection Failed");
        } finally {
            setSaving(false);
        }
    };

    // =====================================
    // DELETE ATTENDANCE - DELETE API
    // =====================================

    const deletdata = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this attendance?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                `${API}/workerinfo/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (response.ok) {
                setTotal((olddata) =>
                    olddata.filter((item) => item._id !== id)
                );
            } else {
                alert(data.msg);
            }

        } catch (error) {
            console.log("Delete Error:", error);
        }
    };

    // =====================================
    // TOTAL CALCULATION
    // =====================================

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

    // =====================================
    // UI
    // =====================================

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-4 sm:p-6 md:p-10 text-white">

            {/* Heading */}

            <h1 className="text-3xl md:text-5xl text-center font-bold mt-5 mb-8">
                {worker.name} <span className="text-blue-400">Attendance</span>
            </h1>

            {/* Attendance Form */}

            <div className="max-w-5xl mx-auto bg-slate-900/90 border border-blue-500/30 rounded-2xl shadow-2xl p-5 sm:p-8">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Date */}

                    <div>
                        <label className="block text-gray-200 font-semibold mb-2">
                            Date
                        </label>

                        <input
                            type="date"
                            value={date}
                            className="border border-slate-600 bg-slate-800 text-white rounded-xl p-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    {/* Attendance */}

                    <div>
                        <label className="block text-gray-200 font-semibold mb-2">
                            Present / Absent / Half
                        </label>

                        <div className="flex gap-3">

                            <button
                                type="button"
                                className={`font-bold px-8 py-3 rounded-xl transition ${
                                    attendance === "present"
                                        ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
                                        : "bg-green-500/10 text-green-400 border border-green-500/30"
                                }`}
                                onClick={() => setattendance("present")}
                            >
                                P
                            </button>

                            <button
                                type="button"
                                className={`font-bold px-8 py-3 rounded-xl transition ${
                                    attendance === "absent"
                                        ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                                        : "bg-red-500/10 text-red-400 border border-red-500/30"
                                }`}
                                onClick={() => setattendance("absent")}
                            >
                                A
                            </button>

                            <button
                                type="button"
                                className={`font-bold px-8 py-3 rounded-xl transition ${
                                    attendance === "half"
                                        ? "bg-yellow-500 text-white shadow-lg shadow-yellow-500/20"
                                        : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"
                                }`}
                                onClick={() => setattendance("half")}
                            >
                                0ll
                            </button>

                        </div>
                    </div>

                    {/* Salary */}

                    <div>
                        <label className="block text-gray-200 font-semibold mb-2">
                            Salary
                        </label>

                        <input
                            type="number"
                            value={salary}
                            disabled={attendance === "absent"}
                            placeholder="Enter Salary"
                            className="border border-slate-600 bg-slate-800 text-white placeholder-gray-400 rounded-xl p-3 w-full outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-700 disabled:text-gray-500"
                            onChange={(e) => {
                                setSalary(e.target.value);
                            }}
                            onBlur={handleSalary}
                        />
                    </div>

                    {/* Side Dropdown */}

                    <div className="relative">

                        <label className="block text-gray-200 font-semibold mb-2">
                            Side
                        </label>

                        <button
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="border border-slate-600 bg-slate-800 text-white rounded-xl p-3 w-full flex justify-between items-center hover:border-blue-500 transition"
                        >
                            {selectedSide || "Select Side"}

                            {dropdownOpen ? "▲" : "▼"}
                        </button>

                        {dropdownOpen && (

                            <div className="absolute top-full left-0 w-full mt-2 bg-slate-800 border border-blue-500/40 rounded-xl shadow-2xl p-3 z-30">

                                {/* Add Side */}

                                <div className="flex gap-2 mb-3">

                                    <input
                                        type="text"
                                        value={side}
                                        placeholder="Enter Side Name"
                                        className="border border-slate-600 bg-slate-900 text-white placeholder-gray-400 rounded-lg p-2 w-full outline-none focus:border-blue-500"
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
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg transition"
                                    >
                                        Add
                                    </button>

                                </div>

                                <hr className="border-slate-600 mb-2" />

                                {/* Side List */}

                                {sidelist.length === 0 && (
                                    <p className="text-center text-gray-400 p-3">
                                        No Side Found
                                    </p>
                                )}

                                {sidelist.map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex justify-between items-center bg-slate-700 hover:bg-slate-600 p-3 rounded-lg mb-2 transition"
                                    >

                                        <button
                                            type="button"
                                            onClick={() => selectSide(item)}
                                            className="text-left flex-1 text-white"
                                        >
                                            {item}

                                            {selectedSide === item && (
                                                <span className="text-blue-400 ml-2">
                                                    ✓
                                                </span>
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={(e) => deleteSide(e, index)}
                                            className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1 rounded-lg transition"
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
                        <label className="block text-gray-200 font-semibold mb-2">
                            Withdrawal
                        </label>

                        <input
                            type="number"
                            value={withdrawal}
                            placeholder="Enter Withdrawal"
                            className="border border-slate-600 bg-slate-800 text-white placeholder-gray-400 rounded-xl p-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setWithdrawal(e.target.value)}
                        />
                    </div>

                </div>

                {/* Submit */}

                <div className="mt-7">

                    <button
                        type="button"
                        disabled={saving}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-8 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/20 transition w-full disabled:opacity-50"
                        onClick={Attendance}
                    >
                        {saving ? "Saving..." : "Submit"}
                    </button>

                </div>

            </div>

            {/* Attendance Table */}

            <div className="max-w-7xl mx-auto bg-slate-900/90 border border-blue-500/30 rounded-2xl shadow-2xl p-4 sm:p-6 md:p-10 mt-6">

                {/* Desktop Table */}

                <div className="hidden md:block overflow-x-auto">

                    <table className="w-full table-fixed border-collapse">

                        <thead>
                            <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                <th className="p-4 rounded-tl-xl">Date</th>
                                <th className="p-4">Present / Absent / Half</th>
                                <th className="p-4">Salary</th>
                                <th className="p-4">Side</th>
                                <th className="p-4">Withdrawal</th>
                                <th className="p-4 rounded-tr-xl">Delete</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-gray-400">
                                        Loading Attendance...
                                    </td>
                                </tr>

                            ) : (

                                <>
                                    {total.map((item) => (

                                        <tr
                                            key={item._id}
                                            className="text-center text-gray-200 hover:bg-blue-500/10 transition"
                                        >

                                            <td className="border border-slate-700 p-4">
                                                {item.date?.slice(0, 10)}
                                            </td>

                                            <td className="border border-slate-700 p-4">

                                                <span className={`inline-block px-5 py-2 rounded-lg font-bold ${
                                                    item.attendance === "present"
                                                        ? "bg-green-500/20 text-green-400"
                                                        : item.attendance === "absent"
                                                            ? "bg-red-500/20 text-red-400"
                                                            : item.attendance === "half"
                                                                ? "bg-yellow-500/20 text-yellow-400"
                                                                : ""
                                                }`}>
                                                    {item.attendance}
                                                </span>

                                            </td>

                                            <td className="border border-slate-700 p-4 font-medium">
                                                {item.salary ? `₹${item.salary}` : "—"}
                                            </td>

                                            <td className="border border-slate-700 p-4 font-medium">
                                                {item.side || "—"}
                                            </td>

                                            <td className="border border-slate-700 p-4 font-medium">
                                                {item.withdrawal ? `₹${item.withdrawal}` : "—"}
                                            </td>

                                            <td className="border border-slate-700 p-4">

                                                <button
                                                    className="bg-red-500/20 px-5 py-2 text-red-400 font-bold rounded-lg hover:bg-red-500 hover:text-white transition"
                                                    onClick={() => deletdata(item._id)}
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                    {total.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center p-8 text-gray-400 border border-slate-700">
                                                No Attendance Records Found
                                            </td>
                                        </tr>
                                    )}
                                </>
                            )}

                        </tbody>

                    </table>

                </div>

                {/* Mobile Cards */}

                <div className="md:hidden space-y-4">

                    {loading ? (

                        <div className="text-center p-8 text-gray-400">
                            Loading Attendance...
                        </div>

                    ) : (

                        <>
                            {total.map((item) => (

                                <div
                                    key={item._id}
                                    className="border border-blue-500/30 rounded-xl p-4 shadow-lg bg-slate-800"
                                >

                                    <div className="flex justify-between items-center mb-4">

                                        <span className="font-bold text-white">
                                            {item.date?.slice(0, 10)}
                                        </span>

                                        <span className={`px-3 py-1 rounded-lg text-sm font-bold ${
                                            item.attendance === "present"
                                                ? "bg-green-500/20 text-green-400"
                                                : item.attendance === "absent"
                                                    ? "bg-red-500/20 text-red-400"
                                                    : item.attendance === "half"
                                                        ? "bg-yellow-500/20 text-yellow-400"
                                                        : ""
                                        }`}>
                                            {item.attendance}
                                        </span>

                                    </div>

                                    <div className="space-y-3 text-gray-300">

                                        <div className="flex justify-between border-b border-slate-600 pb-2">
                                            <span className="text-gray-400">Salary</span>

                                            <span className="font-semibold">
                                                ₹{item.salary || 0}
                                            </span>
                                        </div>

                                        <div className="flex justify-between border-b border-slate-600 pb-2">
                                            <span className="text-gray-400">Side</span>

                                            <span className="font-semibold">
                                                {item.side || "—"}
                                            </span>
                                        </div>

                                        <div className="flex justify-between border-b border-slate-600 pb-2">
                                            <span className="text-gray-400">Withdrawal</span>

                                            <span className="font-semibold">
                                                ₹{item.withdrawal || 0}
                                            </span>
                                        </div>

                                    </div>

                                    <button
                                        className="w-full mt-4 bg-red-500/20 text-red-400 font-bold py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                                        onClick={() => deletdata(item._id)}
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
                        </>
                    )}

                </div>

                {/* Total Section */}

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    <div className="bg-slate-800 border border-green-500/20 rounded-xl p-4 text-center">

                        <p className="text-sm text-gray-400 font-semibold">
                            Total Present
                        </p>

                        <p className="text-2xl font-bold text-green-400 mt-2">
                            {totalpresent}
                        </p>

                    </div>

                    <div className="bg-slate-800 border border-blue-500/20 rounded-xl p-4 text-center">

                        <p className="text-sm text-gray-400 font-semibold">
                            Total Salary
                        </p>

                        <p className="text-2xl font-bold text-blue-400 mt-2">
                            ₹{totalsalary}
                        </p>

                    </div>

                    <div className="bg-slate-800 border border-indigo-500/20 rounded-xl p-4 text-center">

                        <p className="text-sm text-gray-400 font-semibold">
                            Total Withdrawal
                        </p>

                        <p className="text-2xl font-bold text-indigo-400 mt-2">
                            ₹{totalwithdrawal}
                        </p>

                    </div>

                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-4 text-center shadow-lg shadow-blue-500/20">

                        <p className="text-sm text-white font-semibold">
                            Total Amount
                        </p>

                        <p className={`text-2xl font-bold mt-2 ${
                            totalamount > 0
                                ? "text-green-400"
                                : totalamount < 0
                                    ? "text-red-400"
                                    : "text-white"
                        }`}>
                            {totalamount > 0
                                ? `₹${totalamount}`
                                : totalamount < 0
                                    ? `-₹${Math.abs(totalamount)}`
                                    : "—"}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Workerinfo;
