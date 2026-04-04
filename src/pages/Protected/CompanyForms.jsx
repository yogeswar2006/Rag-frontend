import React, { useEffect, useState } from "react";
import { Building2, User, Link, ShieldCheck } from "lucide-react";
import api from "../../auth/axios"
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import {AuthContext}  from "../../auth/authProvider";

export default function CompanyForms() {
  const [activeTab, setActiveTab] = useState("admin");
  
  const {user}=useContext(AuthContext)

  const navigate=useNavigate()


 

  const [adminData, setAdminData] = useState({
    companyName: "",
    plan: "free",
    
  });

  const [employeeData, setEmployeeData] = useState({
    inviteLink: "",
  });

  const handleAdminChange = (e) => {
    setAdminData({ ...adminData, [e.target.name]: e.target.value });
    
  };

  const handleEmployeeChange = (e) => {
    setEmployeeData({ ...employeeData, [e.target.name]: e.target.value });
  };

  const handleAdminSubmit =async (e) => {
    e.preventDefault();
    // console.log("Admin Data:", adminData);

     const generatedSlug =
    adminData.companyName.toLowerCase().replace(/\s+/g, "-") + "-company";


    const res = await api.post('/company/companies/',{"name":adminData.companyName,"plan_type":adminData.plan,"slug":generatedSlug})
  // console.log(res.data)
   const id =res.data.id 

     try {
  const response = await api.patch(
    `/users/api/auth/user/${user.id}/`,
    { "company": id, "role": "admin" }
  );
  // console.log(response.data);
} catch (err) {
  console.log(err.response.data); 
}
    navigate("/mainpage")

  };

  const handleEmployeeSubmit = async(e) => {
    e.preventDefault();
    // console.log("Employee Data:", employeeData);

    try{
          const res = await api.post(`/invitations/company/register/${employeeData.inviteLink}/`)
          // console.log(res.data)
          alert(res.data)
          navigate('/mainpage')
    }catch(error){
      console.log("error at handling employee joining using invite link",error)
      alert(error)

    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-[#1e293b] rounded-2xl shadow-lg p-6">

        {/* Tabs */}
        <div className="flex mb-6 bg-[#0f172a] rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveTab("admin")}
            className={`flex-1 hover:text-slate-950 text-slate-600 py-2 flex items-center justify-center gap-2 ${
              activeTab === "admin"
                ? "bg-[#FFD700]"
                : "hover:bg-[#00A693]"
            }`}
          >
            <ShieldCheck size={18} />
            Admin
          </button>

          <button
            onClick={() => setActiveTab("employee")}
            className={`flex-1 py-2 hover:text-slate-950 text-slate-600 flex items-center justify-center gap-2 ${
              activeTab === "employee"
                ? "bg-[#FFD700]"
                : "hover:bg-[#00A693]"
            }`}
          >
            <User size={18} />
            Employee
          </button>
        </div>

        {/* ADMIN FORM */}
        {activeTab === "admin" && (
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Building2 /> Company Info (Admin)
            </h2>

            {/* Company Name */}
            <div>
              <label className="text-sm text-gray-400">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={adminData.companyName}
                onChange={handleAdminChange}
                placeholder="Enter company name"
                className="w-full mt-1 p-2 rounded-lg bg-[#0f172a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            {/* Plan Type */}
            <div>
              <label className="text-sm text-gray-400">Plan Type</label>
              <select
                name="plan"
                value={adminData.plan}
                onChange={handleAdminChange}
                className="w-full mt-1 p-2 rounded-lg bg-[#0f172a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="free">Free</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2 text-slate-950 bg-[#4FFFB0] hover:bg-[#00A693] rounded-lg transition"
            >
              Create Company
            </button>
          </form>
        )}

        {/* EMPLOYEE FORM */}
        {activeTab === "employee" && (
          <form onSubmit={handleEmployeeSubmit} className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <User /> Join Company (Employee)
            </h2>

            {/* Invite Link */}
            <div>
              <label className="text-sm text-gray-400">
                Invite Link from Admin
              </label>
              <div className="flex items-center gap-2 mt-1">
                <Link size={18} />
                <input
                  type="text"
                  name="inviteLink"
                  value={employeeData.inviteLink}
                  onChange={handleEmployeeChange}
                  placeholder="Paste invite link"
                  className="w-full p-2 rounded-lg bg-[#0f172a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-[#4FFFB0] text-slate-950 hover:bg-[#00A693] rounded-lg transition"
            >
              Join Company
            </button>
          </form>
        )}
      </div>
    </div>
  );
}