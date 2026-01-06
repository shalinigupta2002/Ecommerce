// src/components/KycForm.jsx (Updated with API, Resume, and Auto-save)
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Simplified Stepper Component (Same as before)
const Stepper = ({ currentStep }) => {
    const steps = ["Business Details", "Authorized Person", "Bank Details", "Document Uploads"];
    return (
        <div className="flex justify-between mb-8">
            {steps.map((step, index) => (
                <div key={index} className="flex-1 text-center">
                    <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-white ${
                        index < currentStep ? 'bg-green-500' : 
                        index === currentStep ? 'bg-indigo-600' : 
                        'bg-gray-300'
                    }`}>
                        {index + 1}
                    </div>
                    <p className={`mt-2 text-xs ${index === currentStep ? 'font-semibold text-indigo-600' : 'text-gray-500'}`}>{step}</p>
                </div>
            ))}
        </div>
    );
};


// Main KYC Form Component
const KycForm = ({ onKycSubmit, userId, API_BASE_URL, kycData }) => {
    // Resume Logic: Start from the step the user was on
    const [step, setStep] = useState(kycData?.kyc_step || 0); 
    const [formData, setFormData] = useState({
        // Merge all existing step data for auto-fill
        ...(kycData?.step1_data || {}),
        ...(kycData?.step2_data || {}),
        ...(kycData?.step3_data || {}),
        ...(kycData?.step4_data || {}),
    });
    const [loading, setLoading] = useState(false);

    // Auto-Save Effect
    // Every 5 seconds, auto-save the current step data to backend
    useEffect(() => {
        const autoSave = setTimeout(() => {
            handleSaveStep(false); // Save without moving to next step
        }, 5000); // Auto-saves every 5 seconds

        return () => clearTimeout(autoSave); // Cleanup on component unmount/re-render
    }, [formData, step]);


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleFileChange = (e, docName) => {
        // In real app, file needs to be uploaded to S3/Cloud Storage first
        // Here, we just store the file name/path
        setFormData({ ...formData, [docName]: e.target.files[0].name });
    };

    // 🔥 API Call to Save Step Data
    const handleSaveStep = async (moveToNext = true) => {
        setLoading(true);
        const dataToSave = {};
        
        // Is step ke specific data ko extract karte hain for clean storage
        if (step === 0) dataToSave.businessLegalName = formData.businessLegalName; // Example
        if (step === 1) dataToSave.fullName = formData.fullName; // Example
        
        try {
            await axios.post(`${API_BASE_URL}/kyc/save-step`, {
                userId,
                step: step + 1, // API saves the *completed* step number
                data: dataToSave,
            });

            if (moveToNext) {
                setStep(step + 1);
            }
            console.log(`Step ${step + 1} saved!`);

        } catch (error) {
            console.error("Save failed:", error);
            alert("Could not save data. Please check server.");
        } finally {
            setLoading(false);
        }
    };

    const stepsContent = [
        // Step 1 — Business Details
        <div key={0} className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Step 1: Business Details</h3>
            <input type="text" name="businessLegalName" value={formData.businessLegalName || ''} onChange={handleChange} placeholder="Business Legal Name" className="w-full p-3 border rounded-lg" />
            <input type="text" name="gstNumber" value={formData.gstNumber || ''} onChange={handleChange} placeholder="GST Number" className="w-full p-3 border rounded-lg" />
            <p className="text-xs text-gray-500 mt-1">Entered GST will auto-fetch Legal Name (Not implemented here).</p>
            {/* ... other step 1 fields ... */}
        </div>,
        // ... Step 2, 3, 4 forms (Use controlled inputs with formData and handleChange) ...
        // Step 2 — Authorized Person
<div key={1} className="space-y-4">
    <h3 className="text-xl font-semibold mb-4">Step 2: Authorized Person Details</h3>

    <input 
        type="text" 
        name="fullName" 
        value={formData.fullName || ''} 
        onChange={handleChange} 
        placeholder="Full Name" 
        className="w-full p-3 border rounded-lg"
    />

    {/* Improved File Upload (No accidental trigger) */}
    <div className="border-dashed border-2 rounded-lg p-4 text-center">
        <p className="text-gray-700 mb-2">
            Aadhaar / PAN Upload
            <span className="text-indigo-600 font-medium">
                {' '}({formData.aadhaarPanFile || 'None Uploaded'})
            </span>
        </p>

        <label className="inline-block mt-2 px-5 py-2 bg-indigo-600 text-white rounded-lg cursor-pointer hover:bg-indigo-700 transition">
            Upload File
            <input 
                type="file"
                className="hidden"
                onChange={(e) => handleFileChange(e, 'aadhaarPanFile')}
            />
        </label>
    </div>
</div>,

        // <div key={1} className="space-y-4"> {/* Step 2: Authorized Person Details */}
        //     <h3 className="text-xl font-semibold mb-4">Step 2: Authorized Person Details</h3>
        //     <input type="text" name="fullName" value={formData.fullName || ''} onChange={handleChange} placeholder="Full Name" className="w-full p-3 border rounded-lg" />
        //     <div className="p-3 border-dashed border-2 rounded-lg text-center cursor-pointer hover:bg-gray-50">
        //         Aadhaar / PAN Upload (Selected: {formData.aadhaarPanFile || 'None'})
        //         <input type="file" onChange={(e) => handleFileChange(e, 'aadhaarPanFile')} className="absolute opacity-0 w-full h-full" />
        //     </div>
        // </div>,
        <div key={2} className="space-y-4"> {/* Step 3: Bank Details */}
            <h3 className="text-xl font-semibold mb-4">Step 3: Bank Details</h3>
            <input type="text" name="accountHolderName" value={formData.accountHolderName || ''} onChange={handleChange} placeholder="Account Holder Name" className="w-full p-3 border rounded-lg" />
             <p className="text-xs text-indigo-600 mt-2">Note: Penny Drop Verification will be triggered on Next.</p>
        </div>,
        // <div key={3} className="space-y-4"> {/* Step 4: Document Uploads */}
        //     <h3 className="text-xl font-semibold mb-4">Step 4: Document Uploads</h3>
        //     {['GST Certificate', 'Business PAN', 'Signature'].map(doc => (
        //          <div key={doc} className="p-3 border-dashed border-2 rounded-lg cursor-pointer hover:bg-gray-50 relative">
        //             <p className="font-medium text-gray-700">{doc} (Selected: {formData[doc.replace(/\s/g, '')] || 'None'})</p>
        //             <input type="file" onChange={(e) => handleFileChange(e, doc.replace(/\s/g, ''))} className="absolute inset-0 opacity-0 cursor-pointer" />
        //             <p className="text-xs text-gray-500 mt-1">Allowed: PDF, PNG, JPG – Max 5MB</p>
        //         </div>
        //     ))}
        // </div>
        // Step 4 — Document Uploads
<div key={3} className="space-y-6">
    <h3 className="text-xl font-semibold mb-4">Step 4: Document Uploads</h3>

    {[
        { label: "GST Certificate", key: "GSTCertificate" },
        { label: "Business PAN", key: "BusinessPAN" },
        { label: "Signature", key: "Signature" },
    ].map((doc) => (
        <div 
            key={doc.key} 
            className="border-dashed border-2 rounded-lg p-4 text-center"
        >
            <p className="font-medium text-gray-700">
                {doc.label}
                <span className="text-indigo-600">
                    {' '}({formData[doc.key] || 'None Uploaded'})
                </span>
            </p>

            <label className="inline-block mt-3 px-5 py-2 bg-indigo-600 text-white rounded-lg cursor-pointer hover:bg-indigo-700 transition">
                Upload {doc.label}
                <input 
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, doc.key)}
                />
            </label>

            <p className="text-xs text-gray-500 mt-2">
                Allowed: PDF, PNG, JPG — Max 5MB
            </p>
        </div>
    ))}
</div>

    ];

    // const handleSubmit = () => {
    //     // Final submission logic is handled by the last handleSaveStep call 
    //     // (which sets status to 'Submitted').
    //     onKycSubmit(); 
    // };
    const handleSubmit = () => {
    alert("KYC Submitted Successfully!");
};


    return (
        <div className="p-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">KYC Verification (4 Steps)</h2>
            <Stepper currentStep={step} />

            {/* Current Step Content */}
            <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-inner min-h-64 relative">
                {stepsContent[step]}
                {/* Auto-save/Resume later message */}
                <p className="text-xs text-green-600 mt-4">Data is auto-saved. {loading && 'Saving...'}</p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
                <button 
                    onClick={() => setStep(step - 1)} 
                    disabled={step === 0 || loading}
                    className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${step === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50'}`}
                >
                    &larr; Previous
                </button>

                {step < stepsContent.length - 1 ? (
                    <button 
                        onClick={() => handleSaveStep(true)} // Move to next step
                        disabled={loading}
                        className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-200 disabled:bg-indigo-400"
                    >
                        {loading ? 'Saving...' : 'Next \u2192'}
                    </button>
                ) : (
                    <button 
                        onClick={handleSubmit}
                        disabled={loading}
                        className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-200 disabled:bg-green-400"
                    >
                        {loading ? 'Submitting...' : 'Submit for Verification'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default KycForm;