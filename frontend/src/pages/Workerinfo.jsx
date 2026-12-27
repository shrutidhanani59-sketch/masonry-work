
import { useState } from "react";
import { useLocation } from "react-router-dom";

function Workerinfo() {

    const location = useLocation();
    const worker = location.state;
    const storageKey = `Attendanceinfo_${worker.name}`;
    const salaryKey = `WorkerSalary_${worker.name}`;
   const sideKey = `WorkerSide_${worker.name}`;

    const [date, setDate] = useState("");

    const [salary, setSalary] = useState(() => {
        return localStorage.getItem(salaryKey) || worker.salary ||  "";
    });
    const [attendance, setattendance] = useState("");
    const [withdrawal, setWithdrawal] = useState("");

    const [side, setSide] = useState(()=>{
        return localStorage.getItem(sideKey) ||worker.side ||  "";
    });

    const [total, setTotal] = useState(() => {
        const data = JSON.parse(localStorage.getItem(storageKey)) || [];
        return Array.isArray(data) ? data : [];
    });

    const Attendance = () => {

        if (!date || !attendance) {
            alert("Please select Date and Attendance");
            return;
        }

        const data = {
            date: date,
            salary: attendance === "present" ? salary : "",
            attendance: attendance,
            withdrawal: withdrawal || "",
            side: side
        };

        const newdata = [...total, data];

        localStorage.setItem(storageKey, JSON.stringify(newdata));

        setTotal(newdata);

        setDate("");
        setattendance("");
        setWithdrawal("");
       
        
    };

    const deletdata = (index) => {

        const updatedWorker = total.filter(
            (item, i) => i !== index
        );

        localStorage.setItem(storageKey, JSON.stringify(updatedWorker));
        setTotal(updatedWorker);
    };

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

            <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-10">

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1050px] table-fixed border-collapse">

                        <thead>
                            <tr className="bg-orange-500 text-white">
                                <th className="p-5 rounded-tl-xl">Date</th>
                                <th className="p-5">Present / Absent</th>
                                <th className="p-5">Salary</th>
                                <th className="p-5">Withdrawal</th>
                                <th className="p-5">Side</th>
                                <th className="p-5 rounded-tr-xl">Info</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="text-center">

                                <td className="border-b border-gray-200 p-4">
                                    <input
                                        type="date"
                                        value={date}
                                        className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:ring-2 focus:ring-orange-400"
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </td>

                                <td className="border-b border-gray-200 p-4">
                                    <div className="flex justify-center flex-wrap gap-2">

                                        <button
                                            className={`font-bold px-6 py-3 rounded-lg transition ${attendance === "present"
                                                    ? "bg-green-500 text-white"
                                                    : "bg-green-100 text-green-700"
                                                }`}
                                            onClick={() => setattendance("present")}
                                        >
                                            P
                                        </button>

                                        <button
                                            className={`font-bold px-6 py-3 rounded-lg transition ${attendance === "absent"
                                                    ? "bg-red-500 text-white"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                            onClick={() => {
                                                setattendance("absent");
                                                
                                            }}
                                        >
                                            A
                                        </button>

                                    </div>
                                </td>

                                <td className="border-b border-gray-200 p-4">
                                    <input
                                        type="number"
                                        value={salary}
                                        disabled={attendance === "absent"}
                                        placeholder="Enter Salary"
                                        className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:ring-2 focus:ring-orange-400 disabled:bg-gray-100"
                                        onChange={(e) => { setSalary(e.target.value); localStorage.setItem(salaryKey, e.target.value); }}
                                        />
                                </td>

                                <td className="border-b border-gray-200 p-4">
                                    <input
                                        type="number"
                                        value={withdrawal}
                                        placeholder="Enter Withdrawal"
                                        className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:ring-2 focus:ring-orange-400"
                                        onChange={(e) => setWithdrawal(e.target.value)}
                                    />
                                </td>

                                <td className="border-b border-gray-200 p-4">
                                    <input
                                        type="text"
                                        value={side}
                                        placeholder="Enter side"
                                        className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:ring-2 focus:ring-orange-400"
                                        onChange={(e) => { setSide(e.target.value); localStorage.setItem(sideKey, e.target.value); }}
                                    />
                                </td>

                                <td className="border-b border-gray-200 p-4">
                                    <button
                                        className="bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 shadow-md transition w-full"
                                        onClick={Attendance}
                                    >
                                        Submit
                                    </button>
                                </td>

                            </tr>
                        </tbody>

                    </table>

                </div>
            </div>


            {/* Attendance Table */}

            <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-10 mt-6">

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] table-fixed border-collapse">


                        <thead>
                            <tr className="bg-orange-500 text-white">
                                <th className="p-5 rounded-tl-xl">Date</th>
                                <th className="p-5">Present / Absent</th>
                                <th className="p-5">Salary</th>
                                <th className="p-5">Withdrawal</th>
                                <th className="p-5">side</th>
                                <th className="p-5 rounded-tr-xl">Delete</th>
                            </tr>
                        </thead>

                        <tbody>

                            {total.map((item, index) => (

                                <tr key={index} className="text-center hover:bg-orange-50 transition">

                                    <td className="border border-gray-300 p-4">
                                        {item.date}
                                    </td>

                                    <td className="border border-gray-300 p-4">

                                        <span className={`inline-block px-5 py-2 rounded-lg font-bold ${item.attendance === "present"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                            }`}>
                                            {item.attendance}
                                        </span>

                                    </td>

                                    <td className="border border-gray-300 p-4 font-medium">
                                        {item.salary ? `₹${item.salary}` : "—"}
                                    </td>

                                    <td className="border border-gray-300 p-4 font-medium">
                                        {item.withdrawal ? `₹${item.withdrawal}` : "—"}
                                    </td>

                                    <td className="border border-gray-300 p-4 font-medium">
                                        {item.side ? `${item.side}` : "_"}
                                    </td>

                                    <td className="border border-gray-300 p-4">

                                        <button
                                            className="bg-red-200 px-5 py-2 text-red-700 font-bold rounded-lg hover:bg-red-500 hover:text-white transition"
                                            onClick={() => deletdata(index)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                            {total.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center p-8 text-gray-400">
                                        No Attendance Records Found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                        {/* Total Section */}

                        <tfoot>

                            <tr className="bg-gray-100 font-bold text-center w-full">

                                <td className="border-t-2 border-orange-300 p-4">
                                    <span className="text-orange-600 uppercase text-sm tracking-wider">
                                        Total
                                    </span>
                                </td>

                                <td className="border-t-2 border-orange-300 p-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                                            Total Present
                                        </span>

                                        <span className="bg-green-100 text-green-700 px-5 py-2 text-lg">
                                            {totalpresent}
                                        </span>
                                    </div>
                                </td>

                                <td className="border-t-2 border-orange-300 p-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                                            Total Salary
                                        </span>

                                        <span className="bg-orange-500 text-white px-5 py-2 text-lg shadow-sm">
                                            ₹{totalsalary}
                                        </span>
                                    </div>
                                </td>

                                <td className="border-t-2 border-orange-300 p-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                                            Total Withdrawal
                                        </span>

                                        <span className="bg-orange-500 text-white px-5 py-2 text-lg shadow-sm">
                                            ₹{totalwithdrawal}
                                        </span>
                                    </div>
                                </td>

                                <td className="border-t-2 border-orange-300 p-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                                            Total Amount
                                        </span>

                                        <span className="bg-orange-500 text-white px-5 py-2 text-lg shadow-sm">
                                            ₹{totalamount}
                                        </span>
                                    </div>
                                </td>
                                <td></td>

                            </tr>

                        </tfoot>

                    </table>

                </div>
            </div>

        </div>
    );
}

export default Workerinfo;
