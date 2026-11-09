import React from "react";
import { UserPlus, Phone, Mail } from "lucide-react";

interface AdminStudentIdentitySectionProps {
  studentName: string;
  setStudentName: (val: string) => void;
  studentPhone: string;
  setStudentPhone: (val: string) => void;
  studentEmail: string;
  setStudentEmail: (val: string) => void;
}

export const AdminStudentIdentitySection: React.FC<AdminStudentIdentitySectionProps> = ({
  studentName,
  setStudentName,
  studentPhone,
  setStudentPhone,
  studentEmail,
  setStudentEmail,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wider">
        <UserPlus className="w-3.5 h-3.5 text-[#796AEF]" />
        <span>Student Personal Details</span>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Full Name <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          required
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="e.g. Aryan Kumar"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            10-Digit Mobile Number <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-slate-400 font-bold text-xs pointer-events-none">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>+91</span>
            </div>
            <input
              type="tel"
              required
              maxLength={10}
              value={studentPhone}
              onChange={(e) => setStudentPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="9876543210"
              className="w-full pl-14 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Email Address <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="email"
              value={studentEmail}
              onChange={(e) => setStudentEmail(e.target.value)}
              placeholder="student@gmail.com"
              className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
