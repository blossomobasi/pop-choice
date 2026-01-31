# 🎬 PopChoice - AI Movie Recommendation Engine

PopChoice is an intelligent movie recommendation application that uses advanced AI
to understand your preferences and suggest the perfect film for your mood.

## 🌟 Features

- **Personalized Recommendations**: Answer three simple questions about your movie
  preferences and get tailored suggestions
- **AI-Powered Matching**: Uses OpenAI embeddings and vector similarity search to
  find movies that match your taste
- **Semantic Search**: Understands context and meaning, not just keywords
- **GPT-4 Integration**: Generates natural, conversational movie recommendations
- **Modern UI**: Clean, responsive interface built with React and Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS
- **AI/ML**: OpenAI API (text-embedding-ada-002, GPT-4)
- **Database**: Supabase (PostgreSQL + pgvector)
- **RAG Pipeline**: Custom implementation using vector embeddings
- **Language**: JavaScript

## 🧠 How It Works

1. User answers three questions about their movie preferences
2. Responses are converted to vector embeddings using OpenAI
3. Supabase performs similarity search against movie database
4. GPT-4 generates personalized recommendation based on matches
5. User receives tailored movie suggestion with reasoning

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- Supabase account ([Sign up here](https://supabase.com))

### Installation

1. **Clone the repository**

```bash
   git clone https://github.com/blossomobasi/pop-choice.git
   cd pop-choice
```

2. **Install dependencies**

```bash
   npm install
```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_API_KEY=your_supabase_anon_key
   VITE_OPENAI_API_KEY=your_openai_api_key
```

4. **Set up Supabase database**

   Run the following SQL in your Supabase SQL Editor:

```sql
   -- Enable pgvector extension
   CREATE EXTENSION IF NOT EXISTS vector;

   -- Create movies table
   CREATE TABLE movies (
     id BIGSERIAL PRIMARY KEY,
     content TEXT NOT NULL,
     embedding vector(1536)
   );

   -- Create index for faster similarity search
   CREATE INDEX ON movies USING ivfflat (embedding vector_cosine_ops);

   -- Create similarity search function
   CREATE FUNCTION match_movies(
     query_embedding vector(1536),
     match_threshold float,
     match_count int
   )
   RETURNS TABLE (
     id bigint,
     content text,
     similarity float
   )
   LANGUAGE sql STABLE
   AS $$
     SELECT
       movies.id,
       movies.content,
       1 - (movies.embedding <=> query_embedding) AS similarity
     FROM movies
     WHERE 1 - (movies.embedding <=> query_embedding) > match_threshold
     ORDER BY similarity DESC
     LIMIT match_count;
   $$;
```

5. **Run the development server**

```bash
   npm run dev
```

6. **Open your browser**

   Navigate to `http://localhost:5173`

```
## 📊 Badges

![React](https://img.shields.io/badge/React-18.x-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-orange)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-blue)
```
