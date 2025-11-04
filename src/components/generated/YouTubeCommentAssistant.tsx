"use client";

import { SortableContainer } from "@/dnd-kit/SortableContainer";
import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Video, Copy, Check, RefreshCw } from "lucide-react";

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
  description: "Formal & Polished",
  mpid: "ff342e4d-a03d-4660-8588-57ca3441783b"
}, {
  id: "friendly",
  label: "Friendly",
  description: "Warm & Approachable",
  mpid: "a29407b7-54cb-40a4-9d9e-1d51f9865a5f"
}, {
  id: "enthusiastic",
  label: "Enthusiastic",
  description: "Energetic & Excited",
  mpid: "35ab9a60-4b8f-4cbe-a389-203c4e2b66bc"
}, {
  id: "casual",
  label: "Casual",
  description: "Relaxed & Easy-going",
  mpid: "d900a2aa-bfb1-4c35-844a-554c61f5d9bd"
}, {
  id: "educational",
  label: "Educational",
  description: "Informative & Clear",
  mpid: "860563c8-4a33-4723-b2c4-3aa45bde3e7b"
}, {
  id: "humorous",
  label: "Humorous",
  description: "Fun & Lighthearted",
  mpid: "670bb0e4-9640-432a-a00d-78fcef37aa39"
}] as any[];

// Mock video library
const MOCK_VIDEOS: Video[] = [{
  id: "1",
  title: "Getting Started with React Hooks",
  url: "https://youtube.com/watch?v=example1",
  description: "Learn the basics of React Hooks",
  mpid: "8c294f0f-62ae-4988-b7a1-a4a86767b024"
}, {
  id: "2",
  title: "Advanced TypeScript Patterns",
  url: "https://youtube.com/watch?v=example2",
  description: "Master advanced TypeScript patterns",
  mpid: "2cb47b6a-bacf-44de-a84f-27d9412a7f97"
}, {
  id: "3",
  title: "Building Responsive Layouts with Tailwind",
  url: "https://youtube.com/watch?v=example3",
  description: "Create beautiful responsive designs",
  mpid: "1bc0f57f-798b-4bb3-b25d-3fd6f1c430b6"
}, {
  id: "4",
  title: "State Management in React",
  url: "https://youtube.com/watch?v=example4",
  description: "Explore different state management solutions",
  mpid: "be3b2f5b-4123-4881-b522-8c52f1616df5"
}, {
  id: "5",
  title: "API Integration Best Practices",
  url: "https://youtube.com/watch?v=example5",
  description: "Learn how to integrate APIs effectively",
  mpid: "419aa2bb-f08b-4c07-9387-7b2b3765e7e1"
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

  // Reset form
  const resetForm = () => {
    setGeneratedResponse(null);
  };
  return <SortableContainer dndKitId="980cc64e-0fcd-45ef-bc15-93c0a156458e" containerType="regular" prevTag="div" className="min-h-screen w-full bg-[#0a0a0a] p-6" data-magicpath-id="0" data-magicpath-path="YouTubeCommentAssistant.tsx">
      <SortableContainer dndKitId="92fc1fa3-6366-40cc-be20-54f19796ba68" containerType="regular" prevTag="div" className="max-w-2xl mx-auto" data-magicpath-id="1" data-magicpath-path="YouTubeCommentAssistant.tsx">
        {/* Header */}
        <SortableContainer dndKitId="722f1b22-62ec-45b9-88aa-d93348e2e4fa" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="mb-12 text-center" data-magicpath-id="2" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <SortableContainer dndKitId="7233826d-174f-4c32-8177-f4cb8b7d7a81" containerType="regular" prevTag="div" className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6" data-magicpath-id="3" data-magicpath-path="YouTubeCommentAssistant.tsx">
            <MessageSquare className="w-8 h-8 text-white" data-magicpath-id="4" data-magicpath-path="YouTubeCommentAssistant.tsx" />
          </SortableContainer>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" data-magicpath-id="5" data-magicpath-path="YouTubeCommentAssistant.tsx">
            YouTube Comment Assistant
          </h1>
          <p className="text-white/60 text-sm" data-magicpath-id="6" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Craft the perfect response with the right tone and helpful video references
          </p>
        </SortableContainer>

        {/* Comment Input Card */}
        <SortableContainer dndKitId="e4c9ef65-6a04-4665-b995-d920deba5c8c" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.1
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="7" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-3" data-magicpath-id="8" data-magicpath-path="YouTubeCommentAssistant.tsx">
            YouTube Comment
          </label>
          <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Paste the comment you want to respond to..." className="w-full h-32 bg-black/30 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 resize-none transition-all text-sm" data-magicpath-id="9" data-magicpath-path="YouTubeCommentAssistant.tsx" />
        </SortableContainer>

        {/* Tone Selection Card */}
        <SortableContainer dndKitId="8bcd33f9-624a-4533-9a55-99a9fb7d6c5e" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.2
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="10" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-4" data-magicpath-id="11" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Response Tone
          </label>
          <SortableContainer dndKitId="5d18714e-2516-4aa5-b344-ebe7ad91c01c" containerType="collection" prevTag="div" className="space-y-2" data-magicpath-id="12" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {TONES.map(tone => <motion.button data-magicpath-motion-tag="motion.button" key={tone.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => setSelectedTone(tone.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedTone === tone.id ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `} data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="13" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-center justify-between" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="14" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <div data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="15" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <div className="text-white font-medium text-sm" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="label:string" data-magicpath-id="16" data-magicpath-path="YouTubeCommentAssistant.tsx">{tone.label}</div>
                    <div className="text-white/50 text-xs mt-0.5" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="17" data-magicpath-path="YouTubeCommentAssistant.tsx">{tone.description}</div>
                  </div>
                  {selectedTone === tone.id && <Check className="w-4 h-4 text-white" data-magicpath-uuid={(tone as any)["mpid"] ?? "unsafe"} data-magicpath-id="18" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                </div>
              </motion.button>)}
          </SortableContainer>
        </SortableContainer>

        {/* Video Selection Card */}
        <SortableContainer dndKitId="7ced1c99-49a9-4afc-a843-7b37378d6822" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.3
      }} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-4 hover:bg-white/[0.07] transition-all" data-magicpath-id="19" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <label className="block text-white text-sm font-medium mb-1" data-magicpath-id="20" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Reference Videos
          </label>
          <p className="text-white/50 text-xs mb-4" data-magicpath-id="21" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Select videos to include in your response ({selectedVideos.length} selected)
          </p>
          <SortableContainer dndKitId="9fe65007-8fd1-4f49-9945-1606a2786a28" containerType="collection" prevTag="div" className="space-y-2 max-h-64 overflow-y-auto" data-magicpath-id="22" data-magicpath-path="YouTubeCommentAssistant.tsx">
            {MOCK_VIDEOS.map(video => <motion.button data-magicpath-motion-tag="motion.button" key={video.id} whileHover={{
            scale: 1.01
          }} whileTap={{
            scale: 0.99
          }} onClick={() => toggleVideoSelection(video.id)} className={`
                  w-full text-left p-4 rounded-xl border transition-all
                  ${selectedVideos.includes(video.id) ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20 hover:bg-black/30"}
                `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="23" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <div className="flex items-start gap-3" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="24" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <div className={`
                      mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0
                      ${selectedVideos.includes(video.id) ? "border-white bg-white" : "border-white/30"}
                    `} data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="25" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {selectedVideos.includes(video.id) && <Check className="w-3 h-3 text-black" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="26" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </div>
                  <div className="flex-1 min-w-0" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-id="27" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <h4 className="text-white font-medium text-sm" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:string" data-magicpath-id="28" data-magicpath-path="YouTubeCommentAssistant.tsx">{video.title}</h4>
                    <p className="text-white/50 text-xs mt-1" data-magicpath-uuid={(video as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="29" data-magicpath-path="YouTubeCommentAssistant.tsx">{video.description}</p>
                  </div>
                </div>
              </motion.button>)}
          </SortableContainer>
        </SortableContainer>

        {/* Generate Button */}
        <SortableContainer dndKitId="6732496e-80c2-495c-b2a6-39960ffd0078" containerType="regular" prevTag="motion.button" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.4
      }} whileHover={{
        scale: !comment || !selectedTone ? 1 : 1.01
      }} whileTap={{
        scale: !comment || !selectedTone ? 1 : 0.99
      }} onClick={generateResponse} disabled={!comment || !selectedTone || isGenerating} className={`
            w-full py-5 rounded-2xl font-medium text-white text-sm
            transition-all flex items-center justify-center gap-2
            ${!comment || !selectedTone ? "bg-white/10 cursor-not-allowed opacity-50" : "bg-white hover:bg-white/90"}
          `} data-magicpath-id="30" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {isGenerating ? <>
              <RefreshCw className="w-4 h-4 animate-spin text-black" data-magicpath-id="31" data-magicpath-path="YouTubeCommentAssistant.tsx" />
              <span className="text-black" data-magicpath-id="32" data-magicpath-path="YouTubeCommentAssistant.tsx">Generating...</span>
            </> : <span className="text-black" data-magicpath-id="33" data-magicpath-path="YouTubeCommentAssistant.tsx">Generate Response</span>}
        </SortableContainer>

        {/* Generated Response */}
        <AnimatePresence mode="wait" data-magicpath-id="34" data-magicpath-path="YouTubeCommentAssistant.tsx">
          {generatedResponse && <SortableContainer dndKitId="b2b342dd-74f6-4079-9b17-86e5931e4d3a" containerType="regular" prevTag="motion.div" key="response" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -20
        }} className="mt-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/[0.07] transition-all" data-magicpath-id="35" data-magicpath-path="YouTubeCommentAssistant.tsx">
              <SortableContainer dndKitId="79601941-2837-4221-97db-b41b13debe3e" containerType="regular" prevTag="div" className="flex items-center justify-between mb-4" data-magicpath-id="36" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <label className="text-white text-sm font-medium" data-magicpath-id="37" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  Your Response · {generatedResponse.tone}
                </label>
                <SortableContainer dndKitId="c35be744-5329-4069-8cfc-27f978c176e9" containerType="regular" prevTag="div" className="flex gap-2" data-magicpath-id="38" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <SortableContainer dndKitId="5e01fe91-f7ca-4c7b-add1-b1abcbd6c5b9" containerType="regular" prevTag="motion.button" whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={resetForm} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors" title="Generate another" data-magicpath-id="39" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    <RefreshCw className="w-4 h-4" data-magicpath-id="40" data-magicpath-path="YouTubeCommentAssistant.tsx" />
                  </SortableContainer>
                  <SortableContainer dndKitId="741806f4-e3c9-42e2-a8eb-987fab466ce7" containerType="regular" prevTag="motion.button" whileHover={{
                scale: 1.1
              }} whileTap={{
                scale: 0.9
              }} onClick={copyToClipboard} className={`
                      p-2 rounded-lg transition-all
                      ${copied ? "bg-green-500 text-white" : "bg-white/10 hover:bg-white/20 text-white"}
                    `} title="Copy to clipboard" data-magicpath-id="41" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    {copied ? <Check className="w-4 h-4" data-magicpath-id="42" data-magicpath-path="YouTubeCommentAssistant.tsx" /> : <Copy className="w-4 h-4" data-magicpath-id="43" data-magicpath-path="YouTubeCommentAssistant.tsx" />}
                  </SortableContainer>
                </SortableContainer>
              </SortableContainer>

              <SortableContainer dndKitId="077d56a8-37f2-4555-bba7-55c83f979c0e" containerType="regular" prevTag="div" className="bg-black/30 border border-white/10 rounded-xl p-4 mb-4" data-magicpath-id="44" data-magicpath-path="YouTubeCommentAssistant.tsx">
                <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap" data-magicpath-id="45" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  {generatedResponse.text}
                </p>
              </SortableContainer>

              {generatedResponse.suggestedVideos.length > 0 && <SortableContainer dndKitId="650fdc47-df88-4f80-89bd-d352cfd83aa1" containerType="regular" prevTag="div" className="space-y-2" data-magicpath-id="46" data-magicpath-path="YouTubeCommentAssistant.tsx">
                  <h3 className="text-white text-xs font-medium mb-3 opacity-60" data-magicpath-id="47" data-magicpath-path="YouTubeCommentAssistant.tsx">
                    REFERENCED VIDEOS
                  </h3>
                  {generatedResponse.suggestedVideos.map(video => <SortableContainer dndKitId="be89fa05-0076-4994-b3af-fe85ba8398c0" containerType="regular" prevTag="motion.div" key={video.id} initial={{
              opacity: 0,
              x: -10
            }} animate={{
              opacity: 1,
              x: 0
            }} className="bg-black/30 border border-white/10 rounded-xl p-4 hover:bg-black/40 transition-colors" data-magicpath-id="48" data-magicpath-path="YouTubeCommentAssistant.tsx">
                      <SortableContainer dndKitId="6757d817-af8e-41a4-8970-ddf78d4b75cb" containerType="regular" prevTag="div" className="flex items-start gap-3" data-magicpath-id="49" data-magicpath-path="YouTubeCommentAssistant.tsx">
                        <SortableContainer dndKitId="cc5b8f80-2525-4019-9d48-54e97633195f" containerType="regular" prevTag="div" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0" data-magicpath-id="50" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <Video className="w-4 h-4 text-white" />
                        </SortableContainer>
                        <SortableContainer dndKitId="a7ac7e81-314a-48f6-9e76-f0a75e68155c" containerType="regular" prevTag="div" className="flex-1 min-w-0" data-magicpath-id="51" data-magicpath-path="YouTubeCommentAssistant.tsx">
                          <h4 className="text-white font-medium text-sm mb-1" data-magicpath-id="52" data-magicpath-path="YouTubeCommentAssistant.tsx">
                            {video.title}
                          </h4>
                          <p className="text-white/50 text-xs" data-magicpath-id="53" data-magicpath-path="YouTubeCommentAssistant.tsx">{video.description}</p>
                        </SortableContainer>
                      </SortableContainer>
                    </SortableContainer>)}
                </SortableContainer>}
            </SortableContainer>}
        </AnimatePresence>

        {/* Footer */}
        <SortableContainer dndKitId="a6d45f94-fe81-4b9c-af39-64a651663f38" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.5
      }} className="mt-12 text-center" data-magicpath-id="54" data-magicpath-path="YouTubeCommentAssistant.tsx">
          <p className="text-white/30 text-xs" data-magicpath-id="55" data-magicpath-path="YouTubeCommentAssistant.tsx">
            Made with ❤️ for content creators
          </p>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}