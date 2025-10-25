import express from 'express';
import cors from 'cors';
import { OpenAI } from 'openai';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI with OpenRouter
const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: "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",
});

// Story generation endpoint
app.post('/api/generate-story', async (req, res) => {
  try {
    const { characterOne, characterTwo, theme } = req.body;

    console.log('Generating story for:', { characterOne, characterTwo, theme });

    const completion = await openai.chat.completions.create({
      model: "openai/gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `You are a magical story creator for children aged 4-8. Create engaging, fun stories with:
- Positive messages and lessons about friendship, bravery, kindness
- Age-appropriate content for young children
- Magical elements and adventures
- Dialogue between characters
- Vivid, colorful descriptions
- Happy endings
- Length: 300-500 words
- Include some emojis to make it fun! 🌟✨🎈`
        },
        {
          role: "user",
          content: `Create a magical children's story about ${characterOne.name} and ${characterTwo.name} having an adventure in ${theme}. 
          
Character details:
- ${characterOne.name}: ${characterOne.description || 'a friendly character'}
- ${characterTwo.name}: ${characterTwo.description || 'a wonderful friend'}

Make the story engaging, magical, and include a positive lesson for children.`
        }
      ],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const storyContent = completion.choices[0].message.content;

    console.log('Story generated successfully!');
    
    res.json({ 
      success: true, 
      content: storyContent 
    });

  } catch (error) {
    console.error('Error generating story:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to generate story: ' + error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Magic Story Maker Backend is running!',
    endpoints: {
      health: 'GET /api/health',
      generateStory: 'POST /api/generate-story'
    }
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log('✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨');
  console.log('🚀 Magic Story Maker Backend Server Started!');
  console.log(`📍 Running on: http://localhost:${PORT}`);
  console.log('📚 Available Endpoints:');
  console.log(`   📍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`   📍 Generate Story: http://localhost:${PORT}/api/generate-story`);
  console.log('✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨');
});