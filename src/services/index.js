import { openai } from "../client/openai";
import { supabase } from "../client/supabase-client";

export const createEmbedding = async (query) => {
	try {
		const embeddingResponse = await openai.embeddings.create({
			model: "text-embedding-ada-002",
			input: query,
		});

		return {
			content: query,
			embedding: embeddingResponse.data[0].embedding,
		};
	} catch (error) {
		console.error("Error creating embeddings:", error);
	}
};

export const findNearestMovieMatch = async (embedding) => {
	const { data } = await supabase.rpc("match_documents", {
		query_embedding: embedding,
		match_threshold: 0.78,
		match_count: 1,
	});

	return data;
};

export const getChatCompletions = async (text, query) => {
	const chatMessages = [
		{
			role: "system",
			content: `You are an enthusiastic movie expert who loves recommending movies to people. You will be given two pieces of information - some context about movies and a question. Your main job is to formulate a short answer to the question using the provided context. If you are unsure and cannot find the answer in the context, say, "Sorry, I don't know the answer." Please do not make up the answer.`,
		},
	];

	chatMessages.push({
		role: "user",
		content: `Context: ${text} \nQuestion: ${query}`,
	});

	const response = await openai.chat.completions.create({
		model: "gpt-4.1-mini",
		messages: chatMessages,
		temperature: 0.5,
		frequency_penalty: 0.5,
	});

	return response.choices[0].message.content;
};

// Used to create an embedding for the movies data and store in the database
// export const createEmbedding = async (data) => {
// 	try {
// 		const response = await Promise.all(
// 			data.map(async (chunk) => {
// 				const embeddingResponse = await openai.embeddings.create({
// 					model: "text-embedding-ada-002",
// 					input: chunk.content,
// 				});

// 				return {
// 					content: chunk.content,
// 					embedding: embeddingResponse.data[0].embedding,
// 				};
// 			}),
// 		);

// 		const { error } = await supabase.from("movies").insert(response);

// 		if (error) {
// 			console.error("Error inserting data into Supabase:", error);
// 		}
// 	} catch (error) {
// 		console.error("Error creating embeddings:", error);
// 	}
// };
