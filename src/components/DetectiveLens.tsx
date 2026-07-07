"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

// 预制剧情：太阳系科普（包含事实错误）
const SCENARIO_TEXT = [
  { id: 1, text: "太阳系有八大行星，", isFake: false },
  { id: 2, text: "它们都围绕着地球旋转。", isFake: true, fact: "行星是围绕太阳旋转的，这是日心说。" },
  { id: 3, text: "其中最大的行星是木星，", isFake: false },
  { id: 4, text: "它是唯一一颗由纯金组成的星球。", isFake: true, fact: "木星是一颗气态巨行星，主要由氢和氦组成。" },
  { id: 5, text: "火星被称为红色星球，", isFake: false },
  { id: 6, text: "因为表面有大量的液态红酒。", isFake: true, fact: "火星因为表面富含氧化铁（铁锈）而呈现红色。" }
];

export function DetectiveLens() {
  const [foundFakes, setFoundFakes] = useState<number[]>([]);
  const [clickedTrues, setClickedTrues] = useState<number[]>([]);
  const [isLensActive, setIsLensActive] = useState(false);

  const totalFakes = SCENARIO_TEXT.filter(t => t.isFake).length;
  const isComplete = foundFakes.length === totalFakes;

  const handleWordClick = (item: typeof SCENARIO_TEXT[0]) => {
    if (!isLensActive) return;
    
    if (item.isFake) {
      if (!foundFakes.includes(item.id)) {
        setFoundFakes([...foundFakes, item.id]);
      }
    } else {
      if (!clickedTrues.includes(item.id)) {
        setClickedTrues([...clickedTrues, item.id]);
        setTimeout(() => {
          setClickedTrues(prev => prev.filter(id => id !== item.id));
        }, 1500);
      }
    }
  };

  const reset = () => {
    setFoundFakes([]);
    setClickedTrues([]);
    setIsLensActive(false);
  };

  return (
    <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col items-center">
      
      {/* HUD (Heads up display) */}
      <div className="w-full flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsLensActive(!isLensActive)}
            className={`px-5 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all ${
              isLensActive 
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            <Search size={18} />
            {isLensActive ? "真相放大镜：已开启" : "点击开启放大镜"}
          </button>
        </div>
        <div className="flex items-center gap-2 font-bold text-slate-600">
          发现幻觉：<span className="text-blue-600 text-xl">{foundFakes.length} / {totalFakes}</span>
        </div>
      </div>

      {/* Interactive Text */}
      <div className={`text-left text-lg leading-loose transition-all duration-300 ${isLensActive ? 'cursor-crosshair' : 'cursor-default'}`}>
        {SCENARIO_TEXT.map(item => {
          const isFound = foundFakes.includes(item.id);
          const isWrongGuess = clickedTrues.includes(item.id);
          
          return (
            <span 
              key={item.id}
              onClick={() => handleWordClick(item)}
              className={`inline-block mx-1 rounded-md transition-colors ${
                isLensActive ? "hover:bg-blue-50" : ""
              } ${
                isFound ? "bg-rose-100 text-rose-700 line-through decoration-rose-400 decoration-2" : ""
              } ${
                isWrongGuess ? "bg-amber-100 text-amber-700 animate-shake" : ""
              }`}
            >
              {item.text}
            </span>
          );
        })}
      </div>

      {/* Fact Cards for Found Fakes */}
      {foundFakes.length > 0 && (
        <div className="w-full mt-8 flex flex-col gap-3">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest text-left">百科图鉴档案核对</h4>
          {SCENARIO_TEXT.filter(t => foundFakes.includes(t.id)).map(item => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={item.id} 
              className="bg-rose-50 border border-rose-100 rounded-xl p-4 flex gap-4 text-left"
            >
              <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-rose-900 font-bold mb-1">假事实：&quot;{item.text}&quot;</p>
                <p className="text-rose-600 text-sm">✅ 真相：{item.fact}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Completion State */}
      {isComplete && (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-8 bg-green-50 text-green-700 border border-green-200 rounded-2xl p-6 w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg">太棒了！AI 幻觉被你全部抓住了！</h4>
              <p className="text-sm font-medium text-green-600 opacity-90 mt-1">
                记住，不要完全相信 AI 的答案，使用我们的“常识”来做最后的裁判。
              </p>
            </div>
          </div>
          <button 
            onClick={reset}
            className="px-4 py-2 bg-white text-green-700 font-bold rounded-xl shadow-sm border border-green-100 hover:bg-green-100 transition-colors flex items-center gap-2 shrink-0"
          >
            <RefreshCw size={16} /> 再玩一次
          </button>
        </motion.div>
      )}
    </div>
  );
}
