=== WebGears AI Blog Publisher ===
Contributors: webgears
Tags: blog, ai, openai, gemini, content generator
Requires at least: 6.2
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.2.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Turn topics into blog posts with OpenAI or Google Gemini (free tier available): Unsplash images, a key page link and one draft a day.

== Description ==

WebGears AI Blog Publisher turns a list of topics into complete, well-structured blog posts using OpenAI or Google Gemini. Every post is saved as a draft, so you read it before it goes live.

**What makes it different:**

* **A topic queue, not a chat box.** Write your list of topics once. The plugin turns them into finished drafts one by one: with a click, or one a day on schedule. No prompt to type for every post.
* **Every post grows your key page.** Choose the page you want to rank (your shop, a service, your best article) and a phrase. Each new post links to it, so internal linking happens without extra work.
* **Can run at no AI cost.** Works with the free tier of Google Gemini, which is enough for a post a day on a small blog.
* **Finished, not half-done.** Each draft comes with headings, lists and a featured image from Unsplash, in any language you write your instructions in.
* **You stay in control.** Nothing goes live by itself: posts wait as drafts until you publish them.

**Two AI services, your choice:**

* **Google Gemini** — has a free tier for most Google accounts: no credit card, just a key from Google AI Studio. Free use has limits per minute and per day; one post a day fits easily. The plugin checks which Gemini models your key can use and switches to an available one by itself.
* **OpenAI (ChatGPT)** — very steady quality, pay per use (usually cents per post).

**What you get in the free plugin:**

* **Overview** — a "Getting started" checklist that takes you straight to each setting, plus your queue at a glance (waiting, written, failed, next post).
* **Topics** — add topics one per line, search, filter (Waiting / Failed / Written), delete several at once. Generate posts one at a time with a click; failed topics show the reason and a "Try again" button.
* **Links** — Key page link: an internal link from every new post to the page you want to grow (your shop, a service, your best article). You choose the word or phrase that becomes the link. Optional "Read more" line when the phrase is not in the text.
* **Schedule** — daily drafts: one post a day from the queue, written at the hour you choose and saved as a draft. Choose the default category and tags.
* **History** — every attempt, by hand or by the schedule, with the error message when something went wrong.
* **Settings** — the AI service (OpenAI or Google Gemini), your own instructions for the AI, model choice (GPT-4.1, GPT-4o, GPT-5, o-series, Gemini Flash and Pro), Unsplash featured images with smart search words.

No limits on the number or length of posts.

**WebGears AI Blog Publisher Pro** is a separate add-on that adds more automation: AI topic ideas from one keyword, bulk writing, auto-publish, an advanced schedule (several posts a day, chosen days), Pexels and images inside the text, image SEO templates, more links (a list of phrases with backup phrases, internal and external links), WooCommerce category links and related posts. The free plugin works fully without it.

== Installation ==

1. Upload the `webgears-ai-blog-publisher` folder to `/wp-content/plugins/`, or install it from **Plugins → Add New**.
2. Activate the plugin.
3. Open **AI Blog Publisher** and follow the "Getting started" steps: choose OpenAI or Google Gemini and add its key (Settings → AI & Writing), optionally an Unsplash key (Settings → Images), then add topics.
4. Click **Generate** next to a topic, or turn on **Daily drafts** in the **Schedule** tab to have one draft written every day.
5. Open **Posts → Drafts**, read the new post and publish it when you are happy with it.

== Frequently Asked Questions ==

= Which AI service do I need? =

One of the two. For Google Gemini, create a key at [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey). For OpenAI, create a key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys); OpenAI charges standard API usage fees. You can switch at any time in Settings → AI & Writing.

= Is Google Gemini really free? =

Google offers a free tier of the Gemini API for most accounts, with limits per minute and per day that depend on the model and can change. One post is one request (two when the image search words come from AI). Daily limits reset at midnight Pacific time. On the free tier Google may use what you send to improve its products; with billing turned on, it does not. See [rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) and [pricing](https://ai.google.dev/gemini-api/docs/pricing).

= What happens when the Gemini limit is reached? =

The topic is marked "Failed" with a clear message, and you can try it again later with one click. Other topics are not affected.

= The Gemini model I chose is greyed out. Why? =

Not every key can use every model. The plugin asks Google which models your key can use (the answer is kept for 6 hours) and greys out the others. If your chosen model is not available, an available one is used automatically. Click "Check again" under the model list to ask Google right away.

= Do I need an Unsplash account? =

Only if you want featured images. A free Unsplash Developer account gives you a key at [unsplash.com/developers](https://unsplash.com/developers).

= Are posts published automatically? =

No. Posts are saved as drafts. You can turn on the daily schedule to have one draft written every day. The Pro add-on adds auto-publish.

= Can the key page link point to another website? =

No. The key page link is an internal link: it is meant for a page of your own site. Links to other sites are part of "More links" in the Pro add-on.

= Why was the key page link not added to a post? =

The phrase must appear in the text (outside headings and existing links). If you want a link in every post, choose "Add it at the end" under "If the post does not contain the phrase".

= What data is sent to external services? =

Your topic and your instructions are sent to the AI service you chose (OpenAI or Google Gemini) to write the post. A search word taken from the topic is sent to Unsplash to find a photo. Nothing else leaves your site.

== External Services ==

This plugin connects to the following third-party services:

**OpenAI API**
Used only when OpenAI is the chosen AI service: to write the blog post (title and HTML body) for the topic you provide, and — when the image search words come from AI — to choose image search words.
- Data sent: your topic text and the instructions you configure, with your OpenAI API key.
- When: each time a post is written (by hand or by the schedule).
- Service URL: https://api.openai.com/
- Privacy Policy: https://openai.com/policies/privacy-policy
- Terms of Use: https://openai.com/policies/terms-of-use

**Google Gemini API**
Used only when Google Gemini is the chosen AI service: to write the blog post (title and HTML body) for the topic you provide, to choose image search words when they come from AI, and to check which Gemini models your API key can use.
- Data sent: your topic text and the instructions you configure, with your Gemini API key. The model check sends only the API key.
- When: each time a post is written; the model check runs when the Settings page is opened (at most every 6 hours) or when you click "Check again".
- On the free tier, Google may use the content you send to improve its products.
- Service URL: https://generativelanguage.googleapis.com/
- Privacy Policy: https://policies.google.com/privacy
- Terms of Service: https://ai.google.dev/gemini-api/terms

**Unsplash API**
Used to search for and download a featured image for the post.
- Data sent: a search word taken from the topic title.
- Service URL: https://api.unsplash.com/
- Privacy Policy: https://unsplash.com/privacy
- Terms: https://unsplash.com/terms

== Screenshots ==

1. Overview — Getting started steps, your queue and Free vs Pro.
2. Topics — add topics and generate posts one at a time.
3. Links — the key page link to a page of your site.
4. Schedule — one draft a day at the hour you choose.
5. Settings — AI & Writing.

== Changelog ==

= 1.2.1 =
* Fix: the plugin's database tables are created in the format WordPress expects, so later table updates work.
* The daily schedule is now called "Daily drafts", to make clear that scheduled posts are saved as drafts.
* Pro features are no longer listed as greyed-out choices inside working menus; they are described only in their own preview boxes.
* Add-ons can add their own options to the Bulk actions menu of the topics list.
* "Get Pro" buttons in the upgrade banner and in the Free vs Pro comparison; plugin and author links point to the English pages of webgears.net.

= 1.2.0 =
* New: Google Gemini as a second AI service, next to OpenAI. Gemini has a free tier for most Google accounts. Settings explain the free-tier limits in plain words, with links to Google's current limits and prices.
* New: the plugin checks which Gemini models your key can use, greys out the others and switches to an available model by itself. "Check again" asks Google right away.
* New: clear messages for the usual Gemini problems (limit reached, key not accepted, model not available, Google busy).
* Image search words from AI now use the chosen AI service.
* Answers that come back in Markdown are turned into proper HTML.
* New layout: one main screen with tabs Overview, Topics, Links, Schedule and History; Settings (AI & Writing, Images, Help) open from the gear icon or the Settings menu item.
* New: Key page link — an internal link from every new post to the page you want to grow, with an optional "Read more" line when the phrase is missing.
* Links tab: a short explanation of what links in posts do, and sub-tabs (Links in posts, WooCommerce, Link settings) that switch without a reload.
* Topics: a "Topics manager" heading above the list.
* Topics: Pro features (AI topic ideas, bulk writing) are shown as clearly marked previews.
* Schedule tab now also holds the category and tags of new posts.
* Free vs Pro comparison moved to the Overview tab.
* The menu item opens Topics, your everyday screen. Right after installing, and until the AI key and the first topic are added, Overview with the "Getting started" steps opens instead.
* History and Topics show in grey the posts that were deleted or moved to the trash, instead of a broken "Edit" link. History has a button that removes those entries (the posts themselves are not touched).

= 1.1.0 =
* New design. Two parts with one shared header: Posts (your work area) and Settings (set once).
* Posts page: "Getting started" steps that take you straight to the right setting, queue overview with the next post and how long your topics last, topics and history on one page.
* Topics: search, Waiting / Failed / Written filters, select several topics and delete them at once, the reason a topic failed is shown under it.
* Daily schedule: choose the hour (it was always 9:00).
* Settings: one Save button for all tabs, API keys hidden with a Show button, clearer model descriptions, Help tab with a Free vs Pro comparison.
* The old Topics page address redirects to the new Posts page.

= 1.0.7 =
* Fix: The plugin header was damaged, so WordPress did not recognise the plugin.
* Fix: Turning daily scheduling on or off could crash the settings save (white screen / error 500).
* Fix: Settings that are not on the submitted form are no longer wiped on save.
* Fix: GPT-5 and o-series models now work (they need different request parameters and a larger token budget).
* Fix: A cut-off or broken AI response is reported as an error instead of being saved as the post.
* New: Topics that fail are marked "Failed" with a "Try Again" button, so one broken topic no longer blocks the daily schedule.
* New: Only one post is generated at a time — other Generate buttons are locked while a post is being written.
* New: Topics list has pages (50 per page) and filters by status (Pending, Failed, Used).
* Improvement: Manual generation now appears in Publishing History.
* Improvement: Scheduled posts get a real administrator as author when no user is logged in.
* Improvement: Translation-ready JavaScript strings, no inline scripts, more complete uninstall cleanup.
* Removed: "Hybrid" image strategy placeholder (not available yet).

= 1.0.6 =
* Images tab: Purple Pro upgrade balloon at the top of the Images tab (free users only) listing Pexels image source and Hybrid strategy as Pro features.
* Images tab: Hybrid (Pexels + Unsplash) shown as a disabled option in the Image Source dropdown so free users know the feature exists.
* Images tab: Inline warning shown when "Custom keywords" mode is selected but the keywords field is empty, explaining the fallback to "From title" mode. Warning clears as soon as keywords are typed.

= 1.0.5 =
* Images: Unsplash search now fetches up to 30 results from a randomly chosen page (1–3) and picks one at random. Automatic fallback to page 1 if the random page is empty. Greatly reduces repeated images when generating multiple posts on the same topic.

= 1.0.4 =
* Images tab: Image Keyword Mode setting (From title / Custom keywords / AI-powered) — all three modes free.
* Images tab: Custom Keywords textarea (shown when mode is "Custom keywords").
* Images tab: SEO Templates section — Pro-only; free users see upgrade link.
* Pro: SEO Templates — ALT text, attachment title, and caption templates with {topic}, {site_name}, {index} placeholders.
* Pro: Pexels featured image now respects Image Keyword Mode setting.
* Pro: Overview page shows SEO Templates and AI-Powered Keywords feature boxes when Pro is active.

= 1.0.3 =
* Scheduling tab: Auto-Publish (skip draft) checkbox moved inside the Advanced Scheduling block for clearer UX.

= 1.0.2 =
* Images tab: Unsplash API field no longer duplicated when Pro is active (Pro now renders both API fields with toggle JS)
* Scheduling tab: free Auto-Scheduling select hidden when Pro is active (Advanced Scheduling covers all scheduling)

= 1.0.1 =
* Settings: removed redundant Internal Linking tab (settings moved to Link Manager).
* Settings: Unsplash API field now hides when Pexels is selected as image source (Pro).
* Settings: fixed duplicate Images Per Post field when Pro is active.

= 1.0.0 =
* Initial release.

== Upgrade Notice ==

= 1.0.3 =
Auto-Publish setting moved inside Advanced Scheduling for clearer layout.

= 1.0.1 =
Minor settings page improvements and fixes.

= 1.0.0 =
Initial release.
