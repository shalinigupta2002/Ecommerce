// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API_BASE_URL = "http://localhost:3000/api/admin";

// const AdminPanel = () => {
//     const [kycList, setKycList] = useState([]);
//     const [rejectNote, setRejectNote] = useState("");
//     const [selectedUser, setSelectedUser] = useState(null);

//     // Fetch all KYC submissions
//     const fetchKycData = async () => {
//         try {
//             const res = await axios.get(`${API_BASE_URL}/kyc/list`);
//             setKycList(res.data);
//         } catch (err) {
//             console.error("Error fetching KYC List", err);
//         }
//     };

//     useEffect(() => {
//         fetchKycData();
//     }, []);

//     const approveKyc = async (userId) => {
//         // Confirmation dialog added for better UX
//         if (!window.confirm("Are you sure you want to APPROVE this KYC?")) return;
//         try {
//             await axios.post(`${API_BASE_URL}/kyc/approve`, { userId });
//             fetchKycData();
//             alert("KYC Approved");
//         } catch (error) {
//             alert("Approval Failed!");
//         }
//     };

//     const rejectKyc = async () => {
//         if (!rejectNote) {
//             alert("Please enter rejection note");
//             return;
//         }
//         try {
//             await axios.post(`${API_BASE_URL}/kyc/reject`, { userId: selectedUser, note: rejectNote });
//             setRejectNote("");
//             setSelectedUser(null);
//             fetchKycData();
//             alert("KYC Rejected");
//         } catch (error) {
//             alert("Rejection Failed!");
//         }
//     };

//     const reopenKyc = async (userId) => {
//         if (!window.confirm("Are you sure you want to REOPEN this KYC?")) return;
//         try {
//             await axios.post(`${API_BASE_URL}/kyc/reopen`, { userId });
//             fetchKycData();
//             alert("KYC Reopened");
//         } catch (error) {
//             alert("Reopen Failed!");
//         }
//     };
    
//     // Status Badge Function (नया फ़ंक्शन)
//     const getStatusBadge = (status) => {
//         switch (status) {
//             case "Verified":
//             case "Approved":
//                 return "bg-green-500 text-white";
//             case "Rejected":
//                 return "bg-red-500 text-white";
//             case "Pending Review":
//                 return "bg-yellow-500 text-gray-800";
//             case "Draft":
//                 return "bg-gray-500 text-white";
//             default:
//                 return "bg-indigo-500 text-white";
//         }
//     };

//     // --- RENDER ---
//     return (
//         <div className="py-10 px-4 max-w-7xl mx-auto bg-gray-50 min-h-screen">
//             <h1 className="text-4xl font-extrabold text-gray-800 mb-8 border-b-4 border-indigo-500 pb-2">
//                 Admin Panel <span className="text-indigo-600">— KYC Verification</span>
//             </h1>

//             {/* Table Container with Shadow */}
//             <div className="shadow-2xl rounded-xl overflow-hidden border border-gray-200">
//                 <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-800 text-white uppercase text-sm tracking-wider">
//                         <tr>
//                             <th className="px-6 py-3 text-left">User ID</th>
//                             <th className="px-6 py-3 text-left">Business Name</th>
//                             <th className="px-6 py-3 text-left">Email</th>
//                             <th className="px-6 py-3 text-center">Status</th>
//                             <th className="px-6 py-3 text-center">Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody className="bg-white divide-y divide-gray-200">
//                         {kycList.map((item) => (
//                             <tr key={item.user_id} className="hover:bg-indigo-50 transition duration-150">
//                                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{item.user_id}</td>
//                                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.business_name}</td>
//                                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.email}</td>
                                
//                                 <td className="px-6 py-4 whitespace-nowrap text-center">
//                                     <span 
//                                         className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm ${getStatusBadge(item.kyc_status)}`}
//                                     >
//                                         {item.kyc_status}
//                                     </span>
//                                 </td>

//                                 <td className="px-6 py-4 whitespace-nowrap text-center space-x-3">
//                                     <button 
//                                         className="px-3 py-1 text-white text-sm bg-green-600 rounded-lg shadow hover:bg-green-700 transition duration-150"
//                                         onClick={() => approveKyc(item.user_id)}
//                                         disabled={item.kyc_status === 'Approved' || item.kyc_status === 'Verified'} // Disable if already approved
//                                     >
//                                         Approve
//                                     </button>

//                                     <button 
//                                         className="px-3 py-1 text-white text-sm bg-red-600 rounded-lg shadow hover:bg-red-700 transition duration-150"
//                                         onClick={() => setSelectedUser(item.user_id)}
//                                     >
//                                         Reject
//                                     </button>

//                                     <button 
//                                         className="px-3 py-1 text-white text-sm bg-yellow-500 rounded-lg shadow hover:bg-yellow-600 transition duration-150"
//                                         onClick={() => reopenKyc(item.user_id)}
//                                     >
//                                         Reopen
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Reject Modal - More prominent fixed/absolute position */}
//             {selectedUser && (
//                 <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
//                     <div className="bg-white p-8 w-full max-w-md rounded-xl shadow-2xl transform transition-all duration-300 scale-100">
//                         <h3 className="text-xl font-bold text-red-700 mb-4 border-b pb-2">Rejection Note for User #{selectedUser}</h3>
                        
//                         <textarea
//                             className="w-full border-2 border-red-300 p-3 mt-2 rounded-lg focus:ring-red-500 focus:border-red-500 transition duration-150"
//                             rows="4"
//                             placeholder="Enter detailed reason for rejection (e.g., PAN mismatch, blurry document)..."
//                             value={rejectNote}
//                             onChange={(e) => setRejectNote(e.target.value)}
//                         />

//                         <div className="mt-5 flex justify-end space-x-3">
//                             <button 
//                                 className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition duration-150"
//                                 onClick={rejectKyc}
//                                 disabled={!rejectNote} // Disable if note is empty
//                             >
//                                 Submit Rejection
//                             </button>

//                             <button 
//                                 className="px-4 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition duration-150"
//                                 onClick={() => {
//                                     setSelectedUser(null);
//                                     setRejectNote(""); // Clear note on cancel
//                                 }}
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//         </div>
//     );
// };

// export default AdminPanel;
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api/admin";

const AdminPanel = () => {
    const [kycList, setKycList] = useState([]);
    const [rejectNote, setRejectNote] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    // Fetch all KYC submissions
    const fetchKycData = async () => {
        try {
            // NOTE: Assuming this API fetches user details and their KYC status
            const res = await axios.get(`${API_BASE_URL}/kyc/list`);
            setKycList(res.data);
        } catch (err) {
            console.error("Error fetching KYC List", err);
        }
    };

    useEffect(() => {
        fetchKycData();
    }, []);

    const approveKyc = async (userId) => {
        if (!window.confirm("Are you sure you want to APPROVE this KYC?")) return;
        try {
            await axios.post(`${API_BASE_URL}/kyc/approve`, { userId });
            fetchKycData();
            alert("KYC Approved");
        } catch (error) {
            alert("Approval Failed!");
        }
    };

    const rejectKyc = async () => {
        if (!rejectNote) {
            alert("Please enter rejection note");
            return;
        }
        try {
            await axios.post(`${API_BASE_URL}/kyc/reject`, { userId: selectedUser, note: rejectNote });
            setRejectNote("");
            setSelectedUser(null);
            fetchKycData();
            alert("KYC Rejected");
        } catch (error) {
            alert("Rejection Failed!");
        }
    };

    const reopenKyc = async (userId) => {
        if (!window.confirm("Are you sure you want to REOPEN this KYC?")) return;
        try {
            await axios.post(`${API_BASE_URL}/kyc/reopen`, { userId });
            fetchKycData();
            alert("KYC Reopened");
        } catch (error) {
            alert("Reopen Failed!");
        }
    };
    
    // Status Badge Function
    const getStatusBadge = (status) => {
        switch (status) {
            case "Verified":
            case "Approved":
                return "bg-green-500 text-white";
            case "Rejected":
                return "bg-red-500 text-white";
            case "Pending Review":
                return "bg-yellow-500 text-gray-800";
            case "Draft":
                return "bg-gray-500 text-white";
            default:
                return "bg-indigo-500 text-white";
        }
    };

    // --- RENDER ---
    return (
        <div className="py-10 px-4 max-w-7xl mx-auto bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-8 border-b-4 border-indigo-500 pb-2">
                Admin Panel <span className="text-indigo-600">— KYC Verification</span>
            </h1>

            {/* TABLE SCROLL CONTAINER (For horizontal scroll) */}
            <div className="shadow-2xl rounded-xl overflow-hidden border border-gray-200 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-800 text-white uppercase text-sm tracking-wider">
                        <tr>
                            <th className="px-6 py-3 text-left">User ID</th>
                            <th className="px-6 py-3 text-left">Business Name</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-center">Status</th>
                            <th className="px-6 py-3 text-center min-w-[250px]">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-200">
                        {kycList.map((item) => (
                            <tr key={item.user_id} className="hover:bg-indigo-50 transition duration-150">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{item.user_id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.business_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.email}</td>
                                
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <span 
                                        className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm ${getStatusBadge(item.kyc_status)}`}
                                    >
                                        {item.kyc_status}
                                    </span>
                                </td>

                                <td className="px-6 py-4 whitespace-nowrap text-center space-x-3">
                                    <button 
                                        className="px-3 py-1 text-white text-sm bg-green-600 rounded-lg shadow hover:bg-green-700 transition duration-150"
                                        onClick={() => approveKyc(item.user_id)}
                                        disabled={item.kyc_status === 'Approved' || item.kyc_status === 'Verified'} 
                                    >
                                        Approve
                                    </button>

                                    <button 
                                        className="px-3 py-1 text-white text-sm bg-red-600 rounded-lg shadow hover:bg-red-700 transition duration-150"
                                        onClick={() => setSelectedUser(item.user_id)}
                                    >
                                        Reject
                                    </button>

                                    <button 
                                        className="px-3 py-1 text-white text-sm bg-yellow-500 rounded-lg shadow hover:bg-yellow-600 transition duration-150"
                                        onClick={() => reopenKyc(item.user_id)}
                                    >
                                        Reopen
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Reject Modal - Z-INDEX FIX */}
            {selectedUser && (
                // Z-50 ensures this modal is on top of everything
                <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
                    <div className="bg-white p-8 w-full max-w-md rounded-xl shadow-2xl transform transition-all duration-300 scale-100">
                        <h3 className="text-xl font-bold text-red-700 mb-4 border-b pb-2">Rejection Note for User #{selectedUser}</h3>
                        
                        <textarea
                            className="w-full border-2 border-red-300 p-3 mt-2 rounded-lg focus:ring-red-500 focus:border-red-500 transition duration-150"
                            rows="4"
                            placeholder="Enter detailed reason for rejection (e.g., PAN mismatch, blurry document)..."
                            value={rejectNote}
                            onChange={(e) => setRejectNote(e.target.value)}
                        />

                        <div className="mt-5 flex justify-end space-x-3">
                            <button 
                                className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition duration-150"
                                onClick={rejectKyc}
                                disabled={!rejectNote} 
                            >
                                Submit Rejection
                            </button>

                            <button 
                                className="px-4 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition duration-150"
                                onClick={() => {
                                    setSelectedUser(null);
                                    setRejectNote(""); 
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminPanel;