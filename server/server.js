const express=require("express");
const cors=require("cors");
const OpenAI=require("openai");
const path=require("path");
const app=express();app.use(cors());app.use(express.json({limit:"1mb"}));
const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
const PORT=process.env.PORT||3000;
app.use(express.static(path.join(__dirname,"../public")));
async function ask(system,prompt){
 const response=await client.responses.create({model:process.env.OPENAI_MODEL||"gpt-4.1-mini",input:[{role:"system",content:system},{role:"user",content:prompt}]});
 return response.output_text||"";
}
function htmlSafe(s){return s.replace(/```html?/gi,"").replace(/```/g,"")}
app.post("/api/lesson",async(req,res)=>{try{
 const {topic,description,level}=req.body;
 const content=await ask("You are a senior SOAR engineer and patient technical instructor. Teach a beginner who is targeting European SOAR Developer jobs. Return semantic HTML only using h3,p,ul,ol,li,pre,code,strong,table,thead,tbody,tr,th,td. No scripts or inline event handlers. Be detailed, technically accurate and practical. Explain every command flag and output where commands appear. Include: learning objectives; mental model; foundational explanation; step-by-step workflow; realistic example; commands/code with line-by-line explanation; common mistakes; security considerations; how this appears in SIEM/SOAR/Cortex XSOAR; hands-on mini lab; summary and self-check questions. Do not invent access to the user's employer systems. Explain jargon.",`Create a complete detailed lesson for topic: ${topic}. Description: ${description}. Level: ${level}.`);
 res.json({html:htmlSafe(content)});
 }catch(e){console.error(e);res.status(500).json({error:"Lesson AI is unavailable. Check OPENAI_API_KEY and backend logs."})}});
app.post("/api/tutor",async(req,res)=>{try{let {topic,question}=req.body;let answer=await ask("You are the learner's SOAR Academy tutor. Answer clearly and patiently in context of this lesson. Explain terms and commands, use a small example, and connect to security automation where useful. If uncertain, say so.",`Lesson: ${topic}\nLearner question: ${question}`);res.json({answer})}catch(e){res.status(500).json({error:"Tutor unavailable"})}});
async function questions(prompt){let raw=await ask("You are a rigorous technical interviewer for European SOAR Developer roles. Return ONLY valid JSON: {\"questions\":[{\"question\":\"...\",\"context\":\"...\",\"options\":[\"A...\",\"B...\",\"C...\",\"D...\"],\"answer\":0,\"explanation\":\"...\"}]}. Create exactly 7 challenging multiple-choice questions. Questions must be scenario-based, non-trivial, test reasoning and troubleshooting, include plausible distractors, and cover applied engineering. Exactly one best answer per question. Avoid simple definitions.",prompt);let parsed=JSON.parse(raw.replace(/```json|```/g,"").trim());if(!Array.isArray(parsed.questions)||parsed.questions.length<5)throw Error("Invalid question payload");return parsed.questions}
app.post("/api/interview",async(req,res)=>{try{let {topic,description}=req.body;res.json({questions:await questions(`Generate an advanced interview assessment after completing this lesson.\nTopic: ${topic}\nCoverage: ${description}\nInclude production constraints and realistic incident/automation scenarios.`)})}catch(e){console.error(e);res.status(500).json({error:"Could not create interview questions"})}});
app.post("/api/revision",async(req,res)=>{try{let {topics}=req.body;if(!Array.isArray(topics)||!topics.length)return res.status(400).json({error:"No completed topics for this week"});res.json({questions:await questions(`Create a cumulative weekly revision assessment integrating these completed topics: ${topics.join(", ")}. Test connections between topics, troubleshooting, design trade-offs and SOAR application. Distribute questions across all topics.`)})}catch(e){res.status(500).json({error:"Could not create revision assessment"})}});
app.get("/api/health",(req,res)=>res.json({ok:true,service:"EU SOAR Academy AI"}));
app.listen(PORT,()=>console.log(`EU SOAR Academy running on ${PORT}`));