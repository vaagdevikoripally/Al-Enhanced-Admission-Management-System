// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Lock, Mail, User, Phone, CheckCircle } from 'lucide-react';

// // Setup the dynamic API base address
// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000';

// export default function Auth({ onLoginSuccess }) {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ fullname: '', email: '', phone: '', password: '' });
//   const [msg, setMsg] = useState({ text: '', type: '' });
//   const navigate = useNavigate();

//   // Handle Input Changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Switch tabs and cleanly wipe out any old cross-contaminated validation alerts
//   const handleTabSwitch = (loginState) => {
//     setIsLogin(loginState);
//     setMsg({ text: '', type: '' }); // Wipes away previous error layouts
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMsg({ text: '', type: '' }); // Clear messages at start of pipeline

//     const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

//     try {
//       // CRITICAL FIX: Only pass email/password to login endpoint so empty state keys don't break validations
//       const payload = isLogin 
//         ? { email: formData.email, password: formData.password }
//         : formData;

//       const res = await fetch(`${API_BASE_URL}${endpoint}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload)
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         // Capture specific backend error string layouts
//         throw new Error(data.error || 'Operation execution failure');
//       }

//       // Handle Success Paths
//       if (isLogin) {
//         setMsg({ text: 'Login successful! Syncing session metrics...', type: 'success' });
        
//         // Save user metrics to persistent cache layer
//         localStorage.setItem('erp_user', JSON.stringify(data));
//         if (onLoginSuccess) onLoginSuccess(data);

//         // Clear input tracking states
//         setFormData({ fullname: '', email: '', phone: '', password: '' });

//         // Route matching metrics to appropriate dashboards
//         if (data.role === 'admin') {
//           navigate('/admin');
//         } else {
//           navigate('/student');
//         }
//       } else {
//         setMsg({ text: 'Registration successful! Please sign in.', type: 'success' });
//         // Flip student over to the login form tab view automatically
//         setIsLogin(true);
//       }

//     } catch (error) {
//       setMsg({ text: error.message || 'Unable to connect to operational pipeline matrix.', type: 'error' });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 bg-opacity-40 backdrop-blur-sm p-4">
//       <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100">
        
//         {/* Tab Selection Headers */}
//         <div className="flex border-b border-slate-100">
//           <button
//             type="button"
//             className={`flex-1 py-4 text-center font-medium transition-all ${
//               isLogin ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-slate-400 hover:text-slate-600'
//             }`}
//             onClick={() => handleTabSwitch(true)}
//           >
//             Sign In Account
//           </button>
//           <button
//             type="button"
//             className={`flex-1 py-4 text-center font-medium transition-all ${
//               !isLogin ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-slate-400 hover:text-slate-600'
//             }`}
//             onClick={() => handleTabSwitch(false)}
//           >
//             Create Student Profile
//           </button>
//         </div>

//         {/* Form Submission Core Container */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
//           {/* Dynamic Action Notification Message Alert Layout */}
//           {msg.text && (
//             <div className={`p-3 rounded-lg text-sm font-medium border ${
//               msg.type === 'error' 
//                 ? 'bg-red-50 text-red-600 border-red-100' 
//                 : 'bg-green-50 text-green-600 border-green-100'
//             }`}>
//               {msg.text}
//             </div>
//           )}

//           {/* Full Name Input Column (Only rendered for Registrations) */}
//           {!isLogin && (
//             <div className="space-y-1">
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
//               <div className="relative">
//                 <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   type="text"
//                   name="fullname"
//                   required
//                   placeholder="John Doe"
//                   value={formData.fullname}
//                   onChange={handleChange}
//                   className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-800"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Institutional Email Address Column */}
//           <div className="space-y-1">
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Institutional Email Address</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//               <input
//                 type="email"
//                 name="email"
//                 required
//                 placeholder="student@university.edu"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-800"
//               />
//             </div>
//           </div>

//           {/* Phone Metric Input Column (Only rendered for Registrations) */}
//           {!isLogin && (
//             <div className="space-y-1">
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Phone Connection Pipeline</label>
//               <div className="relative">
//                 <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   type="tel"
//                   name="phone"
//                   required
//                   placeholder="+1 (555) 000-0000"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-800"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Secure Profile Password Column */}
//           <div className="space-y-1">
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Secure Profile Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//               <input
//                 type="password"
//                 name="password"
//                 required
//                 placeholder="••••••••"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-800"
//               />
//             </div>
//           </div>

//           {/* Master Form Execution Action Button */}
//           <button
//             type="submit"
//             className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-lg shadow-indigo-100 transition-all transform active:scale-[0.98] mt-2"
//           >
//             {isLogin ? 'Sign In' : 'Register Profile Core'}
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Phone, Shield } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000';

export default function Auth({ onLoginSuccess }) {
  const navigate = useNavigate();

  // --- Student State ---
  const [isStudentLogin, setIsStudentLogin] = useState(true);
  const [studentData, setStudentData] = useState({ fullname: '', email: '', phone: '', password: '' });
  const [studentMsg, setStudentMsg] = useState({ text: '', type: '' });

  // --- Admin State ---
  const [adminData, setAdminData] = useState({ email: '', password: '' });
  const [adminMsg, setAdminMsg] = useState({ text: '', type: '' });

  // --- Student Handlers ---
  const handleStudentChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const handleStudentTabSwitch = (loginState) => {
    setIsStudentLogin(loginState);
    setStudentMsg({ text: '', type: '' });
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setStudentMsg({ text: '', type: '' });

    const endpoint = isStudentLogin ? '/api/auth/login' : '/api/auth/register';
    try {
      const payload = isStudentLogin 
        ? { email: studentData.email, password: studentData.password }
        : studentData;

      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Operation execution failure');

      if (isStudentLogin) {
        // CRITICAL ENFORCEMENT: Block Administrative profiles using Student route
        if (data.role === 'admin') {
          throw new Error('Access Denied: Administrative accounts must log in via the Admin portal.');
        }

        setStudentMsg({ text: 'Student login successful! Syncing metrics...', type: 'success' });
        localStorage.setItem('erp_user', JSON.stringify(data));
        if (onLoginSuccess) onLoginSuccess(data);
        setStudentData({ fullname: '', email: '', phone: '', password: '' });
        navigate('/student');
      } else {
        setStudentMsg({ text: 'Registration successful! Please sign in.', type: 'success' });
        setIsStudentLogin(true);
      }
    } catch (error) {
      setStudentMsg({ text: error.message || 'Unable to connect to operational pipeline.', type: 'error' });
    }
  };

  // --- Admin Handlers ---
  const handleAdminChange = (e) => {
    setAdminData({ ...adminData, [e.target.name]: e.target.value });
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setAdminMsg({ text: '', type: '' });

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adminData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Operation execution failure');

      // CRITICAL ENFORCEMENT: Block Standard Student profiles using Admin portal route
      if (data.role !== 'admin') {
        throw new Error('Access Denied: Student accounts must log in via the Student portal.');
      }

      setAdminMsg({ text: 'Admin identity verified. Granting core access...', type: 'success' });
      localStorage.setItem('erp_user', JSON.stringify(data));
      if (onLoginSuccess) onLoginSuccess(data);
      setAdminData({ email: '', password: '' });
      navigate('/admin');
    } catch (error) {
      setAdminMsg({ text: error.message || 'Unable to connect to administration pipeline.', type: 'error' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 bg-opacity-40 backdrop-blur-sm p-4 lg:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        
        {/* ================= STUDENT PORTAL CARD ================= */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col justify-between">
          <div>
            {/* Tab Selection Headers */}
            <div className="flex border-b border-slate-100 bg-slate-50/50">
              <button
                type="button"
                className={`flex-1 py-4 text-center font-semibold transition-all text-sm ${
                  isStudentLogin ? 'text-indigo-600 border-b-2 border-indigo-600 bg-white' : 'text-slate-400 hover:text-slate-600'
                }`}
                onClick={() => handleStudentTabSwitch(true)}
              >
                Student Sign In
              </button>
              <button
                type="button"
                className={`flex-1 py-4 text-center font-semibold transition-all text-sm ${
                  !isStudentLogin ? 'text-indigo-600 border-b-2 border-indigo-600 bg-white' : 'text-slate-400 hover:text-slate-600'
                }`}
                onClick={() => handleStudentTabSwitch(false)}
              >
                Create Student Profile
              </button>
            </div>

            {/* Student Form Entry */}
            <form onSubmit={handleStudentSubmit} className="p-6 space-y-4">
              {studentMsg.text && (
                <div className={`p-3 rounded-lg text-sm font-medium border ${
                  studentMsg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
                }`}>
                  {studentMsg.text}
                </div>
              )}

              {!isStudentLogin && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="fullname"
                      required
                      placeholder="John Doe"
                      value={studentData.fullname}
                      onChange={handleStudentChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Institutional Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="student@university.edu"
                    value={studentData.email}
                    onChange={handleStudentChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              {!isStudentLogin && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Phone Connection Pipeline</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={studentData.phone}
                      onChange={handleStudentChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Secure Profile Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    value={studentData.password}
                    onChange={handleStudentChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-lg shadow-indigo-100 transition-all transform active:scale-[0.98] mt-4"
              >
                {isStudentLogin ? 'Sign In Student Account' : 'Register Profile Core'}
              </button>
            </form>
          </div>
        </div>

        {/* ================= ADMIN PORTAL CARD ================= */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col justify-between">
          <div>
            {/* Identity Banner */}
            <div className="flex items-center justify-center space-x-2 py-4 border-b border-slate-100 bg-slate-900 text-slate-100">
              <Shield className="h-5 w-5 text-emerald-400" />
              <span className="font-semibold text-sm tracking-wide uppercase">Administrative Management Portal</span>
            </div>

            {/* Admin Form Entry */}
            <form onSubmit={handleAdminSubmit} className="p-6 space-y-4">
              {adminMsg.text && (
                <div className={`p-3 rounded-lg text-sm font-medium border ${
                  adminMsg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
                }`}>
                  {adminMsg.text}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Administrative Master Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="admin@university.edu"
                    value={adminData.email}
                    onChange={handleAdminChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-800 focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Root Control Access Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    value={adminData.password}
                    onChange={handleAdminChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-800 focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl shadow-lg shadow-slate-200 transition-all transform active:scale-[0.98] mt-4"
              >
                Authenticate Administration Access
              </button>
            </form>
          </div>
          
          {/* Admin Notice Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-400">
            Authorized Personnel Access Point. Connection logs monitored.
          </div>
        </div>

      </div>
    </div>
  );
}