<script lang="ts">
	import { askWeather } from './data.remote';
</script>

<main class="mx-auto max-w-xl p-6">
	<h1 class="text-2xl font-bold">Ask about the weather</h1>
	<p class="text-gray-700">Enter a location to get the current weather information.</p>

	<form {...askWeather} oninput={() => askWeather.validate()} class="my-6 flex flex-col gap-6">
		<label class="flex flex-col gap-2">
			<div class="font-medium">Location</div>
			<div class="flex flex-col gap-2">
				<input
					{...askWeather.fields.location.as('text')}
					class={[
						'rounded-lg border border-gray-300 px-2 py-1 shadow',
						askWeather.fields.location.issues()?.length ? 'border-red-600' : ''
					]}
				/>
				{#each askWeather.fields.location.issues() as issue}
					<p class="text-sm text-red-600">{issue.message}</p>
				{/each}
			</div>
		</label>
		<button
			type="submit"
			disabled={!!askWeather.pending}
			class="self-start rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
			>Submit</button
		>
	</form>

	{#if askWeather.result?.success}
		<div class="rounded-lg border border-blue-100 bg-blue-50 p-4">
			{askWeather.result.response}
		</div>
	{/if}
</main>
