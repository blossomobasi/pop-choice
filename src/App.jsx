import { useState } from "react";
import PopChoiceIcon from "./assets/pop-choice-icon.svg";
import { createEmbedding, findNearestMovieMatch, getChatCompletions } from "./services";

const App = () => {
	const [firstQuestion, setFirstQuestion] = useState("");
	const [secondQuestion, setSecondQuestion] = useState("");
	const [thirdQuestion, setThirdQuestion] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [recommendation, setRecommendation] = useState("");
	const [error, setError] = useState("");

	async function handleSubmit(e) {
		e.preventDefault();
		setIsLoading(true);
		setError("");
		setRecommendation("");

		try {
			const queryString = `What's your favorite movie and why?: ${firstQuestion} \n Are you in the mood for something new or a classic?: ${secondQuestion} \n Do you wanna have fun or do you want something serious?: ${thirdQuestion}`;

			// Step 1: Create embedding
			const embeddingData = await createEmbedding(queryString);

			// Step 2: Find nearest match
			const movieMatches = await findNearestMovieMatch(embeddingData.embedding);

			// Step 3: Get chat completion
			const chatResponse = await getChatCompletions(movieMatches[0]?.content || "", queryString);

			setRecommendation(chatResponse);
		} catch (err) {
			console.error("Error:", err);
			setError("Sorry, something went wrong. Please try again.");
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<div className="flex justify-center lg:p-10 p-5">
			<div className="w-full max-w-lg flex flex-col items-center">
				<img src={PopChoiceIcon} alt="Logo" />
				<h1 className="carter-one text-5xl mt-2 mb-5">PopChoice</h1>

				{!recommendation && (
					<form onSubmit={handleSubmit} className="w-full">
						<div className="mb-5">
							<label className="block text-lg mb-2">What's your favorite movie and why?</label>
							<textarea
								className="bg-primaryLight rounded-lg p-2 w-full focus-within:outline-none resize-none placeholder:text-black"
								value={firstQuestion}
								onChange={(e) => setFirstQuestion(e.target.value)}
								disabled={isLoading}
								required
							/>
						</div>

						<div className="mb-5">
							<label className="block text-lg mb-2">Are you in the mood for something new or a classic?</label>
							<textarea
								className="bg-primaryLight rounded-lg p-2 w-full focus-within:outline-none resize-none placeholder:text-black"
								placeholder="e.g I want to watch movies that were released after 1990"
								value={secondQuestion}
								onChange={(e) => setSecondQuestion(e.target.value)}
								disabled={isLoading}
								required
							/>
						</div>

						<div className="mb-5">
							<label className="block text-lg mb-2">Do you wanna have fun or do you want something serious?</label>
							<textarea
								className="bg-primaryLight rounded-lg p-2 w-full focus-within:outline-none resize-none placeholder:text-black"
								placeholder="I want to watch something stupid and fun"
								value={thirdQuestion}
								onChange={(e) => setThirdQuestion(e.target.value)}
								disabled={isLoading}
								required
							/>
						</div>

						<button
							type="submit"
							className="bg-secondary text-primary text-3xl font-bold py-2 px-4 rounded w-full mt-5 disabled:opacity-50 disabled:cursor-not-allowed"
							disabled={isLoading}
						>
							{isLoading ? "Finding your perfect movie..." : "Let's Go"}
						</button>
					</form>
				)}

				{/* Loading Indicator */}
				{isLoading && (
					<div className="mt-8 text-center">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary mx-auto"></div>
						<p className="mt-4 text-lg">Analyzing your preferences...</p>
					</div>
				)}

				{/* Error Message */}
				{error && (
					<div className="mt-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg w-full">{error}</div>
				)}

				{/* Recommendation Result */}
				{recommendation && !isLoading && (
					<div className="mt-8 rounded-lg w-full">
						<h2 className="text-2xl font-bold mb-4">Your Movie Recommendation:</h2>
						<p className="text-lg whitespace-pre-line">{recommendation}</p>
						<button
							type="submit"
							className="bg-secondary text-primary text-3xl font-bold py-2 px-4 rounded w-full mt-5 disabled:opacity-50 disabled:cursor-not-allowed"
							onClick={() => {
								setRecommendation("");
								setFirstQuestion("");
								setSecondQuestion("");
								setThirdQuestion("");
							}}
						>
							Go again
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default App;
