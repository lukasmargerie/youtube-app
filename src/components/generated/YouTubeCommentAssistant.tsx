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
  mpid: "a1a6b481-837e-4954-b004-925b7a715417"
}, {
  id: "friendly",
  label: "Friendly",
  description: "Warm & Approachable",
  mpid: "cec088f4-b420-4e87-8113-da7104c9597a"
}, {
  id: "enthusiastic",
  label: "Enthusiastic",
  description: "Energetic & Excited",
  mpid: "c65ecc50-80d1-429f-a82b-6d0f6211ad4c"
}, {
  id: "casual",
  label: "Casual",
  description: "Relaxed & Easy-going",
  mpid: "c7359b92-d9fa-4f0f-9ca4-0a52a95695a0"
}, {
  id: "educational",
  label: "Educational",
  description: "Informative & Clear",
  mpid: "fd0914bb-38c0-4a53-afd5-f2ab09d66429"
}, {
  id: "humorous",
  label: "Humorous",
  description: "Fun & Lighthearted",
  mpid: "1d5dc0e7-fc4d-4886-a145-967b7a420677"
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
  mpid: "de1ab659-0aca-4a2c-9bfb-6e28ec572fd3"
}, {
  id: "2",
  author: "Mike Johnson",
  authorAvatar: "MJ",
  text: "Great video! Could you make a tutorial about TypeScript generics? I've been struggling with that concept.",
  timestamp: "5 hours ago",
  videoTitle: "Advanced TypeScript Patterns",
  likes: 18,
  mpid: "9b8b5990-686c-4b39-b7dd-b92293de8962"
}, {
  id: "3",
  author: "Emily Rodriguez",
  authorAvatar: "ER",
  text: "The way you explained responsive design finally made it click for me. Thank you so much!",
  timestamp: "1 day ago",
  videoTitle: "Tailwind CSS Masterclass",
  likes: 42,
  mpid: "d81f730f-5e3b-4dfb-ae8c-2456dfe46719"
}, {
  id: "4",
  author: "Alex Kumar",
  authorAvatar: "AK",
  text: "I followed along with this tutorial but I'm getting an error when trying to fetch data from the API. Any idea what might be wrong?",
  timestamp: "1 day ago",
  videoTitle: "API Integration Tutorial",
  likes: 15,
  mpid: "f471606e-9656-4ca6-9503-9bf25d548394"
}, {
  id: "5",
  author: "Jessica Taylor",
  authorAvatar: "JT",
  text: "This is exactly what I needed! Do you have any videos on testing React components?",
  timestamp: "2 days ago",
  videoTitle: "Building a Full-Stack App",
  likes: 31,
  mpid: "7f7ec89d-52aa-4c04-9fd3-708fd67c106b"
}, {
  id: "6",
  author: "David Park",
  authorAvatar: "DP",
  text: "Amazing content as always! Would love to see more advanced animation tutorials.",
  timestamp: "3 days ago",
  videoTitle: "Framer Motion Basics",
  likes: 28,
  mpid: "2ff65bd0-80b0-4efe-b453-38b343a756ce"
}];

// Mock video library
const MOCK_VIDEOS: Video[] = [{
  id: "1",
  title: "Getting Started with React Hooks",
  url: "https://youtube.com/watch?v=example1",
  description: "Learn the basics of React Hooks",
  mpid: "243e7f89-e26f-48cf-9abe-6c0b14cf1fa7"
}, {
  id: "2",
  title: "Advanced TypeScript Patterns",
  url: "https://youtube.com/watch?v=example2",
  description: "Master advanced TypeScript patterns",
  mpid: "b4b4f8f0-691b-41af-bfc7-1dc17cdb0fa6"
}, {
  id: "3",
  title: "Building Responsive Layouts with Tailwind",
  url: "https://youtube.com/watch?v=example3",
  description: "Create beautiful responsive designs",
  mpid: "c5694fb1-0db4-4a3c-88e1-823e468c705f"
}, {
  id: "4",
  title: "State Management in React",
  url: "https://youtube.com/watch?v=example4",
  description: "Explore different state management solutions",
  mpid: "c88db75f-0a8e-42bd-ac1e-f581c404073d"
}, {
  id: "5",
  title: "API Integration Best Practices",
  url: "https://youtube.com/watch?v=example5",
  description: "Learn how to integrate APIs effectively",
  mpid: "1d5db098-13af-4aa9-afcb-04985260c24c"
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
    return <SortableContainer dndKitId="c8df0fb2-a064-45c7-8676-8deb49d9f3ff" containerType="regular" prevTag="div" className="min-h-screen w-full bg-[#0a0a0a] p-6" data-magicpath-id="0" data-magicpath-path="YouTubeCommentAssistant.tsx">
        <SortableContainer dndKitId="78ec324f-882a-4265-a914-1e9d4cb0b5f0" containerType="regular" prevTag="div" className="max-w-2xl mx-auto" data-magicpath-id="1" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {/* Header */}
          <SortableContainer dndKitId="1cfce05a-92bd-4ab4-9366-41ceab4b7afe" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="mb-12 text-center" data-magicpath-id="2" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <SortableContainer dndKitId="6ed1985f-0b4e-472c-a14e-c6b9a5649869" containerType="regular" prevTag="div" className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6" data-magicpath-id="3" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <MessageSquare className="w-8 h-8 text-white" data-magicpath-id="4" data-magicpath-path="YouTubeCommentAssistant.tsx" />
            </SortableContainer>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" data-magicpath-id="5" data-magicpath-path="YouTubeCommentAssistant.tsx">
              YouTube Comments
            </h1>
            <p className="text-white/60 text-sm" data-magicpath-id="6" data-magicpath-path="YouTubeCommentAssistant.tsx">
              Select a comment to craft your response
            </p>
          </SortableContainer>

          {/* Comments List */}
          <SortableContainer dndKitId="0ac4b738-6c33-4ebf-b1f6-bcd178ce1231" containerType="collection" prevTag="div" className="space-y-3" data-magicpath-id="7" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {MOCK_COMMENTS.map((comment, index) => <motion.button data-magicpath-motion-tag="motion.button" key={comment.id} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.05
          }} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => setSelectedComment(comment)} className="w-full text-left bg-white/5 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/[0.07] transition-all border border-white/0 hover:border-white/10" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="8" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-start gap-4" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="9" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white text-sm font-medium" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="authorAvatar:string" data-magicpath-id="10" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {comment.authorAvatar}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="11" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="flex items-center gap-2 mb-2" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="12" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <span className="text-white font-medium text-sm" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="author:string" data-magicpath-id="13" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {comment.author}
                      </span>
                      <span className="text-white/40 text-xs" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="timestamp:string" data-magicpath-id="14" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        {comment.timestamp}
                      </span>
                    </div>

                    <p className="text-white/80 text-sm mb-3 leading-relaxed" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="text:string" data-magicpath-id="15" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {comment.text}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-white/50" data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="16" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <span data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="videoTitle:string" data-magicpath-id="17" data-magicpath-path="YouTubeCommentAssistant.tsx">On: {comment.videoTitle}</span>
                      <span data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-id="18" data-magicpath-path="YouTubeCommentAssistant.tsx">·</span>
                      <span data-magicpath-uuid={(comment as any)["mpid"] ?? "unsafe"} data-magicpath-field="likes:number" data-magicpath-id="19" data-magicpath-path="YouTubeCommentAssistant.tsx">❤️ {comment.likes}</span>
                    </div>
                  </div>
                </div>
              </motion.button>)}
          </SortableContainer>

          {/* Footer */}
          <SortableContainer dndKitId="738d2167-9930-4d2a-aac7-a49cc5f0219d" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.4
        }} className="mt-12 text-center" data-magicpath-id="20" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <p className="text-white/30 text-xs" data-magicpath-id="21" data-magicpath-path="YouTubeCommentAssistant.tsx">
              Made with ❤️ for content creators
            </p>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>;
  }

  // Response Creation View
  return <SortableContainer dndKitId="10b6bede-a2fc-493a-abeb-d001d254b073" containerType="regular" prevTag="div" className="min-h-screen w-full bg-[#0a0a0a] p-6" data-magicpath-id="22" data-magicpath-path="YouTubeCommentAssistant.tsx">
      <SortableContainer dndKitId="c7edec83-fc51-4200-bb0b-1e4de38fe0a2" containerType="regular" prevTag="div" className="max-w-2xl mx-auto" data-magicpath-id="23" data-magicpath-path="YouTubeCommentAssistant.tsx">
        {/* Back Button */}
        <SortableContainer dndKitId="22425d54-f8d3-406d-96c5-d30beb34ae87" containerType="regular" prevTag="motion.button" initial={{
        opacity: 0,
        x: -20
      }} animate={{
        opacity: 1,
        x: 0
      }} whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} onClick={backToComments} className="mb-8 flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm" data-magicpath-id="24" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <ArrowLeft className="w-4 h-4" data-magicpath-id="25" data-magicpath-path="YouTubeCommentAssistant.tsx" />
          <span data-magicpath-id="26" data-magicpath-path="YouTubeCommentAssistant.tsx">Back to comments</span>
        </SortableContainer>

        {/* Selected Comment Display */}
        <SortableContainer dndKitId="2376f9a6-720c-47fa-aada-64e6cc2c3cc0" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4" data-magicpath-id="27" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-xs font-medium mb-4 opacity-60" data-magicpath-id="28" data-magicpath-path="YouTubeCommentAssistant.tsx">
            REPLYING TO
          </label>
          <SortableContainer dndKitId="9d275dcd-28c3-4e7e-be03-67be3646ce81" containerType="regular" prevTag="div" className="flex items-start gap-4" data-magicpath-id="29" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white text-sm font-medium" data-magicpath-id="30" data-magicpath-path="YouTubeCommentAssistant.tsx">
              {selectedComment.authorAvatar}
            </div>
            <SortableContainer dndKitId="c4b0a8c5-c01c-457e-b6d2-aa5159df2040" containerType="regular" prevTag="div" className="flex-1 min-w-0" data-magicpath-id="31" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <SortableContainer dndKitId="1b5aa7a6-70f2-424b-b792-c43e6cc22259" containerType="regular" prevTag="div" className="flex items-center gap-2 mb-2" data-magicpath-id="32" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <span className="text-white font-medium text-sm" data-magicpath-id="33" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {selectedComment.author}
                </span>
                <span className="text-white/40 text-xs" data-magicpath-id="34" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {selectedComment.timestamp}
                </span>
              </SortableContainer>
              <p className="text-white/80 text-sm leading-relaxed" data-magicpath-id="35" data-magicpath-path="YouTubeCommentAssistant.tsx">
                {selectedComment.text}
              </p>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Tone Selection Card */}
        <SortableContainer dndKitId="aa04112d-0c31-43ef-b808-1c3031e03b4e" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.1
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="36" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-4" data-magicpath-id="37" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Response Tone
          </label>
          <SortableContainer dndKitId="b3a22f14-67df-4882-a0ab-caa07c4a9863" containerType="collection" prevTag="div" className="space-y-2" data-magicpath-id="38" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {TONES.map(tone => <motion.button data-magicpath-motion-tag="motion.button" key={tone.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => setSelectedTone(tone.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedTone === tone.id ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `} data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="39" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-center justify-between" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="40" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <div data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="41" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="text-white font-medium text-sm" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="label:string" data-magicpath-id="42" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {tone.label}
                    </div>
                    <div className="text-white/50 text-xs mt-0.5" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="43" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {tone.description}
                    </div>
                  </div>
                  {selectedTone === tone.id && <Check className="w-4 h-4 text-white" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="44" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                </div>
              </motion.button>)}
          </SortableContainer>
        </SortableContainer>

        {/* Video Selection Card */}
        <SortableContainer dndKitId="4f75e623-7371-4e7c-b179-de285f319c7b" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.2
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="45" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-1" data-magicpath-id="46" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Reference Videos
          </label>
          <p className="text-white/50 text-xs mb-4" data-magicpath-id="47" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Select videos to include in your response ({selectedVideos.length}{" "}
            selected)
          </p>
          <SortableContainer dndKitId="008c5103-f272-4806-b8d4-d0fd6577b61e" containerType="collection" prevTag="div" className="space-y-2 max-h-64 overflow-y-auto" data-magicpath-id="48" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {MOCK_VIDEOS.map(video => <motion.button data-magicpath-motion-tag="motion.button" key={video.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => toggleVideoSelection(video.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedVideos.includes(video.id) ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="49" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-start gap-3" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="50" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <div className={`
                      mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0
                      ${selectedVideos.includes(video.id) ? "border-white bg-white" : "border-white/30"}
                    `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="51" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {selectedVideos.includes(video.id) && <Check className="w-3 h-3 text-black" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="52" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </div>
                  <div className="flex-1 min-w-0" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="53" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <h4 className="text-white font-medium text-sm" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:string" data-magicpath-id="54" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {video.title}
                    </h4>
                    <p className="text-white/50 text-xs mt-1" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="55" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      {video.description}
                    </p>
                  </div>
                </div>
              </motion.button>)}
          </SortableContainer>
        </SortableContainer>

        {/* Generate Button */}
        <SortableContainer dndKitId="9af78d64-0a5c-4c3e-8573-846bb7bcc170" containerType="regular" prevTag="motion.button" initial={{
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
          `} data-magicpath-id="56" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {isGenerating ? <>
              <RefreshCw className="w-4 h-4 animate-spin text-black" data-magicpath-id="57" data-magicpath-path="YouTubeCommentAssistant.tsx" />
              <span className="text-black" data-magicpath-id="58" data-magicpath-path="YouTubeCommentAssistant.tsx">Generating...</span>
            </> : <span className="text-black" data-magicpath-id="59" data-magicpath-path="YouTubeCommentAssistant.tsx">Generate Response</span>}
        </SortableContainer>

        {/* Generated Response */}
        <AnimatePresence mode="wait" data-magicpath-id="60" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {generatedResponse && <SortableContainer dndKitId="19e94857-b73b-4cad-b91a-46a51c5b341a" containerType="regular" prevTag="motion.div" key="response" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -20
        }} className="mt-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/[0.07] transition-all" data-magicpath-id="61" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <SortableContainer dndKitId="ff527b0f-5e66-4b0a-8b99-479f9f270a52" containerType="regular" prevTag="div" className="flex items-center justify-between mb-4" data-magicpath-id="62" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <label className="text-white text-sm font-medium" data-magicpath-id="63" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  Your Response · {generatedResponse.tone}
                </label>
                <SortableContainer dndKitId="74bf1f8f-fc7b-4341-9d9b-7e0fdf24ae53" containerType="regular" prevTag="div" className="flex gap-2" data-magicpath-id="64" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <SortableContainer dndKitId="d4ae8187-2d96-42bf-9cc0-cbceaf22d342" containerType="regular" prevTag="motion.button" whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={() => setGeneratedResponse(null)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors" title="Generate another" data-magicpath-id="65" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <RefreshCw className="w-4 h-4" data-magicpath-id="66" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                  </SortableContainer>
                  <SortableContainer dndKitId="71d57dec-6a38-461c-945b-0fa6ac240311" containerType="regular" prevTag="motion.button" whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={copyToClipboard} className={`
                      p-2 rounded-lg transition-all
                      ${copied ? "bg-green-500 text-white" : "bg-white/10 hover:bg-white/20 text-white"}
                    `} title="Copy to clipboard" data-magicpath-id="67" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {copied ? <Check className="w-4 h-4" data-magicpath-id="68" data-magicpath-path="YouTubeCommentAssistant.tsx" /> : <Copy className="w-4 h-4" data-magicpath-id="69" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </SortableContainer>
                </SortableContainer>
              </SortableContainer>

              <SortableContainer dndKitId="ce3edf13-51d3-455f-b33a-3fdeb6bb80e8" containerType="regular" prevTag="div" className="bg-black/30 border border-white/10 rounded-xl p-4 mb-4" data-magicpath-id="70" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap" data-magicpath-id="71" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {generatedResponse.text}
                </p>
              </SortableContainer>

              {generatedResponse.suggestedVideos.length > 0 && <SortableContainer dndKitId="1f7100b4-9d16-4181-80d2-8620f9538d8f" containerType="regular" prevTag="div" className="space-y-2" data-magicpath-id="72" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <h3 className="text-white text-xs font-medium mb-3 opacity-60" data-magicpath-id="73" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    REFERENCED VIDEOS
                  </h3>
                  {generatedResponse.suggestedVideos.map(video => <SortableContainer dndKitId="248da8bf-758d-49f1-8faa-8454f767dd72" containerType="regular" prevTag="motion.div" key={video.id} initial={{
              opacity: 0,
              x: -10
            }} animate={{
              opacity: 1,
              x: 0
            }} className="bg-black/30 border border-white/10 rounded-xl p-4 hover:bg-black/40 transition-colors" data-magicpath-id="74" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <SortableContainer dndKitId="f036f4b0-5fdd-403f-8619-549007da8a22" containerType="regular" prevTag="div" className="flex items-start gap-3" data-magicpath-id="75" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        <SortableContainer dndKitId="ae2cf0fa-573a-47c7-bfb1-bc4f4c45b11f" containerType="regular" prevTag="div" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0" data-magicpath-id="76" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <Video className="w-4 h-4 text-white" />
                        </SortableContainer>
                        <SortableContainer dndKitId="e5aefdc6-f021-44b8-aecb-0c494fc5c852" containerType="regular" prevTag="div" className="flex-1 min-w-0" data-magicpath-id="77" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <h4 className="text-white font-medium text-sm mb-1" data-magicpath-id="78" data-magicpath-path="YouTubeCommentAssistant.tsx">
                            {video.title}
                          </h4>
                          <p className="text-white/50 text-xs" data-magicpath-id="79" data-magicpath-path="YouTubeCommentAssistant.tsx">
                            {video.description}
                          </p>
                        </SortableContainer>
                      </SortableContainer>
                    </SortableContainer>)}
                </SortableContainer>}
            </SortableContainer>}
        </AnimatePresence>

        {/* Footer */}
        <SortableContainer dndKitId="03102186-7c68-4781-9c0f-a64c3a3fb673" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.4
      }} className="mt-12 text-center" data-magicpath-id="80" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <p className="text-white/30 text-xs" data-magicpath-id="81" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Made with ❤️ for content creators
          </p>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}