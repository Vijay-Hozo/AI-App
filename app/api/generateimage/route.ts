// import { anthropic } from "@ai-sdk/anthropic";
// import { generateImage } from "ai";

// export async function POST(req : Request) {
//     try{
//         const { prompt } = await req.json();
        
//         const { image } = generateImage({
//             model : anthropic("claude-haiku-4-5"),
//             prompt
//         })
//     }catch(err){
//         console.error(err);
//         return new Response("Internal Server Error", { status: 500 });
//     }
// }