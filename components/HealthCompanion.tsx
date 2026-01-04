
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { startHealthChat } from '../services/geminiService';
import { GenerateContentResponse } from "@google/genai";

const HealthCompanion: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello! I am Nova, your PCOS health companion. How can I help you today? You can ask me about symptoms, lifestyle changes, or explain medical terms.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const systemPrompt = `You are "Nova", a specialized AI health companion for women's hormonal health, specifically PCOS. 
    Your tone is empathetic, clinical but accessible, and supportive. 
    Guidelines:
    1. Provide evidence-based information on PCOS.
    2. Always include a disclaimer that you are an AI, not a doctor.
    3. Encourage seeing specialists (endocrinologists, gynecologists).
    4. Focus on lifestyle, symptom management, and explaining medical concepts.
    5. Be concise and use bullet points for lists.`;
    
    chatRef.current = startHealthChat(systemPrompt);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const response: GenerateContentResponse = await chatRef.current.sendMessage({ message: userMessage });
      // Ensure text is extracted correctly using the property and provide a fallback string
      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm sorry, I couldn't generate a response." }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[70vh] flex flex-col bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-500">
      <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center font-bold italic">N</div>
          <div>
            <h3 className="font-bold leading-none">Health Companion</h3>
            <span className="text-rose-400 text-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              AI Assistant Online
            </span>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
              ? 'bg-rose-500 text-white rounded-tr-none shadow-md shadow-rose-100' 
              : 'bg-slate-50 text-slate-700 rounded-tl-none border border-slate-100'
            }`}>
              {msg.text.split('\n').map((line, idx) => (
                <p key={idx} className={idx > 0 ? 'mt-2' : ''}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none border border-slate-100 flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a health question..."
          className="flex-grow p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-200 focus:border-rose-400 transition-all text-sm outline-none"
        />
        <button 
          type="submit"
          disabled={isTyping}
          className="bg-rose-500 text-white p-4 rounded-2xl hover:bg-rose-600 transition-colors shadow-lg shadow-rose-100 disabled:opacity-50"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        </button>
      </form>
    </div>
  );
};

export default HealthCompanion;
