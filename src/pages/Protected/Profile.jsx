

import { useState } from "react";
import { Mail, Building2, Crown, User ,Users} from "lucide-react";
import logo from '../../assets/logo.png'
import { useContext } from "react";
import { AuthContext } from "../../auth/authProvider";

export default function Profile() {

    const {user}=useContext(AuthContext)

 

  return (
    <div className="min-h-screen  bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-slate-900 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <img
            src={logo}
            alt="profile"
            className="w-24 h-24 rounded-full border-4 border-green-500 shadow-lg"
          />

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 justify-center md:justify-start">
              <User className="w-6 h-6 text-blue-400" />
               {user.first_name}
            </h1>
            <p className="text-slate-300 mt-1">{user.email}</p>
          </div>

          <div className=" bg-[#54FC45] text-slate-950 hover:bg-[#073093] hover:text-white  px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2">
            <Crown className="w-4 h-4" />
            {user.company.plan_type} Plan 
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-slate-700" />

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-transparent border border-slate-700 p-5 rounded-xl  duration-300 transform hover:-translate-y-2 shadow-md hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="text-blue-400" />
              <h2 className="font-semibold">Email</h2>
            </div>
            <p className="text-slate-300">{user.email}</p>
          </div>

          <div className=" bg-transparent border border-slate-700 p-5 rounded-xl  duration-300 transform hover:-translate-y-2 capitalize shadow-md hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="text-blue-400" />
              <h2 className="font-semibold">Company</h2>
            </div>
            <p className="text-slate-300">{user.company.name}</p>
          </div>

          <div className="bg-transparent border border-slate-700 p-5 rounded-xl  duration-300 transform hover:-translate-y-2 shadow-md capitalize hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <User className="text-blue-400" />
              <h2 className="font-semibold">First Name</h2>
            </div>
            <p className="text-slate-300">{user.first_name}</p>
          </div>

          <div className="bg-transparent border border-slate-700 p-5 rounded-xl  duration-300 transform hover:-translate-y-2 shadow-md capitalize hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <User className="text-blue-400" />
              <h2 className="font-semibold">Last Name</h2>
            </div>
            <p className="text-slate-300">{user.last_name}</p>
          </div>

          <div className="bg-transparent border border-slate-700 p-5  duration-300 transform hover:-translate-y-2 rounded-xl shadow-md capitalize hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="text-blue-400" />
              <h2 className="font-semibold">Plan Type</h2>
            </div>
            <p className="text-slate-300">{user.company.plan_type}</p>
          </div>

           <div className="bg-transparent border  duration-300 transform hover:-translate-y-2 border-slate-700 p-5 rounded-xl shadow-md capitalize hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <Users className="text-blue-400" />
              <h2 className="font-semibold">Employees</h2>
            </div>
            <p className="text-slate-300">{user.employee_count}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-end">
          <button className="px-5 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 transition">
            Edit Profile
          </button>
          <button className="px-5 py-2 rounded-xl bg-[#FC7736] text-slate-950 hover:bg-[#FCB045] transition">
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
}
