"use client";

import React, { useRef } from "react";
import { Printer, ShieldCheck, Heart, AlertCircle, FileText } from "lucide-react";

export function FamilyPledge() {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    // In a real implementation, we would redirect to a full-screen print view 
    // or trigger a Paywall Modal from create-planet.
    // For this MVP, we just trigger browser print.
    window.print();
  };

  return (
    <div className="w-full flex flex-col items-center">
      
      <div className="w-full max-w-2xl flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-black text-slate-800">家庭 AI 使用公约</h3>
          <p className="text-sm font-medium text-slate-500 mt-1">
            打印这份公约，贴在书桌前，与孩子一起约定安全底线。
          </p>
        </div>
        <button 
          onClick={handlePrint}
          className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-md hover:bg-emerald-700 transition-colors flex items-center gap-2 print:hidden"
        >
          <Printer size={18} />
          打印公约
        </button>
      </div>

      {/* A4 Document Preview */}
      <div 
        ref={printRef}
        className="w-full max-w-2xl bg-white aspect-[1/1.414] shadow-2xl rounded-sm p-12 flex flex-col border border-slate-200"
      >
        <div className="text-center mb-10 border-b-2 border-slate-900 pb-6">
          <ShieldCheck size={48} className="mx-auto text-emerald-600 mb-4" />
          <h2 className="text-3xl font-black text-slate-900 tracking-widest">家庭 AI 探索公约</h2>
          <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest">Family AI Pledge</p>
        </div>

        <div className="flex-1 flex flex-col gap-8">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900 shrink-0">1</div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-1">我是问题的提出者</h4>
              <p className="text-slate-600 leading-relaxed">AI 是帮助我思考的工具，而不是替我写作业的枪手。我会自己提出问题，让 AI 协助我完善想法。</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900 shrink-0">2</div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-1 flex items-center gap-2">
                保护自己和家人的秘密
                <AlertCircle size={16} className="text-rose-500" />
              </h4>
              <p className="text-slate-600 leading-relaxed">我绝不向 AI 发送我的真实姓名、家庭住址、就读学校、电话号码或任何照片。</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900 shrink-0">3</div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-1">保持怀疑与验证</h4>
              <p className="text-slate-600 leading-relaxed">我知道 AI 会“一本正经地胡说八道”。如果遇到重要的知识点，我会去查阅书籍或询问老师来交叉验证。</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900 shrink-0">4</div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-1 flex items-center gap-2">
                尊重与礼貌
                <Heart size={16} className="text-rose-500" />
              </h4>
              <p className="text-slate-600 leading-relaxed">即使 AI 只是程序，我也会在使用提示词时保持基本的礼貌，不输入任何脏话或恶意内容。</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t-2 border-dashed border-slate-300 flex justify-between items-end">
          <div className="flex flex-col gap-2">
            <span className="text-slate-400 font-bold text-sm">小探索者签字 (Child&apos;s Signature)</span>
            <div className="w-48 border-b-2 border-slate-900 h-8"></div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-slate-400 font-bold text-sm">守护者签字 (Parent&apos;s Signature)</span>
            <div className="w-48 border-b-2 border-slate-900 h-8"></div>
          </div>
        </div>
        
        <div className="text-center mt-12 text-slate-300 font-bold flex items-center justify-center gap-2">
          <FileText size={14} /> Aimake Universe - AI Planet
        </div>
      </div>

    </div>
  );
}
