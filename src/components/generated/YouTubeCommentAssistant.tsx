"use client";

import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Video, Copy, Check, RefreshCw, ArrowLeft, User } from "lucide-react";

// Types
interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  text: string;
  timestamp: string;
  videoTitle: string;
  likes: number;
}
interface Video {
  id: string;
  title: string;
  url: string;
  description: string;
}
interface GeneratedResponse {
  tone: string;
  text: string;
  suggestedVideos: Video[];
}

// Tone options
const TONES = [{
  id: "professional",
  label: "Professional",
  description: "Formal & Polished"
}, {
  id: "friendly",
  label: "Friendly",
  description: "Warm & Approachable"
}, {
  id: "enthusiastic",
  label: "Enthusiastic",
  description: "Energetic & Excited"
}, {
  id: "casual",
  label: "Casual",
  description: "Relaxed & Easy-going"
}, {
  id: "educational",
  label: "Educational",
  description: "Informative & Clear"
}, {
  id: "humorous",
  label: "Humorous",
  description: "Fun & Lighthearted"
}] as any[];

// Mock comments data
const MOCK_COMMENTS: Comment[] = [{
  id: "1",
  author: "Sarah Chen",
  authorAvatar: "SC",
  text: "This tutorial was incredibly helpful! But I'm still confused about how to handle state management when dealing with multiple nested components. Any suggestions?",
  timestamp: "2 hours ago",
  videoTitle: "React Hooks Deep Dive",
  likes: 24
}, {
  id: "2",
  author: "Mike Johnson",
  authorAvatar: "MJ",
  text: "Great video! Could you make a tutorial about TypeScript generics? I've been struggling with that concept.",
  timestamp: "5 hours ago",
  videoTitle: "Advanced TypeScript Patterns",
  likes: 18
}, {
  id: "3",
  author: "Emily Rodriguez",
  authorAvatar: "ER",
  text: "The way you explained responsive design finally made it click for me. Thank you so much!",
  timestamp: "1 day ago",
  videoTitle: "Tailwind CSS Masterclass",
  likes: 42
}, {
  id: "4",
  author: "Alex Kumar",
  authorAvatar: "AK",
  text: "I followed along with this tutorial but I'm getting an error when trying to fetch data from the API. Any idea what might be wrong?",
  timestamp: "1 day ago",
  videoTitle: "API Integration Tutorial",
  likes: 15
}, {
  id: "5",
  author: "Jessica Taylor",
  authorAvatar: "JT",
  text: "This is exactly what I needed! Do you have any videos on testing React components?",
  timestamp: "2 days ago",
  videoTitle: "Building a Full-Stack App",
  likes: 31
}, {
  id: "6",
  author: "David Park",
  authorAvatar: "DP",
  text: "Amazing content as always! Would love to see more advanced animation tutorials.",
  timestamp: "3 days ago",
  videoTitle: "Framer Motion Basics",
  likes: 28
}];

// Mock video library
const MOCK_VIDEOS: Video[] = [{
  id: "1",
  title: "Getting Started with React Hooks",
  url: "https://youtube.com/watch?v=example1",
  description: "Learn the basics of React Hooks"
}, {
  id: "2",
  title: "Advanced TypeScript Patterns",
  url: "https://youtube.com/watch?v=example2",
  description: "Master advanced TypeScript patterns"
}, {
  id: "3",
  title: "Building Responsive Layouts with Tailwind",
  url: "https://youtube.com/watch?v=example3",
  description: "Create beautiful responsive designs"
}, {
  id: "4",
  title: "State Management in React",
  url: "https://youtube.com/watch?v=example4",
  description: "Explore different state management solutions"
}, {
  id: "5",
  title: "API Integration Best Practices",
  url: "https://youtube.com/watch?v=example5",
  description: "Learn how to integrate APIs effectively"
}];
export default function YouTubeCommentAssistant() {
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [selectedTone, setSelectedTone] = useState<string | null>(null);
  const [generatedResponse, setGeneratedResponse] = useState<GeneratedResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedVideos, setSelectedVideos] = useState<string[]>([]);

  // Generate response based on tone and comment
  const generateResponse = () => {
    if (!selectedComment || !selectedTone) return;
    setIsGenerating(true);
    setTimeout(() => {
      const tone = TONES.find(t => t.id === selectedTone);
      const relevantVideos = selectedVideos.map(id => MOCK_VIDEOS.find(v => v.id === id)!).filter(Boolean);
      let responseText = "";
      switch (selectedTone) {
        case "professional":
          responseText = `Thank you for your thoughtful comment. I appreciate your engagement with the content. ${selectedVideos.length > 0 ? "I've included some relevant resources below that might help address your question in more detail." : "If you have any specific questions, feel free to ask!"}`;
          break;
        case "friendly":
          responseText = `Hey! Thanks so much for commenting! 😊 I really appreciate you taking the time to engage. ${selectedVideos.length > 0 ? "I think these videos might be super helpful for what you're asking about!" : "Let me know if you need any help!"}`;
          break;
        case "enthusiastic":
          responseText = `Wow, great question! 🎉 I'm so excited you're interested in this topic! ${selectedVideos.length > 0 ? "I've got some AMAZING videos that cover exactly what you're asking about - check them out!" : "This is exactly the kind of curiosity that leads to great learning!"}`;
          break;
        case "casual":
          responseText = `Hey, thanks for dropping a comment! ${selectedVideos.length > 0 ? "Check out these vids - they should help you out:" : "Feel free to ask if you need anything else!"}`;
          break;
        case "educational":
          responseText = `Excellent question. This is an important concept to understand. ${selectedVideos.length > 0 ? "I've created comprehensive tutorials on this topic that break down the fundamentals step by step:" : "Let me know if you'd like me to create content on this specific topic."}`;
          break;
        case "humorous":
          responseText = `Ha! Great minds think alike 😄 Thanks for the comment! ${selectedVideos.length > 0 ? "I actually have some videos on this - promise they're not as boring as watching paint dry:" : "Stay tuned for more content (and more terrible jokes)!"}`;
          break;
        default:
          responseText = "Thanks for your comment!";
      }
      setGeneratedResponse({
        tone: tone?.label || "",
        text: responseText,
        suggestedVideos: relevantVideos
      });
      setIsGenerating(false);
    }, 1500);
  };

  // Copy response to clipboard
  const copyToClipboard = () => {
    if (!generatedResponse) return;
    let fullResponse = generatedResponse.text;
    if (generatedResponse.suggestedVideos.length > 0) {
      fullResponse += "\n\nRelated videos:\n";
      generatedResponse.suggestedVideos.forEach(video => {
        fullResponse += `\n📺 ${video.title}\n${video.url}\n`;
      });
    }
    navigator.clipboard.writeText(fullResponse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Toggle video selection
  const toggleVideoSelection = (videoId: string) => {
    setSelectedVideos(prev => prev.includes(videoId) ? prev.filter(id => id !== videoId) : [...prev, videoId]);
  };

  // Reset to comment list
  const backToComments = () => {
    setSelectedComment(null);
    setSelectedTone(null);
    setGeneratedResponse(null);
    setSelectedVideos([]);
  };

  // Comment List View
  if (!selectedComment) {
    return <div className="min-h-screen w-full bg-[#0a0a0a] p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="mb-12 text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-8 h-8 text-white" style={{
              display: "none"
            }} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              YouTube Comments
            </h1>
            <p className="text-white/60 text-sm">
              Select a comment to craft your response
            </p>
          </motion.div>

          {/* Comments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_COMMENTS.map((comment, index) => <motion.button key={comment.id} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.05
          }} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={() => setSelectedComment(comment)} className="w-full text-left bg-white/5 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/[0.07] transition-all border border-white/0 hover:border-white/10 h-full">
                <div className="flex flex-col h-full">
                  {/* Avatar & Author */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white text-sm font-medium">
                      {comment.authorAvatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-medium text-sm mb-1">
                        {comment.author}
                      </div>
                      <div className="text-white/40 text-xs">
                        {comment.timestamp}
                      </div>
                    </div>
                  </div>

                  {/* Comment Text */}
                  <p className="text-white/80 text-sm mb-4 leading-relaxed flex-1">
                    {comment.text}
                  </p>

                  {/* Footer */}
                  <div className="pt-3 border-t border-white/5">
                    <div className="text-xs text-white/50 mb-1">
                      {comment.videoTitle}
                    </div>
                    <div className="text-xs text-white/40">
                      ❤️ {comment.likes}
                    </div>
                  </div>
                </div>
              </motion.button>)}
          </div>

          {/* Footer */}
          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.4
        }} className="mt-12 text-center">
            <p className="text-white/30 text-xs">Made with ❤️ for Lukas</p>
          </motion.div>
        </div>
      </div>;
  }

  // Response Creation View
  return <div className="min-h-screen w-full bg-[#0a0a0a] p-6">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <motion.button initial={{
        opacity: 0,
        x: -20
      }} animate={{
        opacity: 1,
        x: 0
      }} whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} onClick={backToComments} className="mb-8 flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to comments</span>
        </motion.button>

        {/* Selected Comment Display */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4">
          <label className="block text-white text-xs font-medium mb-4 opacity-60">
            REPLYING TO
          </label>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white text-sm font-medium">
              {selectedComment.authorAvatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white font-medium text-sm">
                  {selectedComment.author}
                </span>
                <span className="text-white/40 text-xs">
                  {selectedComment.timestamp}
                </span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                {selectedComment.text}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tone Selection Card */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.1
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all">
          <label className="block text-white text-sm font-medium mb-4">
            Response Tone
          </label>
          <div className="space-y-2">
            {TONES.map(tone => <motion.button key={tone.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => setSelectedTone(tone.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedTone === tone.id ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium text-sm">
                      {tone.label}
                    </div>
                    <div className="text-white/50 text-xs mt-0.5">
                      {tone.description}
                    </div>
                  </div>
                  {selectedTone === tone.id && <Check className="w-4 h-4 text-white" />}
                </div>
              </motion.button>)}
          </div>
        </motion.div>

        {/* Video Selection Card */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.2
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all">
          <label className="block text-white text-sm font-medium mb-1">
            Reference Videos
          </label>
          <p className="text-white/50 text-xs mb-4">
            Select videos to include in your response ({selectedVideos.length}{" "}
            selected)
          </p>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {MOCK_VIDEOS.map(video => <motion.button key={video.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => toggleVideoSelection(video.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedVideos.includes(video.id) ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `}>
                <div className="flex items-start gap-3">
                  <div className={`
                      mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0
                      ${selectedVideos.includes(video.id) ? "border-white bg-white" : "border-white/30"}
                    `}>
                    {selectedVideos.includes(video.id) && <Check className="w-3 h-3 text-black" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium text-sm">
                      {video.title}
                    </h4>
                    <p className="text-white/50 text-xs mt-1">
                      {video.description}
                    </p>
                  </div>
                </div>
              </motion.button>)}
          </div>
        </motion.div>

        {/* Generate Button */}
        <motion.button initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.3
      }} whileHover={{
        scale: !selectedTone ? 1 : 1.01
      }} whileTap={{
        scale: !selectedTone ? 1 : 0.99
      }} onClick={generateResponse} disabled={!selectedTone || isGenerating} className={`
            w-full py-5 rounded-2xl font-medium text-white text-sm
            transition-all flex items-center justify-center gap-2
            ${!selectedTone ? "bg-white/10 cursor-not-allowed opacity-50" : "bg-white hover:bg-white/90"}
          `}>
          {isGenerating ? <>
              <RefreshCw className="w-4 h-4 animate-spin text-black" />
              <span className="text-black">Generating...</span>
            </> : <span className="text-black">Generate Response</span>}
        </motion.button>

        {/* Generated Response */}
        <AnimatePresence mode="wait">
          {generatedResponse && <motion.div key="response" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -20
        }} className="mt-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/[0.07] transition-all">
              <div className="flex items-center justify-between mb-4">
                <label className="text-white text-sm font-medium">
                  Your Response · {generatedResponse.tone}
                </label>
                <div className="flex gap-2">
                  <motion.button whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={() => setGeneratedResponse(null)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors" title="Generate another">
                    <RefreshCw className="w-4 h-4" />
                  </motion.button>
                  <motion.button whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={copyToClipboard} className={`
                      p-2 rounded-lg transition-all
                      ${copied ? "bg-green-500 text-white" : "bg-white/10 hover:bg-white/20 text-white"}
                    `} title="Copy to clipboard">
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </motion.button>
                </div>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-xl p-4 mb-4">
                <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap">
                  {generatedResponse.text}
                </p>
              </div>

              {generatedResponse.suggestedVideos.length > 0 && <div className="space-y-2">
                  <h3 className="text-white text-xs font-medium mb-3 opacity-60">
                    REFERENCED VIDEOS
                  </h3>
                  {generatedResponse.suggestedVideos.map(video => <motion.div key={video.id} initial={{
              opacity: 0,
              x: -10
            }} animate={{
              opacity: 1,
              x: 0
            }} className="bg-black/30 border border-white/10 rounded-xl p-4 hover:bg-black/40 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                          <Video className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-medium text-sm mb-1">
                            {video.title}
                          </h4>
                          <p className="text-white/50 text-xs">
                            {video.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>)}
                </div>}
            </motion.div>}
        </AnimatePresence>

        {/* Footer */}
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.4
      }} className="mt-12 text-center">
          <p className="text-white/30 text-xs">
            Made with ❤️ for content creators
          </p>
        </motion.div>
      </div>
    </div>;
}