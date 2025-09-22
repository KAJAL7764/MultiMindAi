// assets.js

// import logo from "./logo.svg";
// import gradientBackground from "./gradientBackground.svg";
// import user_group from "./user_group.svg";
import star_icon from "./star_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";
import profile_img_1 from "./profile_img_1.png";
import arrow_icon from "./arrow_icon.svg";


import {
  SquarePen,
  Hash,
  Image,
  Eraser,
  Scissors,
  FileText,
} from "lucide-react";

// Assets Export
export const assets = {
  star_icon,
  star_dull_icon,
  profile_img_1,
  arrow_icon,

  
};

// Dummy Tool Data
export const AiToolsData = [
  {
    title: "AI Article Writer",
    description:
      "Generate high-quality, engaging articles on any topic with our AI writing technology.",
    Icon: SquarePen,
    bg: { from: "#3588F2", to: "#0BB0D7" },

    path: "/ai/write-article",
  },
  {
    title: "Blog Title Generator",
    description:
      "Find the perfect, catchy title for your blog posts with our AI-powered generator.",
    Icon: Hash,
    bg: { from: "#B153EA", to: "#E549A3" },
    path: "/ai/blog-title",
  },
  {
    title: "Image Generator",
    description:
      "Turn text prompts into stunning images using AI image models.",
    Icon: Image,
    bg: { from: "#16A085", to: "#2ECC71" },
    path: "/ai/image-generator",
  },
  {
    title: "Resume Analyzer",
    description:
      "Get instant feedback on your resume and boost your hiring chances.",
    Icon: FileText,
    bg: { from: "#FF6B6B", to: "#F7B801" },
    path: "/ai/resume-analyzer",
  },
  {
    title: "Social Caption Generator",
    description:
      "Auto-generate engaging captions for Instagram, LinkedIn, and more.",
    Icon: Scissors,
    bg: { from: "#6C5CE7", to: "#00B894" },
    path: "/ai/social-captions",
  },
  {
    title: "Content Rewriter",
    description:
      "Rewrite any paragraph or article into a new tone or format using AI.",
    Icon: Eraser,
    bg: { from: "#FF9F43", to: "#FF6B6B" },
    path: "/ai/content-rewriter",
  },
];

export const dummyTestimonialData = [
  {
    image:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",

    name: "John Doe",
    title: "Marketing Director, TechCorp",
    content:
      "ContentAI has revolutionized our content workflow. The quality of the articles is outstanding—it saves us hours of work every week.",
    rating: 4,
  },
  {
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    name: "Jane Smith",
    title: "Content Creator, TechCorp",
    content:
      "ContentAI has made our content creation effortless. The AI tools have helped boost engagement by 35% in just 2 months!",
    rating: 5,
  },
  {
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
    name: "Michael Lee",
    title: "Founder, StartupNest",
    content:
      "Our startup couldn’t afford a full content team—ContentAI filled that gap beautifully with professional-grade results.",
    rating: 5,
  },
  {
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
    name: "Aisha Rahman",
    title: "Digital Strategist, MarketWise",
    content:
      "What impressed me most is how natural the AI-generated content feels. Our clients don’t even know it’s AI!",
    rating: 4,
  },
  {
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
    name: "Carlos Rivera",
    title: "Head of Operations, BizSolutions",
    content:
      "We automated 70% of our blog content with ContentAI. It’s fast, reliable, and consistent with our brand tone.",
    rating: 5,
  },
  {
    image:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
    name: "Aisha Rahman",
    title: "Digital Strategist, MarketWise",
    content:
      "What impressed me most is how natural the AI-generated content feels. Our clients don’t even know it’s AI!",
    rating: 4,
  },
  {
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    name: "Carlos Rivera",
    title: "Head of Operations, BizSolutions",
    content:
      "We automated 70% of our blog content with ContentAI. It’s fast, reliable, and consistent with our brand tone.",
    rating: 5,
  },
];

// assets.js

export const dummyCreationData = [
  {
    id: 9,
    user_id: "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
    prompt:
      "Generate a blog title for the keyword blog in the category Technology.",
      "type": "Blog",
    "created_at": "2025-07-01T12:00:00Z",
    "updated_at": "2025-07-01T12:00:00Z",
    "publish": false,
    "likes": [],
    content: `Here are a few blog title options for a technology blog, playing with different angles:
  
  **General & Broad:**
  
    * The Tech Blog: News, Reviews, and Insights
    * Technology Today: Your Daily Dose of Tech
    * The Future is Now: Exploring the World of Technology
    * Tech Talk: Unpacking the Latest Innovations
  
  **More Specific & Intriguing:**
  
    * Decoding Tech: Making Sense of the Digital World
    * Code & Circuitry: Behind the Scenes of Innovation
    * Gadgets, Gizmos, and Growth: A Modern Tech Journey`,
  },

  {
    id: 9,
    user_id: "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
    prompt:
      "Generate a blog title for the keyword blog in the category Technology.",
         "type": "Article",
    "created_at": "2025-08-01T12:00:00Z",
    "updated_at": "2025-08-01T12:00:00Z",
    "publish": false,
    "likes": [],
    content: `Here are a few blog title options for a technology blog, playing with different angles:
    
    **General & Broad:**
    
      * The Tech Blog: News, Reviews, and Insights
      * Technology Today: Your Daily Dose of Tech
      * The Future is Now: Exploring the World of Technology
      * Tech Talk: Unpacking the Latest Innovations
    
    **More Specific & Intriguing:**
    
      * Decoding Tech: Making Sense of the Digital World
      * Code & Circuitry: Behind the Scenes of Innovation
      * Gadgets, Gizmos, and Growth: A Modern Tech Journey`,
  },
  {
    id: 9,
    user_id: "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
    prompt:
      "Generate a blog title for the keyword blog in the category Technology.",
         "type": "Article",
    "created_at": "2025-10-01T12:00:00Z",
    "updated_at": "2025-10-01T12:00:00Z",
    "publish": false,
    "likes": [],
    content: `Here are a few blog title options for a technology blog, playing with different angles:
    
    **General & Broad:**
    
      * The Tech Blog: News, Reviews, and Insights
      * Technology Today: Your Daily Dose of Tech
      * The Future is Now: Exploring the World of Technology
      * Tech Talk: Unpacking the Latest Innovations
    
    **More Specific & Intriguing:**
    
      * Decoding Tech: Making Sense of the Digital World
      * Code & Circuitry: Behind the Scenes of Innovation
      * Gadgets, Gizmos, and Growth: A Modern Tech Journey`,
  },

];

export const dummyPublishedCreationData = [
  {
    id: 1,
    user_id: "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
    prompt: "Generate an image of a boy on a boat fishing in anime style.",
    content:  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
    type: "image",
    publish: true,
    likes: [
      "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
      "user_2yaw5EHzeDfQbXdAJWYFnZo2bje"
    ],
    created_at: "2025-06-19T09:02:25.035Z",
    updated_at: "2025-06-19T09:58:37.552Z",
  },
  {
    id: 2,
    user_id: "user_4nKX82HTbyPdBfA9LeqPjmXoZTG",
    prompt: "Create a futuristic cyberpunk city skyline at night.",
    content: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    type: "image",
    publish: true,
    likes: [
      "user_9wQy71HSrQzFbXc0PnKa8Lm5xUC",
      "user_4nKX82HTbyPdBfA9LeqPjmXoZTG",
      "user_2yMX02PRbyMtQK6PebpjnxvRNIA"
    ],
    created_at: "2025-07-01T14:22:10.123Z",
    updated_at: "2025-07-02T08:10:44.789Z",
  },
  {
    id: 3,
    user_id: "user_7tLZ94JKqwMcEhV3QrUdYpBvPOi",
    prompt: "Design a minimalistic poster of the moon landing.",
    content: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
    type: "image",
    publish: false,
    likes: [
      "user_4nKX82HTbyPdBfA9LeqPjmXoZTG"
    ],
    created_at: "2025-07-15T20:45:55.456Z",
    updated_at: "2025-07-16T10:30:12.987Z",
  },
  {
    id: 4,
    user_id: "user_8hRM13DFerLfBkN5JtUiRsCcVWX",
    prompt: "Create an oil painting style portrait of a golden retriever wearing a crown.",
    content: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
    type: "image",
    publish: true,
    likes: [
      "user_7tLZ94JKqwMcEhV3QrUdYpBvPOi",
      "user_2yaw5EHzeDfQbXdAJWYFnZo2bje",
      "user_8hRM13DFerLfBkN5JtUiRsCcVWX"
    ],
    created_at: "2025-08-10T11:05:45.888Z",
    updated_at: "2025-08-10T12:22:18.654Z",
  },
  {
    id: 5,
    user_id: "user_5pYT63XZvwKdLjF4SmNpQbGhRUE",
    prompt: "Generate a realistic 3D render of a cozy reading nook with plants.",
    content: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
    type: "image",
    publish: true,
    likes: [
      "user_5pYT63XZvwKdLjF4SmNpQbGhRUE",
      "user_9wQy71HSrQzFbXc0PnKa8Lm5xUC"
    ],
    created_at: "2025-08-14T09:50:25.222Z",
    updated_at: "2025-08-14T10:15:47.111Z",
  }
];
