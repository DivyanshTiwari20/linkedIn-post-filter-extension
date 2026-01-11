// LinkedIn Post Filter

// Categorized Keywords
const FILTERS = {
	ai: [
		"let that sink in",
		"just putting this here for someone who needs to hear it",
		"i was today years old when",
		"here are x lessons i learned",
		"x things nobody tells you about",
		"let's break it down",
		"firstly… secondly… finally",
		"actionable takeaways",
		"step-by-step",
		"game-changer",
		"shift your mindset",
		"if you're struggling with",
		"masterclass",
		"unpopular opinion:",
		"hacking my productivity",
		"leverage",
		"synergy",
		"delve",
		"unleash",
		"tapestry of",
		"pivotal",
		"meticulous"
	],
	cert: [
		"i'm happy to share",
		"excited to share",
		"thrilled to share",
		"i've obtained a new certification",
		"i have officially earned",
		"successfully completed",
		"certificate of completion",
		"proud to announce",
		"grateful to",
		"thank you to",
		"this program helped me",
		"key takeaways:",
		"what i learned:",
		"looking forward to applying this in",
		"professional certificate",
		"credentialed"
	],
	meme: [
		"meme",
		"funny",
		"relatable",
		"lol",
		"lmao",
		"who else",
		"can we just talk about",
		"pov:",
		"nobody:",
		"me when",
		"agree?",
		"thoughts on this?",
		"comment below"
	]
};

let activeFilters = {
	aiFilter: true,
	certFilter: true,
	memeFilter: true
};

// Load filters from storage
chrome.storage.sync.get(['aiFilter', 'certFilter', 'memeFilter'], (result) => {
	activeFilters.aiFilter = result.aiFilter !== false;
	activeFilters.certFilter = result.certFilter !== false;
	activeFilters.memeFilter = result.memeFilter !== false;
	// initial scan after settings load
	scanPosts();
});

// listen for storage changes from popup
chrome.storage.onChanged.addListener((changes) => {
	for (let [key, { newValue }] of Object.entries(changes)) {
		activeFilters[key] = newValue;
	}
	// Deep scan again when settings change
	document.querySelectorAll('[data-filter-processed]').forEach(el => el.removeAttribute('data-filter-processed'));
	scanPosts();
});

function containkeyword(text) {
	const lowerText = text.toLowerCase();

	if (activeFilters.aiFilter && FILTERS.ai.some(k => lowerText.includes(k.toLowerCase()))) return true;
	if (activeFilters.certFilter && FILTERS.cert.some(k => lowerText.includes(k.toLowerCase()))) return true;
	if (activeFilters.memeFilter && FILTERS.meme.some(k => lowerText.includes(k.toLowerCase()))) return true;

	return false;
}

function togglePost(postElement, shouldHide) {
	let placeholder = postElement.querySelector('.linkedin-filter-placeholder');

	if (shouldHide) {
		if (!postElement.style.minHeight || postElement.style.minHeight === '0px') {
			postElement.style.minHeight = postElement.offsetHeight + 'px';
		}

		Array.from(postElement.children).forEach(child => {
			if (!child.classList.contains('linkedin-filter-placeholder')) {
				child.classList.add('linkedin-filter-content-hidden');
			}
		});

		if (!placeholder) {
			placeholder = document.createElement('div');
			placeholder.className = 'linkedin-filter-placeholder';
			placeholder.innerHTML = `
                <div class="linkedin-filter-message">
                    <div class="linkedin-filter-icon"></div>
                    <div class="linkedin-filter-text">
                        <strong>Post Hidden</strong>
                        <p>This post was filtered based on your settings.</p>
                    </div>
                    <button class="linkedin-filter-show-btn">Show Post</button>
                </div>
            `;

			placeholder.querySelector('.linkedin-filter-show-btn').addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				togglePost(postElement, false);
			});

			postElement.appendChild(placeholder);
		} else {
			placeholder.classList.remove('linkedin-filter-content-hidden');
		}

		postElement.classList.add('linkedin-filter-post-container');
	} else {
		Array.from(postElement.children).forEach(child => {
			if (!child.classList.contains('linkedin-filter-placeholder')) {
				child.classList.remove('linkedin-filter-content-hidden');
			}
		});

		if (placeholder) placeholder.classList.add('linkedin-filter-content-hidden');
		postElement.style.minHeight = '';

		let hideAgainBtn = postElement.querySelector('.linkedin-filter-hide-manual-btn');
		if (!hideAgainBtn) {
			hideAgainBtn = document.createElement('button');
			hideAgainBtn.className = 'linkedin-filter-hide-manual-btn';
			hideAgainBtn.innerText = 'Hide again';
			hideAgainBtn.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				togglePost(postElement, true);
			});
			postElement.appendChild(hideAgainBtn);
		} else {
			hideAgainBtn.classList.remove('linkedin-filter-content-hidden');
		}
	}
}

function processPost(postElement) {
	if (postElement.hasAttribute('data-filter-processed')) return;

	const textElement = postElement.querySelector('.update-components-text') ||
		postElement.querySelector('.feed-shared-update-v2__description') ||
		postElement.querySelector('.feed-shared-text');

	if (textElement) {
		const postText = textElement.textContent || textElement.innerText;
		postElement.setAttribute('data-filter-processed', true);

		if (containkeyword(postText)) {
			togglePost(postElement, true);
		} else {
			// Ensure post is shown if filters changed and it no longer matches
			togglePost(postElement, false);
			// clean up placeholder if it exists and shouldn't
			let placeholder = postElement.querySelector('.linkedin-filter-placeholder');
			if (placeholder) placeholder.classList.add('linkedin-filter-content-hidden');
			let hb = postElement.querySelector('.linkedin-filter-hide-manual-btn');
			if (hb) hb.classList.add('linkedin-filter-content-hidden');
		}
	}
}

function scanPosts() {
	const posts = document.querySelectorAll('.feed-shared-update-v2, .fie-impression-container');
	posts.forEach(post => processPost(post));
}

scanPosts();

const observer = new MutationObserver(() => {
	clearTimeout(window.linkedinFilterTimeout);
	window.linkedinFilterTimeout = setTimeout(() => scanPosts(), 500);
});

const feedContainer = document.querySelector(".scaffold-layout__main") || document.querySelector("main") || document.body;
observer.observe(feedContainer, { childList: true, subtree: true });

console.log("LinkedIn post filter v2.0 active :)");
