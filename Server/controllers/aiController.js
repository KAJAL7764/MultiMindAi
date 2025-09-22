import OpenAI from "openai";
import sql from "../config/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
import { v2 as cloudinary } from "cloudinary";
import FormData from "form-data"; 
import fs from "fs";
import pdfParse from "pdf-parse/lib/pdf-parse.js";

const AI = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export const generateArticle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan != "premium" && free_usage >= 20) {
      return res.json({
        success: false,
        error:
          "Free usage limit exceeded. Upgrade to premium for unlimited access.",
      });
    }

    const response = await AI.chat.completions.create({
      // model: "gemini-2.5-flash",
      // messages: [
      //   {
      //     role: "user",
      //     content: prompt,
      //   },
      // ],
      model: "gpt-4o-mini", // ✅ valid OpenAI model
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: length,
    });

    const content = response.choices[0].message.content;

    await sql`
    INSERT INTO creations(user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'article')
`;

    if (plan != "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, data: content });
  } catch (error) {
    console.error("Error generating article:", error);
    res.json({ error: error.message, success: false });
  }
};

export const generateBlogTitle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan != "premium" && free_usage >= 20) {
      return res.json({
        success: false,
        error:
          "Free usage limit exceeded. Upgrade to premium for unlimited access.",
      });
    }

    const response = await AI.chat.completions.create({
      // model: "gemini-2.5-flash",
      // messages: [
      //   {
      //     role: "user",
      //     content: prompt,
      //   },
      // ],
      model: "gpt-4o-mini", // ✅ valid OpenAI model
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 100,
    });

    const content = response.choices[0].message.content;

    await sql`
    INSERT INTO creations(user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'blog-title')
`;

    if (plan != "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, data: content });
  } catch (error) {
    console.error("Error generating article:", error);
    res.json({ error: error.message, success: false });
  }
};

export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, publish } = req.body;
    const plan = req.plan;

    if (plan != "premium") {
      return res.json({
        success: false,
        message:
          "Image generation is available for premium users only. Please upgrade your plan.",
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);
   const {data} = await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
      headers: {
        'x-api-key': process.env.CLIPDROP_API_KEY,
      },
      responseType: 'arraybuffer'
    })
const base64Image =`data:image/png;base64,${Buffer.from(data, 'binary').toString('base64')}`;


const { secure_url } = await cloudinary.uploader.upload(base64Image)

    await sql`
    INSERT INTO creations(user_id, prompt, content, type, publish)
    VALUES (${userId}, ${prompt}, ${secure_url},  'image', ${publish ?? false})
`;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.error("Error generating article:", error);
    res.json({ error: error.message, success: false });
  }
};




export const removeImageBackground = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { image } = req.file;
    const plan = req.plan;

    if (plan != "premium") {
      return res.json({
        success: false,
        message:
          "Image generation is available for premium users only. Please upgrade your plan.",
      });
    }



const { secure_url } = await cloudinary.uploader.upload(image.path, {
  transformation: [
    {
      effect: "remove_background",
      remove_background: 'remove_the_background'
    }
  ]
})

    await sql`
    INSERT INTO creations(user_id, prompt, content, type)
    VALUES (${userId}, 'remove background from image', ${secure_url},  'image')
`;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.error("Error generating article:", error);
    res.json({ error: error.message, success: false });
  }
};





export const removeImageObject = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { object } = req.body;
    const { image } = req.file;
    const plan = req.plan;

    if (plan != "premium") {
      return res.json({
        success: false,
        message:
          "Image generation is available for premium users only. Please upgrade your plan.",
      });
    }



const { public_id } = await cloudinary.uploader.upload(image.path);

const imageUrl = cloudinary.url(public_id, {
  transformation: [
    { effect: "remove_object", remove_object: object }
  ],
  resource_type: "image"
})

    await sql`
    INSERT INTO creations(user_id, prompt, content, type)
    VALUES (${userId}, ${`Removed ${object} from image`}, ${imageUrl},  'image')
`;

    res.json({ success: true, content: imageUrl });
  } catch (error) {
    console.error("Error generating article:", error);
    res.json({ error: error.message, success: false });
  }
};




export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth();
    const resume = req.file;
    const plan = req.plan;

    if (plan != "premium") {
      return res.json({
        success: false,
        message:
          "Image generation is available for premium users only. Please upgrade your plan.",
      });
    }

if (resume.size > 5 * 1024) {
      return res.json({
        success: false,
        message: "File size exceeds the 5MB limit.",
      });
    }

    const dataBuffer = fs.readFileSync(resume.path);
    const pdfData = await pdf(dataBuffer);
    // const text = pdfData.text;

    const prompt = `Review my resume and suggest improvements. Here is the content:\n\n${pdfData.text}`;

   const response = await AI.chat.completions.create({
      // model: "gemini-2.5-flash",
      // messages: [
      //   {
      //     role: "user",
      //     content: prompt,
      //   },
      // ],
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 100,
    });

const content = response.choices[0].message.content;

    await sql`
    INSERT INTO creations(user_id, prompt, content, type)
    VALUES (${userId}, 'Review my resume', ${content},  'resume-review')
`;

    res.json({ success: true, content});
  } catch (error) {
    console.error("Error generating article:", error);
    res.json({ error: error.message, success: false });
  }
};


