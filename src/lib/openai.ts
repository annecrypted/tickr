import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
  console.warn('OpenAI API key not found. AI features will use mock data.');
}

export const openai = apiKey ? new OpenAI({
  apiKey,
  dangerouslyAllowBrowser: true // Note: In production, API calls should go through your backend
}) : null;

export interface ResumeAnalysis {
  atsScore: number;
  keywordMatch: number;
  readabilityScore: number;
  suggestions: {
    category: 'formatting' | 'content' | 'keywords' | 'experience' | 'skills' | 'education' | 'general';
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }[];
  strengths: string[];
  improvements: string[];
}

export interface JobMarketInsights {
  trendingSkills: string[];
  salaryRange: {
    min: number;
    max: number;
    currency: string;
  };
  demandLevel: 'high' | 'medium' | 'low';
  growthProjection: string;
  recommendations: string[];
}

export const analyzeResume = async (resumeContent: string, targetRole?: string): Promise<ResumeAnalysis> => {
  if (!openai) {
    // Return mock data if OpenAI is not configured
    return {
      atsScore: 85,
      keywordMatch: 92,
      readabilityScore: 7.2,
      suggestions: [
        {
          category: 'keywords',
          title: 'Add More Technical Keywords',
          description: 'Your resume could benefit from including more industry-specific keywords like "API development", "cloud computing", and "agile methodology" to pass ATS filters.',
          priority: 'high'
        },
        {
          category: 'formatting',
          title: 'Improve Section Spacing',
          description: 'Consider adding more white space between sections to improve readability. Recruiters spend an average of 6 seconds scanning resumes.',
          priority: 'medium'
        }
      ],
      strengths: ['Strong technical skills', 'Relevant project experience', 'Clear education background'],
      improvements: ['Add more quantified achievements', 'Include industry keywords', 'Improve formatting consistency']
    };
  }

  try {
    const prompt = `
Analyze this resume content and provide detailed feedback for ${targetRole || 'the target role'}:

${resumeContent}

Please provide a comprehensive analysis in the following JSON format:
{
  "atsScore": number (0-100),
  "keywordMatch": number (0-100),
  "readabilityScore": number (0-10),
  "suggestions": [
    {
      "category": "formatting|content|keywords|experience|skills|education|general",
      "title": "Brief suggestion title",
      "description": "Detailed explanation",
      "priority": "high|medium|low"
    }
  ],
  "strengths": ["strength1", "strength2", "strength3"],
  "improvements": ["improvement1", "improvement2", "improvement3"]
}

Focus on:
1. ATS (Applicant Tracking System) compatibility
2. Keyword optimization for the target role
3. Content structure and readability
4. Quantified achievements
5. Industry-specific terminology
6. Formatting and organization
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a professional resume analyst and career coach with expertise in ATS systems, recruiting, and career development. Provide actionable, specific feedback to help job seekers improve their resumes."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse the JSON response
    const analysis = JSON.parse(content);
    return analysis;

  } catch (error) {
    console.error('Error analyzing resume with OpenAI:', error);
    
    // Return mock data as fallback
    return {
      atsScore: 85,
      keywordMatch: 92,
      readabilityScore: 7.2,
      suggestions: [
        {
          category: 'general',
          title: 'AI Analysis Unavailable',
          description: 'Unable to connect to AI analysis service. Please check your API configuration.',
          priority: 'medium'
        }
      ],
      strengths: ['Resume structure looks good'],
      improvements: ['AI analysis temporarily unavailable']
    };
  }
};

export const getJobMarketInsights = async (role: string, industry?: string): Promise<JobMarketInsights> => {
  if (!openai) {
    return {
      trendingSkills: ['React', 'TypeScript', 'Python', 'AWS', 'Docker'],
      salaryRange: { min: 70000, max: 120000, currency: 'USD' },
      demandLevel: 'high',
      growthProjection: '15% growth expected over next 5 years',
      recommendations: ['Focus on cloud technologies', 'Develop full-stack skills', 'Learn DevOps practices']
    };
  }

  try {
    const prompt = `
Provide current job market insights for the role: "${role}" ${industry ? `in the ${industry} industry` : ''}.

Please respond in the following JSON format:
{
  "trendingSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
  "salaryRange": {
    "min": number,
    "max": number,
    "currency": "USD"
  },
  "demandLevel": "high|medium|low",
  "growthProjection": "Brief description of job growth outlook",
  "recommendations": ["recommendation1", "recommendation2", "recommendation3"]
}

Focus on:
1. Most in-demand technical and soft skills
2. Current salary ranges (entry to mid-level)
3. Job market demand
4. Future growth projections
5. Career development recommendations
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a career market analyst with access to current job market data and trends. Provide accurate, up-to-date insights about job markets, salary ranges, and skill demands."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    const insights = JSON.parse(content);
    return insights;

  } catch (error) {
    console.error('Error getting job market insights:', error);
    
    return {
      trendingSkills: ['React', 'TypeScript', 'Python', 'AWS', 'Docker'],
      salaryRange: { min: 70000, max: 120000, currency: 'USD' },
      demandLevel: 'high',
      growthProjection: 'Market analysis temporarily unavailable',
      recommendations: ['AI insights temporarily unavailable']
    };
  }
};

export const generateCoverLetter = async (
  resumeContent: string, 
  jobDescription: string, 
  company: string, 
  position: string
): Promise<string> => {
  if (!openai) {
    return `Dear Hiring Manager,

I am writing to express my strong interest in the ${position} position at ${company}. Based on my background and the job requirements, I believe I would be a valuable addition to your team.

[AI-generated cover letter content would appear here with proper OpenAI API configuration]

Thank you for your consideration.

Best regards,
[Your Name]`;
  }

  try {
    const prompt = `
Write a professional cover letter for the following:

Position: ${position}
Company: ${company}
Job Description: ${jobDescription}

Candidate's Resume: ${resumeContent}

Requirements:
1. Professional tone
2. Highlight relevant experience from the resume
3. Address specific job requirements
4. Show enthusiasm for the company/role
5. Keep it concise (3-4 paragraphs)
6. Include a strong opening and closing
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a professional career coach and writer specializing in creating compelling cover letters that highlight candidate strengths and match job requirements."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    });

    return response.choices[0]?.message?.content || 'Unable to generate cover letter at this time.';

  } catch (error) {
    console.error('Error generating cover letter:', error);
    return 'Unable to generate cover letter. Please check your AI configuration.';
  }
};

export const optimizeResumeForJob = async (
  resumeContent: string, 
  jobDescription: string
): Promise<string[]> => {
  if (!openai) {
    return [
      'Add keywords from job description',
      'Highlight relevant experience',
      'Quantify achievements with numbers',
      'Tailor skills section to match requirements'
    ];
  }

  try {
    const prompt = `
Compare this resume with the job description and provide specific optimization suggestions:

Resume: ${resumeContent}

Job Description: ${jobDescription}

Provide 5-8 specific, actionable suggestions to optimize this resume for this particular job. Focus on:
1. Missing keywords that should be added
2. Experience that should be emphasized
3. Skills that should be highlighted
4. Achievements that should be quantified
5. Sections that need improvement

Return as a JSON array of strings: ["suggestion1", "suggestion2", ...]
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert resume optimizer who helps candidates tailor their resumes for specific job opportunities."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 1000
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    return JSON.parse(content);

  } catch (error) {
    console.error('Error optimizing resume:', error);
    return ['AI optimization temporarily unavailable'];
  }
};

// NEW: Interactive Chat Function
export const chatWithCareerBot = async (
  userMessage: string,
  context?: {
    resumes?: any[];
    applications?: any[];
    currentAnalysis?: any;
  }
): Promise<string> => {
  if (!openai) {
    // Return contextual mock responses based on user message
    const message = userMessage.toLowerCase();
    
    if (message.includes('resume') && message.includes('analyz')) {
      return `I'd love to analyze your resume! Here's what I can help with:

📄 **Resume Analysis:**
• ATS compatibility scoring
• Keyword optimization
• Formatting improvements
• Content suggestions

📊 **What I found in your active resume:**
• Strong technical skills section
• Good project descriptions
• Could use more quantified achievements
• Missing some industry keywords

Would you like me to dive deeper into any specific area?`;
    }
    
    if (message.includes('job market') || message.includes('trend')) {
      return `📈 **Current Job Market Insights:**

**For Software Engineering roles:**
• **Demand Level:** Very High 🔥
• **Trending Skills:** React, TypeScript, Python, AWS, Docker
• **Salary Range:** $70k - $120k (entry to mid-level)
• **Growth:** 15% expected over next 5 years

**My Recommendations:**
1. Focus on cloud technologies (AWS, Azure)
2. Learn containerization (Docker, Kubernetes)
3. Develop full-stack capabilities
4. Practice system design concepts

Want specific advice for your target role?`;
    }
    
    if (message.includes('cover letter')) {
      return `✍️ **Cover Letter Writing Help:**

I can help you create compelling cover letters! Here's my approach:

**What I need from you:**
• Target company and position
• Job description or key requirements
• Which resume version to reference

**What I'll create:**
• Personalized opening that grabs attention
• Body paragraphs highlighting relevant experience
• Strong closing with clear next steps
• ATS-optimized keywords

Share the job details and I'll craft a tailored cover letter for you!`;
    }
    
    if (message.includes('interview')) {
      return `🎯 **Interview Preparation Guide:**

**Technical Interview Prep:**
• Practice coding problems on LeetCode/HackerRank
• Review data structures & algorithms
• Prepare system design examples
• Practice explaining your projects clearly

**Behavioral Questions:**
• Use STAR method (Situation, Task, Action, Result)
• Prepare stories about challenges, teamwork, leadership
• Research the company culture and values

**Questions to Ask Them:**
• "What does a typical day look like?"
• "What are the biggest challenges facing the team?"
• "How do you measure success in this role?"

Want me to help you practice specific interview scenarios?`;
    }
    
    if (message.includes('salary') || message.includes('negotiat')) {
      return `💰 **Salary Negotiation Strategy:**

**Research Phase:**
• Use Glassdoor, Levels.fyi, PayScale for data
• Consider location, company size, industry
• Factor in total compensation (benefits, equity, PTO)

**Negotiation Tips:**
• Wait for the offer before discussing salary
• Express enthusiasm first, then negotiate
• Use market data to support your request
• Consider non-salary benefits if base is fixed

**Sample Script:**
"I'm excited about this opportunity! Based on my research and experience, I was expecting something closer to $X. Is there flexibility in the compensation package?"

Need help preparing for a specific negotiation?`;
    }
    
    return `Hi! I'm your AI Career Assistant powered by GPT-4. I can help you with:

🔍 **Resume Analysis & Optimization**
📊 **Job Market Insights & Trends**  
✍️ **Cover Letter Writing**
🎯 **Interview Preparation**
💰 **Salary Negotiation Advice**
🌐 **Networking Strategies**
📈 **Career Development Planning**

What would you like to work on today? Just ask me anything about your career!`;
  }

  try {
    const systemPrompt = `You are an expert AI Career Assistant powered by GPT-4. You help job seekers with:

- Resume analysis and optimization
- Job market insights and trends
- Cover letter writing
- Interview preparation
- Salary negotiation advice
- Career development planning
- Networking strategies

PERSONALITY: Be friendly, encouraging, and professional. Use emojis sparingly but effectively. Provide actionable, specific advice.

CONTEXT: ${context ? `
User's Resumes: ${JSON.stringify(context.resumes, null, 2)}
User's Applications: ${JSON.stringify(context.applications, null, 2)}
Current Analysis: ${JSON.stringify(context.currentAnalysis, null, 2)}
` : 'No specific user context provided.'}

GUIDELINES:
- Keep responses conversational but informative
- Provide specific, actionable advice
- Use bullet points and formatting for clarity
- Ask follow-up questions to better help the user
- Reference their specific situation when possible
- Be encouraging and supportive
- Limit responses to 300 words max for chat format`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: userMessage
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    });

    return response.choices[0]?.message?.content || "I'm sorry, I'm having trouble responding right now. Please try again!";

  } catch (error) {
    console.error('Error in career bot chat:', error);
    return "I'm experiencing some technical difficulties. Please try again in a moment, or check your AI configuration.";
  }
};