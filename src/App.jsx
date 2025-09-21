
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from "./components/ui/button"
import { Card, CardContent } from "./components/ui/card"
import { Textarea } from "./components/ui/textarea"
import { Mic, Volume2, Loader2, AlarmClock, CheckCircle, Download, Home, FileText, User } from "lucide-react"

const translations = {
  zh: {
    title: "AI 英语伴读小程序",
    subtitle: "让孩子爱上跟读 · 每日打卡抗遗忘",
    todayTask: "📖 今日跟读",
    play: "播放原音",
    recording: "开始录音",
    recordingNow: "录音中...",
    score: "本次评分",
    feedback: "AI反馈",
    reminder: "抗遗忘提醒：你有一条前日任务待复习！点击“下一条任务”复习它。",
    next: "下一条任务",
    recordTitle: "📊 我的打卡记录",
    noRecord: "还没有任何记录",
    share: "分享我的本周进度",
    export: "导出打卡报告",
    lang: "English",
    nav: ["跟读", "记录", "我的"]
  },
  en: {
    title: "AI English Reader",
    subtitle: "Make reading fun & build daily memory",
    todayTask: "📖 Today's Task",
    play: "Play Audio",
    recording: "Start Recording",
    recordingNow: "Recording...",
    score: "Your Score",
    feedback: "AI Feedback",
    reminder: "Spaced Repetition: You have a task to review from yesterday.",
    next: "Next Task",
    recordTitle: "📊 My Reading Record",
    noRecord: "No records yet",
    share: "Share my weekly progress",
    export: "Export Report",
    lang: "中文",
    nav: ["Reader", "Record", "Profile"]
  }
}

export default function ReaderApp() {
  const [lang, setLang] = useState('zh')
  const t = translations[lang]
  const [tab, setTab] = useState('reader')
  const [text, setText] = useState("Hello, I am an elephant.")
  const [recording, setRecording] = useState(false)
  const [score, setScore] = useState(null)
  const [reminderShown, setReminderShown] = useState(false)

  // Load enhanced vocabulary list from the JSON file (different grades)
  const vocab = require('./vocab.json')
  const [currentGrade, setCurrentGrade] = useState("grade_1")
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0)

  const currentWords = vocab[currentGrade].words
  const currentWord = currentWords[currentTaskIndex]

  // Function to play pronunciation using TTS
  const playWordPronunciation = (word) => {
    const audio = new Audio(`https://translate.google.com/translate_tts?ie=UTF-8&q=${word}&tl=en&client=tw-ob`);
    audio.onerror = (e) => { 
      alert("Sorry, could not load audio. Please try again."); 
    };
    audio.play();
  };

  useEffect(() => {
    const reminderTimer = setTimeout(() => setReminderShown(true), 5000)
    return () => clearTimeout(reminderTimer)
  }, [currentTaskIndex])

  const handleRecord = () => {
    setRecording(true)
    setTimeout(() => {
      setRecording(false)
      const simulatedScore = Math.floor(Math.random() * 40) + 60
      setScore(simulatedScore)
    }, 3000)
  }

  return (
    <motion.div className="min-h-screen bg-gradient-to-b from-indigo-600 to-indigo-300 text-white flex flex-col">
      <header className="bg-indigo-700 py-4 shadow-md flex justify-between items-center px-4">
        <div className="flex items-center gap-3">
          <img src="https://raw.githubusercontent.com/github/explore/38db0f2a3f252a23d0ab10a0e431db0d4348c3f4/topics/react/react.png" alt="logo" className="h-10 w-10 rounded-full bg-white" />
          <div>
            <h1 className="text-2xl font-bold leading-none">{t.title}</h1>
            <p className="text-xs text-indigo-100">{t.subtitle}</p>
          </div>
        </div>
      </header>

      <main className="p-4 flex-1 max-w-xl mx-auto w-full">
        <motion.div className="grid gap-6">
          <Card className="bg-white text-gray-900">
            <CardContent className="grid gap-4 py-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-indigo-700">{t.todayTask}</span>
                <Button variant="ghost" size="sm" onClick={() => playWordPronunciation(currentWord.word)}><Volume2 className="w-4 h-4 mr-1" /> {t.play}</Button>
              </div>
              <Textarea value={currentWord.word} rows={2} className="text-base" />
              <Button onClick={handleRecord} disabled={recording} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                {recording ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />{t.recordingNow}</> : <><Mic className="w-4 h-4 mr-2" />{t.recording}</>}
              </Button>
              {score !== null && (<div className="p-3 bg-indigo-50 border rounded text-sm text-indigo-700">{t.score}：<span className="font-bold">{score}</span></div>)}
              {reminderShown && (<div className="p-3 bg-yellow-50 border rounded text-sm text-yellow-800 flex items-center gap-2"><AlarmClock className="w-4 h-4" /> {t.reminder}</div>)}
              <Button onClick={() => setCurrentTaskIndex(i => Math.min(i + 1, currentWords.length - 1))} variant="secondary" className="w-fit bg-indigo-100 text-indigo-800 hover:bg-indigo-200">{t.next}</Button>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <nav className="bg-indigo-100 text-indigo-700 flex justify-around py-2 border-t">
        <button onClick={() => setTab('reader')} className={`flex flex-col items-center text-xs ${tab==='reader'?'font-bold':''}`}><Home className="w-5 h-5 mb-1"/>{t.nav[0]}</button>
        <button onClick={() => setTab('record')} className={`flex flex-col items-center text-xs ${tab==='record'?'font-bold':''}`}><FileText className="w-5 h-5 mb-1"/>{t.nav[1]}</button>
        <button onClick={() => setTab('profile')} className={`flex flex-col items-center text-xs ${tab==='profile'?'font-bold':''}`}><User className="w-5 h-5 mb-1"/>{t.nav[2]}</button>
      </nav>
    </motion.div>
  )
}
