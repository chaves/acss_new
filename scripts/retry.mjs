// Build-time only. A brief outage of the extranet or its database (restart, maintenance) should not fail
// the public build: each read is tried up to three times, a few seconds apart, before giving up.
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

export async function withRetry(label, task, delays = [5000, 15000]) {
	for (let attempt = 0; ; attempt++) {
		try {
			return await task();
		} catch (err) {
			if (attempt >= delays.length || err?.permanent) throw err;
			console.warn(
				`${label}: attempt ${attempt + 1} failed (${err?.code || err?.message || err?.name || 'UnknownError'}), retrying in ${delays[attempt] / 1000}s`
			);
			await wait(delays[attempt]);
		}
	}
}

// A response the server will give again (4xx) is not worth retrying; 5xx and network errors are.
export async function fetchText(url, timeout = 20000) {
	const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
	if (!response.ok) {
		const err = new Error('HTTP ' + response.status);
		err.permanent = response.status < 500 && response.status !== 429;
		throw err;
	}
	return response.text();
}
