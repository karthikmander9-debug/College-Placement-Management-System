"use client";

import { User, Lock, Database, Bell, Shield, Key } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Platform Settings</h1>
          <p className="text-slate-400">Manage your profile, security preferences, and database configurations.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Settings Navigation Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-2">
          <button 
            onClick={() => setActiveTab("profile")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "profile" 
                ? "bg-blue-600/10 text-blue-400 border border-blue-500/30" 
                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <User size={18} />
            <span className="font-medium text-sm">Account Profile</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("security")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "security" 
                ? "bg-blue-600/10 text-blue-400 border border-blue-500/30" 
                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Lock size={18} />
            <span className="font-medium text-sm">Security & Password</span>
          </button>

          <button 
            onClick={() => setActiveTab("database")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "database" 
                ? "bg-blue-600/10 text-blue-400 border border-blue-500/30" 
                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Database size={18} />
            <span className="font-medium text-sm">Database Sync</span>
          </button>

          <button 
            onClick={() => setActiveTab("notifications")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "notifications" 
                ? "bg-blue-600/10 text-blue-400 border border-blue-500/30" 
                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Bell size={18} />
            <span className="font-medium text-sm">Notifications</span>
          </button>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 glass-panel p-8 rounded-2xl border border-white/10 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>

          {activeTab === "profile" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <h2 className="text-xl font-bold text-white border-b border-slate-700/50 pb-4 mb-6">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-violet-500 p-1">
                  <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center border-4 border-slate-900 overflow-hidden">
                    <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="Profile" />
                  </div>
                </div>
                <div>
                  <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    Upload New Avatar
                  </button>
                  <p className="text-slate-400 text-xs mt-2">JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Full Name</label>
                  <input type="text" defaultValue="Admin User" className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <input type="email" defaultValue="admin@college.edu" className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Role</label>
                  <input type="text" defaultValue="System Administrator" disabled className="w-full bg-slate-800/30 border border-slate-800 text-slate-500 rounded-xl px-4 py-2.5 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Phone Number</label>
                  <input type="tel" defaultValue="+91 9876543210" className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700/50 mt-8 flex justify-end">
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "database" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <h2 className="text-xl font-bold text-white border-b border-slate-700/50 pb-4 mb-6 flex items-center gap-2">
                <Database className="text-blue-400" size={24} />
                Database Configuration
              </h2>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6 flex items-start gap-3">
                <Shield className="text-blue-400 shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-blue-400 font-medium text-sm">Active Connection</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Your application is currently connected to the local MySQL instance (`college_placement`). All CRUD operations are hitting the real database.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Host URL</label>
                  <input type="text" defaultValue="localhost" disabled className="w-full bg-slate-800/30 border border-slate-800 text-slate-500 rounded-xl px-4 py-2.5 cursor-not-allowed font-mono text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Database Name</label>
                  <input type="text" defaultValue="college_placement" disabled className="w-full bg-slate-800/30 border border-slate-800 text-slate-500 rounded-xl px-4 py-2.5 cursor-not-allowed font-mono text-sm" />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700/50 mt-8">
                <h3 className="text-white font-medium mb-4">Danger Zone</h3>
                <div className="flex gap-4">
                  <button className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded-xl font-medium transition-colors text-sm">
                    Re-Sync Schema
                  </button>
                  <button className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-xl font-medium transition-colors text-sm">
                    Purge All Data
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6 animate-in fade-in duration-500">
               <h2 className="text-xl font-bold text-white border-b border-slate-700/50 pb-4 mb-6">Security Settings</h2>
               <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full md:w-1/2 bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full md:w-1/2 bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 transition-colors" />
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)] mt-4">
                    Update Password
                  </button>
               </div>
            </div>
          )}
          
          {activeTab === "notifications" && (
            <div className="space-y-6 animate-in fade-in duration-500">
               <h2 className="text-xl font-bold text-white border-b border-slate-700/50 pb-4 mb-6">Notification Preferences</h2>
               <p className="text-slate-400 text-sm">Email notification triggers are currently disabled in local development mode.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
