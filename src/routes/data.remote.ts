import zod from 'zod';
import { form } from '$app/server';
import { mastra } from '../mastra';

const weatherAgent = mastra.getAgentById('weather-agent');

const AskWeatherSchema = zod.object({
	location: zod.string().min(1, 'Location is required')
});

export const askWeather = form(AskWeatherSchema, async ({ location }) => {
	const response = await weatherAgent.generate(`What is the current weather in ${location}?`, {
		memory: {
			thread: 'weather-queries',
			resource: 'user-id'
		}
	});

	return {
		success: true,
		response: response.text
	};
});
