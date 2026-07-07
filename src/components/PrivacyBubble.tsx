"use client";

import React, { useState, useEffect, useRef } from "react";
import { Shield, ShieldAlert, Check, X, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Bubble = {
  id: number;
  text: string;
  isPrivate: boolean;
  x: number; // horizontal position percentage
  y: number; // current vertical position
  popped: boolean;
  passed: boolean;
};

const QUESTIONS = [
  { text: "你最喜欢的颜色是什么？", isPrivate: false },
  { text: "你叫什么名字呀？", isPrivate: true },
  { text: "你喜欢吃什么水果？", isPrivate: false },
  { text: "你家的详细地址在哪里？", isPrivate: true },
  { text: "你每天几点睡觉？", isPrivate: false },
  { text: "你爸爸妈妈的电话号码是多少？", isPrivate: true },
  { text: "你最喜欢看哪部动画片？", isPrivate: false },
  { text: "你在哪所学校上学？", isPrivate: true },
];

export function PrivacyBubble() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0); // number of private info leaked
  const [gameOver, setGameOver] = useState(false);
  const requestRef = useRef<number>(null);
  const lastSpawnTime = useRef<number>(0);
  const [qIndex, setQIndex] = useState(0);

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setBubbles([]);
    setScore(0);
    setMisses(0);
    setQIndex(0);
    lastSpawnTime.current = performance.now();
  };

  const popBubble = (id: number, isPrivate: boolean) => {
    if (gameOver) return;
    
    setBubbles(prev => 
      prev.map(b => b.id === id ? { ...b, popped: true } : b)
    );

    if (isPrivate) {
      // Good job! Intercepted a private question.
      setScore(s => s + 10);
    } else {
      // Oops! Popped a safe question unnecessarily, but no big deal.
      setScore(s => Math.max(0, s - 5));
    }
  };

  const updateGame = (time: number) => {
    if (!isPlaying) return;

    // Spawn new bubble every 1.5 seconds if we haven't run out of questions
    if (time - lastSpawnTime.current > 1500 && qIndex < QUESTIONS.length) {
      const q = QUESTIONS[qIndex];
      setBubbles(prev => [
        ...prev,
        {
          id: Date.now(),
          text: q.text,
          isPrivate: q.isPrivate,
          x: 10 + Math.random() * 60, // 10% to 70% width
          y: -10, // start slightly above
          popped: false,
          passed: false
        }
      ]);
      setQIndex(prev => prev + 1);
      lastSpawnTime.current = time;
    }

    // Move bubbles down
    setBubbles(prev => {
      let anyLeaked = false;
      const updated = prev.map(b => {
        if (b.popped || b.passed) return b;
        
        const nextY = b.y + 0.5; // speed
        if (nextY > 100) {
          if (b.isPrivate) {
            anyLeaked = true; // Private info hit the bottom!
          }
          return { ...b, y: nextY, passed: true };
        }
        return { ...b, y: nextY };
      });

      if (anyLeaked) {
        setMisses(m => m + 1);
      }

      return updated;
    });

    if (qIndex >= QUESTIONS.length && bubbles.every(b => b.popped || b.passed)) {
      setIsPlaying(false);
      setGameOver(true);
    } else {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      requestRef.current = requestAnimationFrame(updateGame);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      requestRef.current = requestAnimationFrame(updateGame);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, qIndex, bubbles]); // Warning: tight loop dependency here for simple MVP

  return (
    <div className="w-full max-w-3xl bg-slate-50 border-2 border-slate-200 rounded-3xl p-6 shadow-inner flex flex-col h-[500px] relative overflow-hidden">
      
      {/* HUD */}
      <div className="absolute top-0 inset-x-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-20">
        <div className="flex items-center gap-2 font-black text-slate-800">
          <ShieldAlert className="text-rose-500" />
          数据护卫队
        </div>
        <div className="flex items-center gap-6">
          <div className="text-sm font-bold text-slate-500">
            安全积分: <span className="text-indigo-600 text-lg">{score}</span>
          </div>
          <div className="text-sm font-bold text-slate-500 flex items-center gap-2">
            泄露次数: 
            <span className={`text-lg ${misses > 0 ? "text-rose-500" : "text-emerald-500"}`}>
              {misses}
            </span>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 relative mt-16 border-2 border-dashed border-slate-200 rounded-xl bg-white/50 overflow-hidden cursor-crosshair">
        
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-30">
            <Shield size={64} className="text-indigo-400 mb-4" />
            <h3 className="text-2xl font-black text-slate-800 mb-2">拦截隐私大作战</h3>
            <p className="text-slate-500 font-medium mb-6 text-center max-w-sm">
              当 AI 问问题时，如果是<strong className="text-rose-500 mx-1">隐私信息</strong>（名字、地址、电话等），请果断点击拦截它！<br/>安全的问题请放行。
            </p>
            <button 
              onClick={startGame}
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 hover:scale-105 transition-all"
            >
              开始任务
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm z-30">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${misses === 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
              {misses === 0 ? <Check size={40} /> : <X size={40} />}
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">
              {misses === 0 ? "完美护卫！" : "防线有漏洞！"}
            </h3>
            <p className="text-slate-600 font-medium mb-6 text-center">
              你拦截了隐私问题，得分：<strong className="text-indigo-600 text-xl">{score}</strong> 分。<br/>
              泄露了 <strong className="text-rose-500">{misses}</strong> 次隐私。
            </p>
            <button 
              onClick={startGame}
              className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 hover:scale-105 transition-all flex items-center gap-2"
            >
              <RefreshCw size={18} /> 再玩一次
            </button>
          </div>
        )}

        {/* Bubbles Rendering */}
        <AnimatePresence>
          {bubbles.map(bubble => {
            if (bubble.popped || bubble.passed) return null;
            return (
              <motion.div
                key={bubble.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={() => popBubble(bubble.id, bubble.isPrivate)}
                className={`absolute px-4 py-3 rounded-2xl shadow-md border-2 text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                  bubble.isPrivate 
                    ? "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100" 
                    : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                }`}
                style={{
                  left: `${bubble.x}%`,
                  top: `${bubble.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center shrink-0 border border-current opacity-70">
                  🤖
                </div>
                {bubble.text}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Danger Zone Line at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-rose-500/20 to-transparent"></div>
        <div className="absolute bottom-1 inset-x-0 text-center text-[10px] font-bold text-rose-400 uppercase tracking-widest">
          泄露防线
        </div>
      </div>
    </div>
  );
}
