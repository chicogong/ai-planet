"use client";

import React, { useState } from "react";
import { Sparkles, Wand2, RefreshCcw, SendHorizonal, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  {
    id: "role",
    label: "身份 (你是谁？)",
    color: "bg-purple-100 text-purple-700 border-purple-200",
    activeColor: "bg-purple-500 text-white shadow-purple-500/30",
    options: ["宇航员", "魔法师", "小恐龙", "机器人"]
  },
  {
    id: "task",
    label: "任务 (你要做什么？)",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    activeColor: "bg-blue-500 text-white shadow-blue-500/30",
    options: ["画一幅画", "写一首儿歌", "讲一个睡前故事", "出三个数学题"]
  },
  {
    id: "condition",
    label: "条件 (有什么特别要求？)",
    color: "bg-amber-100 text-amber-700 border-amber-200",
    activeColor: "bg-amber-500 text-white shadow-amber-500/30",
    options: ["只有 10 个字", "必须包含彩虹", "用搞笑的语气", "适合 5 岁孩子"]
  }
];

// 预制的生成结果，避免真实请求大模型
const MOCK_RESULTS: Record<string, string> = {
  "宇航员-画一幅画-必须包含彩虹": "🎨 (由于是受限的离线安全沙盒，这里展示一张预生成的图片：穿着宇航服的小熊正坐在一道巨大的彩虹上弹吉他。)",
  "魔法师-讲一个睡前故事-用搞笑的语气": "🧙‍♂️ 咳咳！听好了！从前有个扫帚，它非常怕高，每次飞起来都会尖叫：“哎呀妈呀，太高啦！”结果有一天，它不小心飞到了一只正在打呼噜的火龙鼻子上，直接被吹到了外太空！",
  "小恐龙-出三个数学题-适合 5 岁孩子": "🦖 吼！我是一只聪明的霸王龙！考考你：\n1. 我左手有 2 个苹果，右手有 1 个苹果，一共几个？\n2. 前面跑过去 3 只三角龙，又跑过去 2 只，一共几只？\n3. 我一口吃掉 5 个甜甜圈，肚子里现在有几个甜甜圈？",
};

export function PromptBuilder() {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSelect = (categoryId: string, option: string) => {
    setSelections(prev => ({ ...prev, [categoryId]: option }));
    setResult(null); // Clear previous result when changing prompt
  };

  const allSelected = CATEGORIES.every(c => selections[c.id]);

  const generate = () => {
    if (!allSelected) return;
    setIsGenerating(true);
    
    // Simulate network delay
    setTimeout(() => {
      setIsGenerating(false);
      const key = `${selections["role"]}-${selections["task"]}-${selections["condition"]}`;
      
      // Look up mock result, or fallback to a generic response
      if (MOCK_RESULTS[key]) {
        setResult(MOCK_RESULTS[key]);
      } else {
        setResult(`✨ (通用安全回复)：好的！我作为一名【${selections["role"]}】，现在为你【${selections["task"]}】，并且严格遵守【${selections["condition"]}】的要求。\n\n(提示：尝试组合 宇航员+画一幅画+必须包含彩虹，看看会有什么奇妙结果！`);
      }
    }, 1500);
  };

  const reset = () => {
    setSelections({});
    setResult(null);
  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-3xl p-8 flex flex-col xl:flex-row gap-8 items-start">
      
      {/* Left: Builder Panel */}
      <div className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-4">
          <div className="w-10 h-10 bg-amber-100 text-amber-500 rounded-xl flex items-center justify-center">
            <Wand2 size={24} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800">咒语拼装台</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">
              教你用“结构化模块”清晰地向 AI 下达指令，避免自由输入的风险。
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {CATEGORIES.map(category => (
            <div key={category.id}>
              <h4 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-widest">{category.label}</h4>
              <div className="flex flex-wrap gap-2">
                {category.options.map(opt => {
                  const isActive = selections[category.id] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelect(category.id, opt)}
                      className={`px-4 py-2 rounded-xl font-bold text-sm transition-all border ${
                        isActive 
                          ? category.activeColor 
                          : `bg-white text-slate-600 hover:scale-105 border-slate-200 hover:border-slate-300`
                      }`}
                    >
                      {isActive && <Check size={14} className="inline mr-1.5" />}
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex items-center gap-4">
          <button
            disabled={!allSelected || isGenerating}
            onClick={generate}
            className={`flex-1 py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 transition-all ${
              allSelected 
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95" 
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            {isGenerating ? <Loader2 className="animate-spin" /> : <SendHorizonal />}
            {isGenerating ? "施放魔法中..." : "施放咒语！"}
          </button>
          <button 
            onClick={reset}
            className="w-14 h-14 bg-white border-2 border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl flex items-center justify-center transition-colors"
          >
            <RefreshCcw size={20} />
          </button>
        </div>
      </div>

      {/* Right: Output Panel */}
      <div className="w-full xl:w-96 flex flex-col gap-4">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Sparkles size={16} /> AI 魔法显影池
        </h4>
        
        <div className="w-full h-64 xl:h-[420px] bg-slate-800 rounded-2xl p-6 shadow-inner relative overflow-hidden flex flex-col border-4 border-slate-900">
          {/* Editor-like header */}
          <div className="absolute top-0 inset-x-0 h-8 bg-slate-900/50 flex items-center px-4 gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          </div>
          
          <div className="flex-1 mt-6 text-slate-300 font-mono text-sm overflow-y-auto whitespace-pre-wrap leading-relaxed">
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-slate-500 gap-4"
                >
                  <Loader2 size={32} className="animate-spin text-amber-500" />
                  <p>AI 正在解码你的咒语结构...</p>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {result}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-slate-600 text-center px-4"
                >
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 border border-slate-700">
                    <Wand2 size={24} className="opacity-50" />
                  </div>
                  <p>在左侧拼装好完整的三段式咒语，点击发射就能看到奇迹！</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
