"use client";

import { SortableContainer } from "@/dnd-kit/SortableContainer";
import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Sparkles, ThumbsUp, Video, Copy, Check, RefreshCw } from "lucide-react";

// Types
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
  emoji: "👔",
  color: "from-blue-500 to-blue-600",
  mpid: "6ac51989-c70f-4edf-8ba4-65e9fda3f664"
}, {
  id: "friendly",
  label: "Friendly",
  emoji: "😊",
  color: "from-green-500 to-green-600",
  mpid: "070c55fa-c741-4478-9747-b1e5df9d7f7d"
}, {
  id: "enthusiastic",
  label: "Enthusiastic",
  emoji: "🎉",
  color: "from-orange-500 to-orange-600",
  mpid: "7b779cf6-28c2-4d8a-b62b-43606fefb308"
}, {
  id: "casual",
  label: "Casual",
  emoji: "✌️",
  color: "from-purple-500 to-purple-600",
  mpid: "5066af1c-0570-45a9-9ac2-9b54b22c45a5"
}, {
  id: "educational",
  label: "Educational",
  emoji: "📚",
  color: "from-indigo-500 to-indigo-600",
  mpid: "27aa3498-c110-4893-92e4-744ec2bb4dbd"
}, {
  id: "humorous",
  label: "Humorous",
  emoji: "😄",
  color: "from-pink-500 to-pink-600",
  mpid: "405d6eb5-a351-47b5-8074-3971a7e5437b"
}] as any[];

// Mock video library - in a real app, this would come from YouTube API
const MOCK_VIDEOS: Video[] = [{
  id: "1",
  title: "Getting Started with React Hooks",
  url: "https://youtube.com/watch?v=example1",
  description: "Learn the basics of React Hooks including useState and useEffect",
  mpid: "466fa722-c385-47ba-acd3-d03510eeccad"
}, {
  id: "2",
  title: "Advanced TypeScript Patterns",
  url: "https://youtube.com/watch?v=example2",
  description: "Master advanced TypeScript patterns for better type safety",
  mpid: "bbdd801d-bfd3-4bb5-b4df-a6869999e77e"
}, {
  id: "3",
  title: "Building Responsive Layouts with Tailwind",
  url: "https://youtube.com/watch?v=example3",
  description: "Create beautiful responsive designs using Tailwind CSS",
  mpid: "14cca133-6064-4e64-9198-09e7e92433c4"
}, {
  id: "4",
  title: "State Management in React",
  url: "https://youtube.com/watch?v=example4",
  description: "Explore different state management solutions for React apps",
  mpid: "56d31870-ac91-4dd8-8ce9-e2743293966b"
}, {
  id: "5",
  title: "API Integration Best Practices",
  url: "https://youtube.com/watch?v=example5",
  description: "Learn how to integrate APIs effectively in your React applications",
  mpid: "2986109c-8c32-4125-8126-731d30bf3d15"
}];
export default function YouTubeCommentAssistant() {
  const [comment, setComment] = useState("");
  const [selectedTone, setSelectedTone] = useState<string | null>(null);
  const [generatedResponse, setGeneratedResponse] = useState<GeneratedResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedVideos, setSelectedVideos] = useState<string[]>([]);

  // Generate response based on tone and comment
  const generateResponse = () => {
    if (!comment || !selectedTone) return;
    setIsGenerating(true);

    // Simulate AI generation
    setTimeout(() => {
      const tone = TONES.find(t => t.id === selectedTone);
      const relevantVideos = MOCK_VIDEOS.slice(0, 2);

      // Generate different responses based on tone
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
        suggestedVideos: selectedVideos.map(id => MOCK_VIDEOS.find(v => v.id === id)!).filter(Boolean)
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

  // Reset form
  const resetForm = () => {
    setGeneratedResponse(null);
    setSelectedTone(null);
    setSelectedVideos([]);
  };
  return <SortableContainer dndKitId="74610baf-b09d-47ec-a96e-350d829ff13b" containerType="regular" prevTag="div" className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8" data-magicpath-id="0" data-magicpath-path="YouTubeCommentAssistant.tsx">
      <SortableContainer dndKitId="3aec1577-c01f-489d-bc2d-750c445724ed" containerType="regular" prevTag="div" className="max-w-6xl mx-auto" data-magicpath-id="1" data-magicpath-path="YouTubeCommentAssistant.tsx">
        {/* Header */}
        <SortableContainer dndKitId="4bda161f-c87c-487a-82ff-7415f910819b" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="text-center mb-8" data-magicpath-id="2" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <SortableContainer dndKitId="51553d36-cbd4-4c35-855d-9e9325045c9e" containerType="regular" prevTag="div" className="flex items-center justify-center gap-3 mb-4" data-magicpath-id="3" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <MessageSquare className="w-10 h-10 text-red-500" data-magicpath-id="4" data-magicpath-path="YouTubeCommentAssistant.tsx" />
            <h1 className="text-4xl md:text-5xl font-bold text-white" data-magicpath-id="5" data-magicpath-path="YouTubeCommentAssistant.tsx">
              YouTube Comment Assistant
            </h1>
          </SortableContainer>
          <p className="text-slate-400 text-lg" data-magicpath-id="6" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Craft perfect responses in the right tone and reference your helpful videos
          </p>
        </SortableContainer>

        <SortableContainer dndKitId="74bfa73e-c44e-4d69-a54f-3279416ebc8d" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-magicpath-id="7" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {/* Left Column - Input */}
          <SortableContainer dndKitId="69755ecc-bdba-47c4-b5b5-bc7a15bcd3a1" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.1
        }} className="space-y-6" data-magicpath-id="8" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {/* Comment Input */}
            <SortableContainer dndKitId="bbc1a298-186a-4d21-b68d-1c466a5e0a75" containerType="regular" prevTag="div" className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6" data-magicpath-id="9" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <label className="block text-white font-medium mb-3 flex items-center gap-2" data-magicpath-id="10" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <MessageSquare className="w-5 h-5 text-slate-400" data-magicpath-id="11" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                YouTube Comment
              </label>
              <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Paste the comment you want to respond to..." className="w-full h-32 bg-slate-950/50 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none transition-all" data-magicpath-id="12" data-magicpath-path="YouTubeCommentAssistant.tsx" />
            </SortableContainer>

            {/* Tone Selection */}
            <SortableContainer dndKitId="e96b6b03-d2ea-49b1-b8c3-f89cd316edbf" containerType="regular" prevTag="div" className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6" data-magicpath-id="13" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <label className="block text-white font-medium mb-4 flex items-center gap-2" data-magicpath-id="14" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                Select Response Tone
              </label>
              <SortableContainer dndKitId="2791b465-45f4-4437-aac9-a428408c8532" containerType="collection" prevTag="div" className="grid grid-cols-2 gap-3" data-magicpath-id="15" data-magicpath-path="YouTubeCommentAssistant.tsx">
                {TONES.map(tone => <motion.button data-magicpath-motion-tag="motion.button" key={tone.id} whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={() => setSelectedTone(tone.id)} className={`
                      relative p-4 rounded-lg border-2 transition-all
                      ${selectedTone === tone.id ? `border-transparent bg-gradient-to-r ${tone.color} shadow-lg` : 'border-slate-700 bg-slate-950/50 hover:border-slate-600'}
                    `} data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="16" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="flex items-center gap-2" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="17" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <span className="text-2xl" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="emoji:string" data-magicpath-id="18" data-magicpath-path="YouTubeCommentAssistant.tsx">{tone.emoji}</span>
                      <span className="text-white font-medium" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="label:string" data-magicpath-id="19" data-magicpath-path="YouTubeCommentAssistant.tsx">{tone.label}</span>
                    </div>
                    {selectedTone === tone.id && <motion.div data-magicpath-motion-tag="motion.div" layoutId="selected-tone" className="absolute inset-0 rounded-lg" initial={false} transition={{
                  type: "spring",
                  bounce: 0.2,
                  duration: 0.6
                }} data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="20" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </motion.button>)}
              </SortableContainer>
            </SortableContainer>

            {/* Video Reference Selection */}
            <SortableContainer dndKitId="e918bddf-f594-4fbb-8e82-ec251456549f" containerType="regular" prevTag="div" className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6" data-magicpath-id="21" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <label className="block text-white font-medium mb-4 flex items-center gap-2" data-magicpath-id="22" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <Video className="w-5 h-5 text-red-500" />
                Reference Your Videos
                <span className="text-sm text-slate-400 font-normal" data-magicpath-id="23" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  ({selectedVideos.length} selected)
                </span>
              </label>
              <SortableContainer dndKitId="12e19cb1-b124-4f5a-b2eb-51a0d11b437b" containerType="collection" prevTag="div" className="space-y-2 max-h-64 overflow-y-auto" data-magicpath-id="24" data-magicpath-path="YouTubeCommentAssistant.tsx">
                {MOCK_VIDEOS.map(video => <motion.div data-magicpath-motion-tag="motion.div" key={video.id} whileHover={{
                scale: 1.01
              }} onClick={() => toggleVideoSelection(video.id)} className={`
                      p-3 rounded-lg border cursor-pointer transition-all
                      ${selectedVideos.includes(video.id) ? 'border-red-500 bg-red-500/10' : 'border-slate-700 bg-slate-950/50 hover:border-slate-600'}
                    `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="25" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="flex items-start gap-3" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="26" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <div className={`
                        mt-1 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0
                        ${selectedVideos.includes(video.id) ? 'border-red-500 bg-red-500' : 'border-slate-600'}
                      `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="27" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {selectedVideos.includes(video.id) && <Check className="w-3 h-3 text-white" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="28" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                      </div>
                      <div className="flex-1 min-w-0" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="29" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        <h4 className="text-white font-medium text-sm" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:string" data-magicpath-id="30" data-magicpath-path="YouTubeCommentAssistant.tsx">{video.title}</h4>
                        <p className="text-slate-400 text-xs mt-1" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="31" data-magicpath-path="YouTubeCommentAssistant.tsx">{video.description}</p>
                      </div>
                    </div>
                  </motion.div>)}
              </SortableContainer>
            </SortableContainer>

            {/* Generate Button */}
            <motion.button data-magicpath-motion-tag="motion.button" whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={generateResponse} disabled={!comment || !selectedTone || isGenerating} className={`
                w-full py-4 rounded-xl font-semibold text-white text-lg
                transition-all flex items-center justify-center gap-3
                ${!comment || !selectedTone ? 'bg-slate-800 cursor-not-allowed opacity-50' : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/20'}
              `} data-magicpath-id="32" data-magicpath-path="YouTubeCommentAssistant.tsx">
              {isGenerating ? <>
                  <RefreshCw className="w-5 h-5 animate-spin" data-magicpath-id="33" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                  Generating...
                </> : <>
                  <Sparkles className="w-5 h-5" />
                  Generate Response
                </>}
            </motion.button>
          </SortableContainer>

          {/* Right Column - Generated Response */}
          <SortableContainer dndKitId="11319bdf-b604-4939-aa79-eb748afc8ef6" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: 20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.2
        }} className="space-y-6" data-magicpath-id="34" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <SortableContainer dndKitId="a5c33d13-cbf8-4f93-a7fe-d085b803cfd7" containerType="regular" prevTag="div" className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 min-h-[500px]" data-magicpath-id="35" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <SortableContainer dndKitId="ef160f24-ba77-41cf-8d2d-897be514d72a" containerType="regular" prevTag="div" className="flex items-center justify-between mb-4" data-magicpath-id="36" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <label className="text-white font-medium flex items-center gap-2" data-magicpath-id="37" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <ThumbsUp className="w-5 h-5 text-green-400" data-magicpath-id="38" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                  Generated Response
                </label>
                {generatedResponse && <SortableContainer dndKitId="85888cbb-09b5-451e-ad5f-e5dffdb479e5" containerType="regular" prevTag="div" className="flex gap-2" data-magicpath-id="39" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <SortableContainer dndKitId="ce0ef7e7-43d9-474f-b697-ccb9afee6d3d" containerType="regular" prevTag="motion.button" whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} onClick={resetForm} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors" title="Generate another" data-magicpath-id="40" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <RefreshCw className="w-4 h-4" data-magicpath-id="41" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                    </SortableContainer>
                    <SortableContainer dndKitId="80263433-a963-46ac-9e7f-27e8d3a55a67" containerType="regular" prevTag="motion.button" whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} onClick={copyToClipboard} className={`
                        p-2 rounded-lg transition-all
                        ${copied ? 'bg-green-500 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}
                      `} title="Copy to clipboard" data-magicpath-id="42" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {copied ? <Check className="w-4 h-4" data-magicpath-id="43" data-magicpath-path="YouTubeCommentAssistant.tsx" /> : <Copy className="w-4 h-4" data-magicpath-id="44" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                    </SortableContainer>
                  </SortableContainer>}
              </SortableContainer>

              <AnimatePresence mode="wait" data-magicpath-id="45" data-magicpath-path="YouTubeCommentAssistant.tsx">
                {!generatedResponse ? <SortableContainer dndKitId="3bf9db96-fccb-4374-8d33-05482a050e8e" containerType="regular" prevTag="motion.div" key="empty" initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} exit={{
                opacity: 0
              }} className="flex flex-col items-center justify-center h-[400px] text-slate-500" data-magicpath-id="46" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <MessageSquare className="w-16 h-16 mb-4 opacity-20" data-magicpath-id="47" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                    <p className="text-center" data-magicpath-id="48" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      Select a tone and click "Generate Response"<br data-magicpath-id="49" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                      to see your AI-crafted reply
                    </p>
                  </SortableContainer> : <SortableContainer dndKitId="68a81839-b831-45c4-9429-4677c9d2d573" containerType="regular" prevTag="motion.div" key="response" initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -20
              }} className="space-y-4" data-magicpath-id="50" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {/* Tone Badge */}
                    <SortableContainer dndKitId="8ef91977-4859-4e5d-a41f-4567d3001d10" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30" data-magicpath-id="51" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-purple-300 font-medium" data-magicpath-id="52" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {generatedResponse.tone} Tone
                      </span>
                    </SortableContainer>

                    {/* Response Text */}
                    <SortableContainer dndKitId="ea9b899b-47cb-448b-ae5a-51157e6ccb18" containerType="regular" prevTag="div" className="bg-slate-950/50 border border-slate-700 rounded-lg p-4" data-magicpath-id="53" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <p className="text-slate-200 leading-relaxed whitespace-pre-wrap" data-magicpath-id="54" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {generatedResponse.text}
                      </p>
                    </SortableContainer>

                    {/* Suggested Videos */}
                    {generatedResponse.suggestedVideos.length > 0 && <SortableContainer dndKitId="93404ea5-57e3-452d-a400-18b555cb6442" containerType="regular" prevTag="div" className="space-y-3" data-magicpath-id="55" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        <h3 className="text-white font-medium flex items-center gap-2" data-magicpath-id="56" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <Video className="w-4 h-4 text-red-400" />
                          Referenced Videos
                        </h3>
                        {generatedResponse.suggestedVideos.map(video => <SortableContainer dndKitId="a28c5cc9-6036-4a05-824c-bca42815a869" containerType="regular" prevTag="motion.div" key={video.id} initial={{
                    opacity: 0,
                    x: -10
                  }} animate={{
                    opacity: 1,
                    x: 0
                  }} className="bg-slate-950/50 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors" data-magicpath-id="57" data-magicpath-path="YouTubeCommentAssistant.tsx">
                            <SortableContainer dndKitId="6bb0bbb6-b07c-4336-9bbb-5cbc7cbcc4eb" containerType="regular" prevTag="div" className="flex items-start gap-3" data-magicpath-id="58" data-magicpath-path="YouTubeCommentAssistant.tsx">
                              <SortableContainer dndKitId="ac6e415c-ede6-4a58-b25f-e103f771de75" containerType="regular" prevTag="div" className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center flex-shrink-0" data-magicpath-id="59" data-magicpath-path="YouTubeCommentAssistant.tsx">
                                <Video className="w-5 h-5 text-white" />
                              </SortableContainer>
                              <SortableContainer dndKitId="0b7dfd72-b3e7-4020-9e84-2196a10f5c07" containerType="regular" prevTag="div" className="flex-1 min-w-0" data-magicpath-id="60" data-magicpath-path="YouTubeCommentAssistant.tsx">
                                <h4 className="text-white font-medium text-sm mb-1" data-magicpath-id="61" data-magicpath-path="YouTubeCommentAssistant.tsx">
                                  {video.title}
                                </h4>
                                <p className="text-slate-400 text-xs mb-2" data-magicpath-id="62" data-magicpath-path="YouTubeCommentAssistant.tsx">
                                  {video.description}
                                </p>
                                <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-red-400 text-xs hover:text-red-300 transition-colors inline-flex items-center gap-1" data-magicpath-id="63" data-magicpath-path="YouTubeCommentAssistant.tsx">
                                  Watch video →
                                </a>
                              </SortableContainer>
                            </SortableContainer>
                          </SortableContainer>)}
                      </SortableContainer>}

                    {/* Tips */}
                    <SortableContainer dndKitId="96578973-e661-4fa2-9e24-ac4354c89366" containerType="regular" prevTag="div" className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4" data-magicpath-id="64" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <p className="text-blue-300 text-sm" data-magicpath-id="65" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        <strong data-magicpath-id="66" data-magicpath-path="YouTubeCommentAssistant.tsx">💡 Pro Tip:</strong> You can edit the response before copying it to personalize it even further!
                      </p>
                    </SortableContainer>
                  </SortableContainer>}
              </AnimatePresence>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}