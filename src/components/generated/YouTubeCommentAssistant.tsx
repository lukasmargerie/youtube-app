"use client";

import { SortableContainer } from "@/dnd-kit/SortableContainer";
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
  mpid?: string;
}
interface Video {
  id: string;
  title: string;
  url: string;
  description: string;
  mpid?: string;
}
interface GeneratedResponse {
  tone: string;
  text: string;
  suggestedVideos: Video[];
  mpid?: string;
}

// Tone options
const TONES = [{
  id: "professional",
  label: "Professional",
  description: "Formal & Polished",
  mpid: "f7f7a98b-bf93-4681-977a-52f7f1b12270"
}, {
  id: "friendly",
  label: "Friendly",
  description: "Warm & Approachable",
  mpid: "ff4d5c28-3943-4d38-8091-dc612231c8d3"
}, {
  id: "enthusiastic",
  label: "Enthusiastic",
  description: "Energetic & Excited",
  mpid: "f721972b-01bf-446b-9352-209e198d1a29"
}, {
  id: "casual",
  label: "Casual",
  description: "Relaxed & Easy-going",
  mpid: "a6dc5474-acc2-4cec-9bad-4edf75704683"
}, {
  id: "educational",
  label: "Educational",
  description: "Informative & Clear",
  mpid: "a747015a-71f1-49da-b8bb-ee884688eb11"
}, {
  id: "humorous",
  label: "Humorous",
  description: "Fun & Lighthearted",
  mpid: "7453d84d-e5b7-4640-b022-9673d9843d13"
}] as any[];

// Mock comments data
const MOCK_COMMENTS: Comment[] = [{
  id: "1",
  author: "Sarah Chen",
  authorAvatar: "SC",
  text: "This tutorial was incredibly helpful! But I'm still confused about how to handle state management when dealing with multiple nested components. Any suggestions?",
  timestamp: "2 hours ago",
  videoTitle: "React Hooks Deep Dive",
  likes: 24,
  mpid: "4773f9b4-f759-4993-b169-e97930e489df"
}, {
  id: "2",
  author: "Mike Johnson",
  authorAvatar: "MJ",
  text: "Great video! Could you make a tutorial about TypeScript generics? I've been struggling with that concept.",
  timestamp: "5 hours ago",
  videoTitle: "Advanced TypeScript Patterns",
  likes: 18,
  mpid: "966a63c0-f7de-4e1b-b1a2-726242dd2f00"
}, {
  id: "3",
  author: "Emily Rodriguez",
  authorAvatar: "ER",
  text: "The way you explained responsive design finally made it click for me. Thank you so much!",
  timestamp: "1 day ago",
  videoTitle: "Tailwind CSS Masterclass",
  likes: 42,
  mpid: "675bbcb4-1fd1-486b-b73d-3d4558a61ee8"
}, {
  id: "4",
  author: "Alex Kumar",
  authorAvatar: "AK",
  text: "I followed along with this tutorial but I'm getting an error when trying to fetch data from the API. Any idea what might be wrong?",
  timestamp: "1 day ago",
  videoTitle: "API Integration Tutorial",
  likes: 15,
  mpid: "f3b4fdf3-a00e-46e0-8e02-0929a47c5fe9"
}, {
  id: "5",
  author: "Jessica Taylor",
  authorAvatar: "JT",
  text: "This is exactly what I needed! Do you have any videos on testing React components?",
  timestamp: "2 days ago",
  videoTitle: "Building a Full-Stack App",
  likes: 31,
  mpid: "7f246d14-e4c3-42a0-be53-553b50c8f1e9"
}, {
  id: "6",
  author: "David Park",
  authorAvatar: "DP",
  text: "Amazing content as always! Would love to see more advanced animation tutorials.",
  timestamp: "3 days ago",
  videoTitle: "Framer Motion Basics",
  likes: 28,
  mpid: "af175e34-994d-4544-b651-9c67ef4dc2b7"
}];

// Mock video library
const MOCK_VIDEOS: Video[] = [{
  id: "1",
  title: "Getting Started with React Hooks",
  url: "https://youtube.com/watch?v=example1",
  description: "Learn the basics of React Hooks",
  mpid: "e88293ab-3a6a-4e3b-ac19-5cf942cf1ca2"
}, {
  id: "2",
  title: "Advanced TypeScript Patterns",
  url: "https://youtube.com/watch?v=example2",
  description: "Master advanced TypeScript patterns",
  mpid: "f5dea513-c780-4999-abe6-ba3f43385719"
}, {
  id: "3",
  title: "Building Responsive Layouts with Tailwind",
  url: "https://youtube.com/watch?v=example3",
  description: "Create beautiful responsive designs",
  mpid: "39cb7d71-84a5-430a-8659-2444f5e2ceb1"
}, {
  id: "4",
  title: "State Management in React",
  url: "https://youtube.com/watch?v=example4",
  description: "Explore different state management solutions",
  mpid: "4d9293d2-2f73-4caa-9a85-560a42341595"
}, {
  id: "5",
  title: "API Integration Best Practices",
  url: "https://youtube.com/watch?v=example5",
  description: "Learn how to integrate APIs effectively",
  mpid: "a78372e0-5c1f-4d88-bc60-0744b0de2c16"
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
    return <SortableContainer dndKitId="4e12aa55-c18e-4ebb-a824-30549868af52" containerType="regular" prevTag="div" className="min-h-screen w-full bg-[#0a0a0a] p-6" data-magicpath-id="0" data-magicpath-path="YouTubeCommentAssistant.tsx">
        <SortableContainer dndKitId="69354edf-ebd8-444e-9290-7dba964565d4" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="1" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {/* Header */}
          <SortableContainer dndKitId="60276c78-7c88-4587-aac6-e43913475426" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="mb-12 text-center" data-magicpath-id="2" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <SortableContainer dndKitId="f54825a2-5dc6-4f9a-8784-e5ca327e6f91" containerType="regular" prevTag="div" className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6" data-magicpath-id="3" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <MessageSquare className="w-8 h-8 text-white" data-magicpath-id="4" data-magicpath-path="YouTubeCommentAssistant.tsx" style={{
              display: "none"
            }} />
            </SortableContainer>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" data-magicpath-id="5" data-magicpath-path="YouTubeCommentAssistant.tsx">
              YouTube Comments
            </h1>
            <p className="text-white/60 text-sm" data-magicpath-id="6" data-magicpath-path="YouTubeCommentAssistant.tsx">
              Select a comment to craft your response
            </p>
          </SortableContainer>

          {/* Comments Grid */}
          <SortableContainer dndKitId="5df8c0b2-a3fc-4920-85fe-b201c552a764" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-magicpath-id="7" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {MOCK_COMMENTS.map((comment, index) => <motion.button data-magicpath-motion-tag="motion.button" key={comment.id} initial={{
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
          }} onClick={() => setSelectedComment(comment)} className="w-full text-left bg-white/5 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/[0.07] transition-all border border-white/0 hover:border-white/10 h-full" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="8" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex flex-col h-full" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="9" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {/* Avatar & Author */}
                  <div className="flex items-start gap-3 mb-3" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="10" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white text-sm font-medium" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="authorAvatar:string" data-magicpath-id="11" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {comment.authorAvatar}
                    </div>
                    <div className="flex-1 min-w-0" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="12" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <div className="text-white font-medium text-sm mb-1" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="author:string" data-magicpath-id="13" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {comment.author}
                      </div>
                      <div className="text-white/40 text-xs" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="timestamp:string" data-magicpath-id="14" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {comment.timestamp}
                      </div>
                    </div>
                  </div>

                  {/* Comment Text */}
                  <p className="text-white/80 text-sm mb-4 leading-relaxed flex-1" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="text:string" data-magicpath-id="15" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {comment.text}
                  </p>

                  {/* Footer */}
                  <div className="pt-3 border-t border-white/5" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="16" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="text-xs text-white/50 mb-1" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="videoTitle:string" data-magicpath-id="17" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {comment.videoTitle}
                    </div>
                    <div className="text-xs text-white/40" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="likes:number" data-magicpath-id="18" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      ❤️ {comment.likes}
                    </div>
                  </div>
                </div>
              </motion.button>)}
          </SortableContainer>

          {/* Footer */}
          <SortableContainer dndKitId="d61519bc-65d4-4d64-90a8-9da016042f6e" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.4
        }} className="mt-12 text-center" data-magicpath-id="19" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <p className="text-white/30 text-xs" data-magicpath-id="20" data-magicpath-path="YouTubeCommentAssistant.tsx">Made with ❤️ for Lukas</p>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>;
  }

  // Response Creation View
  return <SortableContainer dndKitId="7bdf1de7-47b1-4640-b683-fd43300baa95" containerType="regular" prevTag="div" className="min-h-screen w-full bg-[#0a0a0a] p-6" data-magicpath-id="21" data-magicpath-path="YouTubeCommentAssistant.tsx">
      <SortableContainer dndKitId="094ce623-1460-4cf1-8ceb-d77957e3302c" containerType="regular" prevTag="div" className="max-w-2xl mx-auto" data-magicpath-id="22" data-magicpath-path="YouTubeCommentAssistant.tsx">
        {/* Back Button */}
        <SortableContainer dndKitId="cdb088a6-2311-42d7-8265-8ff857b8f8fe" containerType="regular" prevTag="motion.button" initial={{
        opacity: 0,
        x: -20
      }} animate={{
        opacity: 1,
        x: 0
      }} whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} onClick={backToComments} className="mb-8 flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm" data-magicpath-id="23" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <ArrowLeft className="w-4 h-4" data-magicpath-id="24" data-magicpath-path="YouTubeCommentAssistant.tsx" />
          <span data-magicpath-id="25" data-magicpath-path="YouTubeCommentAssistant.tsx">Back to comments</span>
        </SortableContainer>

        {/* Selected Comment Display */}
        <SortableContainer dndKitId="fb0c4185-a60f-4e94-9ee5-5e870e67f07e" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4" data-magicpath-id="26" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-xs font-medium mb-4 opacity-60" data-magicpath-id="27" data-magicpath-path="YouTubeCommentAssistant.tsx">
            REPLYING TO
          </label>
          <SortableContainer dndKitId="d395dde5-827f-4c69-8548-8755d1fcf7d4" containerType="regular" prevTag="div" className="flex items-start gap-4" data-magicpath-id="28" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white text-sm font-medium" data-magicpath-id="29" data-magicpath-path="YouTubeCommentAssistant.tsx">
              {selectedComment.authorAvatar}
            </div>
            <SortableContainer dndKitId="be26a0d1-5da9-4190-945b-aecfda003776" containerType="regular" prevTag="div" className="flex-1 min-w-0" data-magicpath-id="30" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <SortableContainer dndKitId="8fd93bd7-2604-4424-8d53-c45d3bcd11e6" containerType="regular" prevTag="div" className="flex items-center gap-2 mb-2" data-magicpath-id="31" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <span className="text-white font-medium text-sm" data-magicpath-id="32" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {selectedComment.author}
                </span>
                <span className="text-white/40 text-xs" data-magicpath-id="33" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {selectedComment.timestamp}
                </span>
              </SortableContainer>
              <p className="text-white/80 text-sm leading-relaxed" data-magicpath-id="34" data-magicpath-path="YouTubeCommentAssistant.tsx">
                {selectedComment.text}
              </p>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Tone Selection Card */}
        <SortableContainer dndKitId="918ae0ef-d715-43a5-af30-b1fab50bd63e" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.1
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="35" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-4" data-magicpath-id="36" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Response Tone
          </label>
          <SortableContainer dndKitId="ed68e285-c69c-409e-aa22-9c64557f4dc7" containerType="collection" prevTag="div" className="space-y-2" data-magicpath-id="37" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {TONES.map(tone => <motion.button data-magicpath-motion-tag="motion.button" key={tone.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => setSelectedTone(tone.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedTone === tone.id ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `} data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="38" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-center justify-between" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="39" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <div data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="40" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="text-white font-medium text-sm" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="label:unknown" data-magicpath-id="41" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {tone.label}
                    </div>
                    <div className="text-white/50 text-xs mt-0.5" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:unknown" data-magicpath-id="42" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {tone.description}
                    </div>
                  </div>
                  {selectedTone === tone.id && <Check className="w-4 h-4 text-white" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="43" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                </div>
              </motion.button>)}
          </SortableContainer>
        </SortableContainer>

        {/* Video Selection Card */}
        <SortableContainer dndKitId="1da32959-2fe5-45e9-955a-d5dba684ca38" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.2
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="44" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-1" data-magicpath-id="45" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Reference Videos
          </label>
          <p className="text-white/50 text-xs mb-4" data-magicpath-id="46" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Select videos to include in your response ({selectedVideos.length}{" "}
            selected)
          </p>
          <SortableContainer dndKitId="35593ae7-2ecc-4cdc-a9c6-8aef863e3777" containerType="collection" prevTag="div" className="space-y-2 max-h-64 overflow-y-auto" data-magicpath-id="47" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {MOCK_VIDEOS.map(video => <motion.button data-magicpath-motion-tag="motion.button" key={video.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => toggleVideoSelection(video.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedVideos.includes(video.id) ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="48" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-start gap-3" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="49" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <div className={`
                      mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0
                      ${selectedVideos.includes(video.id) ? "border-white bg-white" : "border-white/30"}
                    `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="50" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {selectedVideos.includes(video.id) && <Check className="w-3 h-3 text-black" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="51" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </div>
                  <div className="flex-1 min-w-0" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="52" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <h4 className="text-white font-medium text-sm" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:string" data-magicpath-id="53" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {video.title}
                    </h4>
                    <p className="text-white/50 text-xs mt-1" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="54" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {video.description}
                    </p>
                  </div>
                </div>
              </motion.button>)}
          </SortableContainer>
        </SortableContainer>

        {/* Generate Button */}
        <SortableContainer dndKitId="cbfc9d68-b38b-4791-a8f5-cb8b50894ebf" containerType="regular" prevTag="motion.button" initial={{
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
          `} data-magicpath-id="55" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {isGenerating ? <>
              <RefreshCw className="w-4 h-4 animate-spin text-black" data-magicpath-id="56" data-magicpath-path="YouTubeCommentAssistant.tsx" />
              <span className="text-black" data-magicpath-id="57" data-magicpath-path="YouTubeCommentAssistant.tsx">Generating...</span>
            </> : <span className="text-black" data-magicpath-id="58" data-magicpath-path="YouTubeCommentAssistant.tsx">Generate Response</span>}
        </SortableContainer>

        {/* Generated Response */}
        <AnimatePresence mode="wait" data-magicpath-id="59" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {generatedResponse && <SortableContainer dndKitId="5f54c561-ae8e-4546-bc64-3b4206173187" containerType="regular" prevTag="motion.div" key="response" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -20
        }} className="mt-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/[0.07] transition-all" data-magicpath-id="60" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <SortableContainer dndKitId="ed014f3f-61db-418a-8c02-1060e42d06e1" containerType="regular" prevTag="div" className="flex items-center justify-between mb-4" data-magicpath-id="61" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <label className="text-white text-sm font-medium" data-magicpath-id="62" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  Your Response · {generatedResponse.tone}
                </label>
                <SortableContainer dndKitId="53289b28-28a7-4874-b352-99d25a8c5588" containerType="regular" prevTag="div" className="flex gap-2" data-magicpath-id="63" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <SortableContainer dndKitId="477b4209-f018-43ee-9e5a-0c272ea7b96c" containerType="regular" prevTag="motion.button" whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={() => setGeneratedResponse(null)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors" title="Generate another" data-magicpath-id="64" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <RefreshCw className="w-4 h-4" data-magicpath-id="65" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                  </SortableContainer>
                  <SortableContainer dndKitId="02d26e99-7ee8-4a18-b2cb-766dabf345ee" containerType="regular" prevTag="motion.button" whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={copyToClipboard} className={`
                      p-2 rounded-lg transition-all
                      ${copied ? "bg-green-500 text-white" : "bg-white/10 hover:bg-white/20 text-white"}
                    `} title="Copy to clipboard" data-magicpath-id="66" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {copied ? <Check className="w-4 h-4" data-magicpath-id="67" data-magicpath-path="YouTubeCommentAssistant.tsx" /> : <Copy className="w-4 h-4" data-magicpath-id="68" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </SortableContainer>
                </SortableContainer>
              </SortableContainer>

              <SortableContainer dndKitId="3f1a0cfc-313c-4cb4-8c25-146cad799b74" containerType="regular" prevTag="div" className="bg-black/30 border border-white/10 rounded-xl p-4 mb-4" data-magicpath-id="69" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap" data-magicpath-id="70" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {generatedResponse.text}
                </p>
              </SortableContainer>

              {generatedResponse.suggestedVideos.length > 0 && <SortableContainer dndKitId="e3cc9ce5-029c-47a0-a52d-b2c28ad3e3b7" containerType="regular" prevTag="div" className="space-y-2" data-magicpath-id="71" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <h3 className="text-white text-xs font-medium mb-3 opacity-60" data-magicpath-id="72" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    REFERENCED VIDEOS
                  </h3>
                  {generatedResponse.suggestedVideos.map(video => <SortableContainer dndKitId="d79f8e21-a4d6-48fb-b6a8-d0e4a0934c31" containerType="regular" prevTag="motion.div" key={video.id} initial={{
              opacity: 0,
              x: -10
            }} animate={{
              opacity: 1,
              x: 0
            }} className="bg-black/30 border border-white/10 rounded-xl p-4 hover:bg-black/40 transition-colors" data-magicpath-id="73" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <SortableContainer dndKitId="07469067-ddf4-4aff-8d41-dd7dcdce5012" containerType="regular" prevTag="div" className="flex items-start gap-3" data-magicpath-id="74" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        <SortableContainer dndKitId="fc35c545-6e3a-4c83-9625-dfba1554c14a" containerType="regular" prevTag="div" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0" data-magicpath-id="75" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <Video className="w-4 h-4 text-white" />
                        </SortableContainer>
                        <SortableContainer dndKitId="cf2fb7f3-025a-4e4c-b359-57d1625edad1" containerType="regular" prevTag="div" className="flex-1 min-w-0" data-magicpath-id="76" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <h4 className="text-white font-medium text-sm mb-1" data-magicpath-id="77" data-magicpath-path="YouTubeCommentAssistant.tsx">
                            {video.title}
                          </h4>
                          <p className="text-white/50 text-xs" data-magicpath-id="78" data-magicpath-path="YouTubeCommentAssistant.tsx">
                            {video.description}
                          </p>
                        </SortableContainer>
                      </SortableContainer>
                    </SortableContainer>)}
                </SortableContainer>}
            </SortableContainer>}
        </AnimatePresence>

        {/* Footer */}
        <SortableContainer dndKitId="ca1982bd-52f8-43d8-9d5c-cf9bfbfc001e" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.4
      }} className="mt-12 text-center" data-magicpath-id="79" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <p className="text-white/30 text-xs" data-magicpath-id="80" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Made with ❤️ for content creators
          </p>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}