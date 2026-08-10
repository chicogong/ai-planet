"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShieldAlert, Sparkles, BookOpen, Home } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DetectiveLens } from "@/components/DetectiveLens";
import { PrivacyBubble } from "@/components/PrivacyBubble";
import { PromptBuilder } from "@/components/PromptBuilder";
import { FamilyPledge } from "@/components/FamilyPledge";

import { BackpackWidget } from "@/components/BackpackWidget";

export default function AiPlanetHome() {
  const [activeTab, setActiveTab] = useState("detective");

  return (
    <main className="min-h-screen w-full bg-slate-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="min-h-16 bg-white border-b border-slate-200 flex flex-col gap-4 px-4 py-4 shadow-sm relative z-20 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-3">
        <Link href="/" aria-label="AI Planet 首页" className="flex min-h-11 items-center gap-3 rounded-xl transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-indigo-500">
          <Image src="/brand/aimake-symbol.png" alt="" width={40} height={40} className="h-10 w-10 shrink-0 object-contain" priority />
          <h1 className="font-black text-slate-800 text-lg tracking-tight sm:text-xl">AI Planet <span className="block text-slate-400 font-medium text-[10px] sm:text-xs">AI 素养安全沙盒 · Aimake</span></h1>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <BackpackWidget />
          <a href="https://aimake.cc" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-500 transition-colors hover:text-indigo-600 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:w-auto">
            <Home size={16} /> 返回宇宙大厅
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200 pb-12 pt-12 px-4 text-center relative overflow-hidden sm:px-8 sm:pt-16">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-indigo-50/50 to-transparent"></div>
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight relative z-10">
          欢迎来到 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">AI 素养安全沙盒</span>
        </h2>
        <p className="mt-4 text-base text-slate-500 font-medium max-w-2xl mx-auto relative z-10 sm:text-lg">
          在这里，没有不可控的风险。只有 100% 安全的沉浸式剧情任务，带你掌握驾驭 AI 的真正力量。
        </p>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 max-w-6xl mx-auto w-full p-4 flex flex-col gap-6 -mt-6 relative z-10 sm:p-8 sm:gap-8">
        
        {/* Module Navigation Tabs */}
        <div className="flex justify-center">
          <div role="tablist" aria-label="AI 素养任务" className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:inline-grid sm:w-auto lg:flex">
            {[
              { id: "detective", name: "AI 侦探局", icon: Search, color: "text-blue-500", bg: "bg-blue-50" },
              { id: "privacy", name: "数据护卫队", icon: ShieldAlert, color: "text-rose-500", bg: "bg-rose-50" },
              { id: "prompt", name: "咒语训练营", icon: Sparkles, color: "text-amber-500", bg: "bg-amber-50" },
              { id: "rules", name: "师长规则舱", icon: BookOpen, color: "text-emerald-500", bg: "bg-emerald-50" },
            ].map(tab => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 font-bold transition-[color,background-color,box-shadow] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:gap-3 sm:px-6 sm:py-4 ${
                    isActive ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/20' : tab.bg} ${isActive ? 'text-white' : tab.color}`}>
                    <Icon size={16} />
                  </div>
                  <span className="text-sm sm:text-base">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Rendering */}
        <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 p-4 min-h-[500px] flex items-center justify-center relative overflow-hidden sm:p-8 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              {activeTab === "detective" && (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                    <Search size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-2">侦探任务：寻找事实幻觉</h3>
                  <p className="text-slate-500 font-medium max-w-lg mx-auto mb-8">
                    AI 并不是万能的，它有时会一本正经地胡说八道！<br/>你能用真相放大镜找出这段科普文章里的“幻觉事实”吗？
                  </p>
                  
                  <DetectiveLens />
                </div>
              )}
              
              {activeTab === "privacy" && (
                <div className="h-full flex flex-col items-center justify-center w-full">
                  <PrivacyBubble />
                </div>
              )}
              
              {activeTab === "prompt" && (
                <div className="h-full flex flex-col items-center justify-center w-full">
                  <PromptBuilder />
                </div>
              )}
              
              {activeTab === "rules" && (
                <div className="h-full w-full py-8">
                  <FamilyPledge />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
