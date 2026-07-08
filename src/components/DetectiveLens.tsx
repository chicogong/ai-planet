"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, AlertTriangle, RefreshCw, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const SCENARIOS = [
  {
    level: 1,
    title: "天文常识篇",
    text: [
      { id: 1, text: "太阳系有八大行星，", isFake: false },
      { id: 2, text: "它们都围绕着地球旋转。", isFake: true, fact: "行星是围绕太阳旋转的，这是日心说。" },
      { id: 3, text: "其中最大的行星是木星，", isFake: false },
      { id: 4, text: "它是唯一一颗由纯金组成的星球。", isFake: true, fact: "木星是一颗气态巨行星，主要由氢和氦组成。" },
      { id: 5, text: "火星被称为红色星球，", isFake: false },
      { id: 6, text: "因为表面有大量的液态红酒。", isFake: true, fact: "火星因为表面富含氧化铁（铁锈）而呈现红色。" }
    ]
  },
  {
    level: 2,
    title: "动物百科篇",
    text: [
      { id: 1, text: "企鹅生活在南极地区，", isFake: false },
      { id: 2, text: "它们每天都会飞到天空中捕捉候鸟。", isFake: true, fact: "企鹅不会飞，它们的翅膀演化成了鳍状肢，主要用来在水里游泳。" },
      { id: 3, text: "而海洋中最大的动物是蓝鲸，", isFake: false },
      { id: 4, text: "它也是世界上最大的鱼类。", isFake: true, fact: "蓝鲸是哺乳动物，不是鱼类。" },
      { id: 5, text: "长颈鹿有很长的脖子，", isFake: false },
      { id: 6, text: "所以它们睡觉时会把脖子像绳子一样打个结。", isFake: true, fact: "长颈鹿睡觉时通常会把头靠在自己的后腿或背上，不可能打结。" }
    ]
  },
  {
    level: 3,
    title: "历史大乱炖篇",
    text: [
      { id: 1, text: "在很久以前的地球上，", isFake: false },
      { id: 2, text: "恐龙和原始人每天在一起踢足球。", isFake: true, fact: "恐龙早在6500万年前就灭绝了，而早期人类直到几百万年前才出现，他们从未相遇。" },
      { id: 3, text: "为了纪念伟大的友谊，", isFake: false },
      { id: 4, text: "霸王龙帮忙建造了埃及金字塔。", isFake: true, fact: "金字塔是古埃及人建造的，不是恐龙！" }
    ]
  }
];

export function DetectiveLens() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [foundFakes, setFoundFakes] = useState<number[]>([]);
  const [clickedTrues, setClickedTrues] = useState<number[]>([]);
  const [isLensActive, setIsLensActive] = useState(false);

  const scenario = SCENARIOS[currentLevel];
  const totalFakes = scenario.text.filter(t => t.isFake).length;
  const isComplete = foundFakes.length === totalFakes;
  const isGameBeaten = isComplete && currentLevel === SCENARIOS.length - 1;

  const handleWordClick = (item: typeof scenario.text[0]) => {
    if (!isLensActive || isComplete) return;
    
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

  const nextLevel = () => {
    if (currentLevel < SCENARIOS.length - 1) {
      setCurrentLevel(prev => prev + 1);
      setFoundFakes([]);
      setClickedTrues([]);
      setIsLensActive(false);
    }
  };

  const reset = () => {
    setCurrentLevel(0);
    setFoundFakes([]);
    setClickedTrues([]);
    setIsLensActive(false);
  };

  return (
    <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col items-center min-h-[450px]">
      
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
          <span className="text-sm font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
            关卡 {currentLevel + 1}：{scenario.title}
          </span>
        </div>
        <div className="flex items-center gap-2 font-bold text-slate-600">
          发现幻觉：<span className="text-blue-600 text-xl">{foundFakes.length} / {totalFakes}</span>
        </div>
      </div>

      {/* Interactive Text */}
      <div className={`text-left text-lg leading-loose transition-all duration-300 w-full ${isLensActive && !isComplete ? 'cursor-crosshair' : 'cursor-default'}`}>
        {scenario.text.map(item => {
          const isFound = foundFakes.includes(item.id);
          const isWrongGuess = clickedTrues.includes(item.id);
          
          return (
            <span 
              key={item.id}
              onClick={() => handleWordClick(item)}
              className={`inline-block mx-1 rounded-md transition-colors ${
                isLensActive && !isComplete ? "hover:bg-blue-50" : ""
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
          {scenario.text.filter(t => foundFakes.includes(t.id)).map(item => (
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
          className="mt-8 bg-green-50 text-green-700 border border-green-200 rounded-2xl p-6 w-full flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg">{isGameBeaten ? "恭喜你！侦探通关！" : "干得漂亮！本关幻觉已清除。"}</h4>
              <p className="text-sm font-medium text-green-600 opacity-90 mt-1">
                {isGameBeaten ? "你已经掌握了识别AI幻觉的技巧！" : "使用我们的“常识”来做最后的裁判。准备好进入下一关了吗？"}
              </p>
            </div>
          </div>
          {isGameBeaten ? (
            <button 
              onClick={reset}
              className="px-6 py-3 bg-white text-green-700 font-bold rounded-xl shadow-sm border border-green-100 hover:bg-green-100 transition-colors flex items-center gap-2 shrink-0"
            >
              <RefreshCw size={18} /> 重新挑战
            </button>
          ) : (
            <button 
              onClick={nextLevel}
              className="px-6 py-3 bg-green-600 text-white font-bold rounded-xl shadow-md hover:bg-green-700 transition-all flex items-center gap-2 shrink-0"
            >
              下一关 <ArrowRight size={18} />
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
