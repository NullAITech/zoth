/** Plain-language specimen copy for each registry tool. Examples stay inside what that tool ships. */

/** Registry text for the page. The live-image default password stays out of the specimen. */
export function publicDescription(description) {
  return String(description || '')
    .replace(/\s*Live users\s+zoth\s*\/\s*azoth\s*\/\s*root\s+password\s+zoth\.?/gi, '')
    .trim();
}

export const TOOL_BRIEFS = {
  "zoth-memory-vault": {
    does: "Keeps Hermes and Antigravity conversations in one place, then recalls the thread, the friction, and the prompt that worked last time.",
    examples: [
      "Pull a Hermes thread and an Antigravity thread about the same project into one chronicle.",
      "Ask what you were doing last Tuesday when a session ended mid-task.",
      "Find the prompt you already tuned instead of rewriting it from memory.",
      "Mark a recurring friction, such as a harness that keeps dropping context, and read it back later.",
      "Start a new session with a continuity recall so the agent is not introduced to the project again.",
      "Keep a personal prompt playbook next to the chats that produced it.",
      "Separate work by project so a ZothOS note does not bury a shop listing note.",
      "Search past sessions for a decision you made and the reason you gave.",
      "Hand a sanitized brief to the next agent without pasting the whole transcript.",
      "Review a week of sessions and see which patterns repeat.",
      "Keep the vault on the machine that holds the chats, not in a shared cloud notebook.",
      "Open one chronicle when two agents disagree about what you asked for.",
      "Store the playbook entry beside the session that proved it.",
      "Resume after a usage limit by reading the last consolidated state first."
    ]
  },
  "pixel-cast": {
    does: "Mirrors a Google Pixel onto a machine you control, with the screen, the camera, and a wireless ADB link over your Tailscale mesh.",
    examples: [
      "Show a phone screen on a desk display while you demo an Android build you are running.",
      "Bridge the Pixel camera into a local workstation without a cable across the room.",
      "Open a wireless ADB session to a phone that is already on your tailnet.",
      "Watch a touch flow on the device while the logs stay on the computer.",
      "Mirror the phone during a recording so the desktop capture includes the handset.",
      "Check a layout on the real Pixel while the editor stays on the monitor.",
      "Keep the cast on the tailnet so it is not published to the public internet.",
      "Switch between screen share and camera when a shot needs the outside lens.",
      "Pair a second machine in the same tailnet and view the same phone.",
      "Use the cast while the phone stays charging on the far side of the desk.",
      "Confirm a gesture on the device before you ship a mobile layout.",
      "Leave the mirror up during a long on-device test without holding the phone."
    ]
  },
  "aether-observatory": {
    does: "Shows the sockets and Zoth daemons on your machine as a local map, with sound, a flight log, and a note when something looks off.",
    examples: [
      "See which local daemons are listening before you start another one.",
      "Watch a 3D map of live sockets while you bring a stack up.",
      "Hear a change in the sonified telemetry when a process spikes.",
      "Scroll the SQLite flight recorder to the moment a daemon dropped.",
      "Export a diff of the recorder after a test run.",
      "Read the Braille and Bayer HUD when you want the same status without the globe.",
      "Ask the local anomaly pass which socket appeared that was not there an hour ago.",
      "Keep the observatory on loopback so the telemetry never leaves the machine.",
      "Confirm a new MCP server registered without opening every log by hand.",
      "Compare two recorder exports from before and after a config change.",
      "Glance at the constellation during a demo of the local stack.",
      "Use the stdio MCP tools to ask the deck what is listening right now."
    ]
  },
  "adytum-alchemist-ai-workflow": {
    does: "A planning bench that pairs a contemplation deck and offline lessons with a spec gate that rejects a design when the rules say it is not ready.",
    examples: [
      "Lay out a feature with the 22-key deck before you write the spec.",
      "Run a draft architecture through the 15-rule gate and read which rule failed.",
      "Catch a spec that asserts a behavior and then quietly negates it.",
      "Study an offline AI-chemistry lesson without sending the notes off the machine.",
      "Hold a design review where the gate is the checklist, not a slide.",
      "Rewrite a section until the gate stops flagging the negation.",
      "Keep a contemplation card next to the decision it informed.",
      "Compare two spec drafts by the rules each one fails.",
      "Use the deck when a plan is stuck and you need a different cut on the problem.",
      "Teach a new collaborator the house rules by walking one spec through the gate.",
      "Park a rejected spec with the rule number so the next edit starts there.",
      "Separate planning from the build so the gate runs before any code is written."
    ]
  },
  "azoth-local-agent": {
    does: "A loopback agent that can route across engines, call a set of MCP tools, drive a browser sandbox, and run a local Python REPL.",
    examples: [
      "Give the agent a task that stays on 127.0.0.1:8136.",
      "Route one step to a local model and the next to a different engine you already configured.",
      "Let it call among the 36 MCP tools instead of pasting each result back in.",
      "Open the Playwright sandbox against a page you are building.",
      "Drop into the Python REPL for a calculation the chat should not guess.",
      "Keep a keyboard macro in the DuckyScript studio for a demo on a machine you own.",
      "Re-run the same task after you swap engines and compare the trace.",
      "Stop a run by killing the loopback process, because nothing else is holding it.",
      "Use the sandbox to click through a flow you do not want to drive by hand.",
      "Ask for a file transform and check the REPL output before you keep it.",
      "Point a tool call at a daemon you already started on this machine.",
      "Read the route it chose when an answer looks like it came from the wrong model."
    ]
  },
  "sovereign-agent-bridge": {
    does: "Carries agent signals between peers with an encrypted socket protocol and a Simplex mesh, so the message is not a shared chat log.",
    examples: [
      "Send a signal from one local agent to another over the encrypted socket.",
      "Reach a peer on the Simplex mesh when you do not want a central inbox.",
      "Pass a short status between two machines you run.",
      "Keep the bridge as the IPC path instead of dropping secrets into a group chat.",
      "Confirm a peer is up before a long agent handoff.",
      "Separate the signal channel from the model API so the transport is yours.",
      "Relay a ready-state from a daemon to an agent waiting on it.",
      "Use the mesh when the two machines are not on the same LAN.",
      "Drop the link when the task ends so the peer session does not linger.",
      "Read a failed send as a transport problem, not as a model failure.",
      "Pair the bridge with a local agent that should not open its own public port.",
      "Move a handoff note between agents without posting it to a hosted board."
    ]
  },
  "neuro-memory-daemon": {
    does: "A local memory store with a nebula view, so you can see and query what the Zoth memory stack has kept.",
    examples: [
      "Open the 3D nebula and see which memories sit near each other.",
      "Query the store with the zoth-memory CLI instead of browsing files.",
      "Use zoth-neuro-memory when you want the same store from the other entry point.",
      "Look up a fact the agents have already written before you ask them again.",
      "Watch a new memory appear in the view after a session writes it.",
      "Walk the federated viewer when more than one Zoth memory source is attached.",
      "Keep the substrate on the machine that owns the notes.",
      "Show the nebula in a review so people can see the shape of the memory, not a table.",
      "Check that a write landed before you depend on it in the next prompt.",
      "Compare two neighborhoods of the view when a topic has split.",
      "Start from the daemon when Chronicle Vault is the notebook and this is the substrate under it.",
      "Leave the viewer up while a long ingest runs so you can see it fill."
    ]
  },
  "zoth-os": {
    does: "A Debian 13 and KDE Plasma desktop for local AI, with eight named desks, Studio on the image, and Ollama bound to this machine.",
    examples: [
      "Boot the live image when you want the desktop without installing it first.",
      "Land in KDE Plasma 6.3 and use the eight named virtual desktops.",
      "Open the Cockpit desk for Civilization, Bot, and Studio.",
      "Open the AI studio desk for Bolt, Azoth, and Memory.",
      "Open the Recon desk for OSINT, Surface, and Subsweep.",
      "Open the Security desk for HexStrike, Ghidra, and YARA.",
      "Open the Enclave desk for Jail, Egress, and Firewall.",
      "Open the Swarm desk for Multiplexer, Relay, and MCP.",
      "Open the Media desk for shaders, scenes, and ASCII.",
      "Open the Commerce desk for the vault, Etsy, and the router.",
      "Run Ollama on 127.0.0.1 and leave the 163 MCP servers off until you need one.",
      "Put a Samsung or DisplayPort monitor on its own screen with zoth-workspaces.",
      "Use the image's Kali and Parrot tool layout as the starting security desk.",
      "Open Studio v2 from the image while you decide whether to install it.",
      "Carry one ISO between a shop machine and a home machine.",
      "Keep inference on the machine in front of you instead of a hosted endpoint."
    ]
  },
  "vector-search-engine": {
    does: "Lets you try vector search, lexical search, and a hybrid of the two entirely in the browser, including a look at the graph.",
    examples: [
      "Load a small set of notes and query them with the HNSW index.",
      "Cluster the same notes with IVF and see which bucket a query hits.",
      "Run an Okapi BM25 query when the words matter more than the embedding.",
      "Compare a vector hit list with a BM25 hit list on the same question.",
      "Turn on RRF hybrid search and see how the two lists merge.",
      "Inspect the HNSW skip-graph when you want to explain why a neighbor appeared.",
      "Demo retrieval to someone without standing up a database server.",
      "Tune a practice corpus before you commit to a hosted vector store.",
      "Show the brand graph view in a talk about how the index is shaped.",
      "Check a query that should miss, and confirm it does not invent a hit.",
      "Keep the corpus in the tab so the documents are not uploaded.",
      "Use the studio as a scratch index while you write the real schema elsewhere."
    ]
  },
  "deepsearch-research-agent": {
    does: "Runs a multi-source research pass in the browser and keeps the citations, the benchmarks, and the disagreements next to the answer.",
    examples: [
      "Ask a question and read the inline citations beside each claim.",
      "Check a number against the quantitative benchmark step before you repeat it.",
      "Follow the research DAG to see which source fed which claim.",
      "Open the consensus matrix when two sources disagree.",
      "Collect a short brief you can hand to someone without a pile of tabs.",
      "Re-run the same question after you add a source and see what moved.",
      "Keep the pass in the browser when the notes should not go to a research API.",
      "Use the citations to open the underlying page yourself.",
      "Drop a weak source and watch the matrix update.",
      "Prepare a briefing where every figure has a place it came from.",
      "Compare two candidate answers by the sources each one used.",
      "Stop when the consensus view is stable instead of when the prose sounds finished."
    ]
  },
  "promptmaster-studio": {
    does: "Edits a prompt in the browser, lints the structure as you type, and rewrites it toward Claude, ChatGPT, or Gemini.",
    examples: [
      "Paste a prompt and read the AST lint before you send it to a model.",
      "Ask for a Claude rewrite and a ChatGPT rewrite of the same draft.",
      "Request a Gemini rewrite when the target model is different again.",
      "See the tri-model constellation when you want all three rewrites in one view.",
      "Fix a lint warning and watch the tree update.",
      "Save a before-and-after when a prompt starts working.",
      "Strip a rambling instruction down to the constraint that mattered.",
      "Compare how each rewrite treats a format you required, such as JSON.",
      "Lint a system prompt separately from the user prompt.",
      "Teach a teammate why a prompt failed by showing the lint, not a vibe.",
      "Keep the draft in the tab while you iterate.",
      "Use the studio before you paste the prompt into a local agent."
    ]
  },
  "hexstrike-arsenal": {
    does: "A local catalog and a few defensive checks — headers, entropy, a loopback port probe, and a static look at a repo you already have — exposed to agents over MCP.",
    examples: [
      "Browse the local catalog when you need to remember which check exists.",
      "Audit the HTTP headers of a site you operate.",
      "Measure Shannon entropy of a file in a repository you maintain.",
      "Probe a loopback port to see if a daemon you started is listening.",
      "Run the static repository auditor on a checkout you own.",
      "Point an agent at the JSON-RPC MCP server instead of clicking each check.",
      "Compare header results before and after a config change on your server.",
      "Flag a high-entropy blob in your own build output and decide if it belongs there.",
      "Confirm a service is down locally before you blame the agent that calls it.",
      "Keep the arsenal on the machine so the checks are not a hosted scanner.",
      "Re-run the repo auditor after you remove a file you did not mean to commit.",
      "Use the catalog as the map, then open the single check you actually need.",
      "Record the header report next to a release so you know what shipped.",
      "Ask the MCP tools for the entropy of one path rather than scanning by hand."
    ]
  },
  "envguard-secrets-vault": {
    does: "Scans env files for secrets, then can lock them in a local vault with a passphrase, a recovery split, and a reminder to rotate.",
    examples: [
      "Scan a .env in a repo you are about to commit.",
      "Lock a secret in the vault with the PBKDF2 and AES-256-CTR wrap.",
      "Split recovery with the Shamir quorum so one person does not hold the whole key.",
      "Set a TTL and let the sentinel remind you the secret is due to rotate.",
      "Open the vault from an agent through the stdio MCP tools.",
      "Confirm a scan is clean before a pull request.",
      "Move a token out of a shell history note and into the vault.",
      "Recover a secret with the quorum when the person who wrapped it is away.",
      "Rotate a key and keep the previous wrap until the new one is in use.",
      "Scan a second env file that a deploy script generated.",
      "Keep the vault file on the machine that uses the secret.",
      "Show a teammate the scan output without showing them the secret itself."
    ]
  },
  "jwt-inspector-guard": {
    does: "Decodes and checks JWTs you issued, including HMAC and public-key signatures, DPoP proofs, and whether an HMAC secret you chose is weak.",
    examples: [
      "Paste a token from your own API and read the header and claims.",
      "Verify an HS256, HS384, or HS512 token with the secret you used to sign it.",
      "Verify an RS256 or ES256 token against a JWK you publish.",
      "Check a DPoP proof you generated against the RFC 9449 flow in the studio.",
      "Test whether an HMAC secret you chose shows up in the studio word list, then replace it.",
      "Run the CVE linter against a token setup you are about to ship.",
      "Compare two tokens from your staging and production issuers.",
      "Confirm an expiry claim before you blame the client.",
      "Show a teammate the decoded claims without asking them to trust a hosted decoder.",
      "Call the same checks from an agent through the MCP server.",
      "Reject a token in review because the algorithm is not the one you allow.",
      "Keep the token in the browser tab so it is not sent to a decode website."
    ]
  },
  "payload-entropy-studio": {
    does: "Draws the entropy of a payload you already have, walks an encoded layer back, and drafts a WAF rule for a pattern you choose to block.",
    examples: [
      "Plot the Shannon waveform of a file captured on an app you run.",
      "Slide the 32-byte window across a region that looks packed.",
      "Unfold one encoding layer on a sample you are allowed to inspect.",
      "Draft a WAF rule for a pattern you saw in your own logs.",
      "Compare the waveform of a clean upload with one your server rejected.",
      "Export the picture of the waveform for a write-up of your own incident.",
      "Check a build artifact you produced to see if a section is unexpectedly flat or dense.",
      "Use the deobfuscator only far enough to name the encoding, then stop.",
      "Hand the draft rule to the proxy you operate and tune it there.",
      "Keep the sample in the browser.",
      "Show the waveform in a review so the packed region is visible.",
      "Re-plot after you change the sample so you can see the window move."
    ]
  },
  "web-security-guard": {
    does: "Checks security headers and a TLS certificate for a site you run, then helps you write a content security policy and a subresource hash.",
    examples: [
      "Audit the security headers on a host you administer.",
      "Read the TLS certificate and its dates before a renewal week.",
      "Generate a CSP Level 3 policy for a page you are about to ship.",
      "Hash a script you host and drop the SHA-384 SRI value into the tag.",
      "Re-check headers after the policy deploys.",
      "Compare staging and production header sets.",
      "Catch a missing frame or referrer policy on a site you just launched.",
      "Keep the check in the browser while you edit the policy.",
      "Show the shield summary in a release review.",
      "Hash a second asset when the page loads more than one script.",
      "Confirm the certificate name matches the host you think you are on.",
      "Use the header report as the checklist for a config change."
    ]
  },
  "polyglot-framework-exporter": {
    does: "Scaffolds a small project in one of 13 frameworks in the browser, transpiles a component, and packs the result into a zip.",
    examples: [
      "Start a project skeleton in the framework you are about to try.",
      "Switch the same component across two of the 13 targets and diff the output.",
      "Transpile a component with the AST pass instead of rewriting it by hand.",
      "Download the PKZIP bundle and open it locally.",
      "Sketch a component once, then export the variant a teammate asked for.",
      "Avoid standing up thirteen toolchains just to see the shape of each app.",
      "Keep the scaffold in the tab until you decide it is worth a repo.",
      "Export a second zip after you rename the component.",
      "Hand the zip to someone who does not have the studio open.",
      "Check that the transpiler kept the props you marked.",
      "Use it as a teaching view of how the same idea looks in another framework.",
      "Drop the zip into an empty folder and follow that framework's usual start."
    ]
  },
  "aeo-graph-engine": {
    does: "Builds Schema.org JSON-LD for a page, checks it against the vocabulary, and can crawl the page you are optimizing for answer engines.",
    examples: [
      "Generate an @graph for a page you publish.",
      "Run the vocabulary checker and fix a typo it suggests.",
      "Crawl the live page and see which entities it can actually read.",
      "Export the graph for an MCP client you use in-house.",
      "Add a second entity and watch the graph connect.",
      "Compare the markup you wrote with the markup the crawler found.",
      "Correct a type that is not in Schema.org before you ship the tag.",
      "Keep the work in the browser while you edit the page.",
      "Prepare the JSON-LD for a product page and a FAQ on the same URL.",
      "Re-crawl after the deploy to confirm the tag is live.",
      "Show the graph in a review so the relationships are visible.",
      "Use the suggestion list as the edit list, one typo at a time."
    ]
  },
  "cwv-speed-engine": {
    does: "Measures Core Web Vitals on a page you are building and rewrites the DOM you give it toward a faster load, including a PWA manifest.",
    examples: [
      "Read LCP, INP, and CLS for a page you host.",
      "Run the DOM speed transformer on a snippet you pasted from that page.",
      "Generate a PWA manifest while you are already looking at the weight of the page.",
      "Watch the tachometer when you want a single read of how heavy the page feels.",
      "Compare a before and after of the transformed markup.",
      "Catch a layout shift cause in the diagnostic before you restyle.",
      "Keep the trace in the browser.",
      "Export the manifest and drop it into the same project.",
      "Re-measure after you remove an asset the transformer flagged.",
      "Show the gauge in a performance review.",
      "Use the diagnostic on a landing page and a tool page that share a header.",
      "Decide whether the page needs a manifest or just fewer blocking assets."
    ]
  },
  "vision-gesture-control": {
    does: "Tracks one hand in the browser, draws in the air, and can pass that gesture stream to an MCP agent.",
    examples: [
      "Wave a hand and confirm the 21 joints are tracking.",
      "Draw in the air and keep the stroke on the canvas.",
      "Use a gesture as the click so you can present without touching the trackpad.",
      "Connect the stream to an MCP agent that should react to the pose.",
      "Practice a gesture mapping before you bind it to a real action.",
      "Demo touchless control in a room where the keyboard is across the table.",
      "Watch the 3D hand when the tracking drifts and re-seat the camera.",
      "Keep the camera feed in the browser tab.",
      "Show the joint view to explain how a pose is recognized.",
      "Stop the camera when the demo is over.",
      "Try the same gesture with the other hand.",
      "Use the air drawing as a sketch you do not need to save as a file."
    ]
  },
  "vaelor-network": {
    does: "Runs a local Layer-1 node for zero-fee transfers, useful-work minting, escrows, and invoices between accounts you set up.",
    examples: [
      "Start the account-lattice node and create two accounts you control.",
      "Send a zero-fee micro-block from one of your accounts to the other.",
      "Mint with the proof-of-useful-work path on work you actually ran.",
      "Open a protected escrow between two accounts you are testing.",
      "Issue a merchant invoice from an account you use as the shop.",
      "Read the DAG when you want to see the block that settled.",
      "Keep the node on a machine you administer.",
      "Reconcile an invoice against the escrow that paid it.",
      "Use a test pair of accounts before you point a real counterparty at the node.",
      "Show the settlement to someone as the receipt, not a screenshot of a balance.",
      "Leave fees at zero for the small transfers the lattice is for.",
      "Stop the node when the test books are done."
    ]
  },
  "subsweep-lead-scanner": {
    does: "Looks up public DNS, tech fingerprints, and lead notes for a domain you are allowed to study, and keeps the lookup in the browser.",
    examples: [
      "Run passive DNS discovery on a domain you operate.",
      "Read the tech-stack fingerprint of a site you just shipped.",
      "Review the radar view of names under a zone you control.",
      "Collect executive-lead notes that are already public for an account you work.",
      "Compare this week's fingerprint with last week's on your own host.",
      "Check a domain before you point a campaign at it.",
      "Keep the lookup in the browser so the query is not a hosted recon log.",
      "Export the notes into the brief you are writing for that account.",
      "Confirm a subdomain you forgot is still resolving.",
      "Use the radar in a meeting about your own surface.",
      "Drop a name that is not yours from the session.",
      "Re-run after a DNS change you made and see what moved."
    ]
  },
  "omnipost-social-engine": {
    does: "Formats a post, splits a long thread, and scores how likely it is to travel, in the browser, with an MCP hook if an agent should help.",
    examples: [
      "Paste a long note and split it into a thread that fits the network.",
      "Read the virality score and the reason it moved.",
      "Rewrite one post for two networks without leaving the tab.",
      "Hand the draft to an MCP agent you already trust for a tighter version.",
      "Compare two openings by their scores.",
      "Keep a campaign draft local until you are ready to post it yourself.",
      "Use the beacon view when you want to see the shape of the thread.",
      "Cut a paragraph the splitter marked as its own post.",
      "Check the character fit before you paste into the real composer.",
      "Prepare a week's posts in one sitting and copy them out one at a time.",
      "Score a draft after you remove the ask, and see if the score was only the ask.",
      "Leave the MCP hub disconnected when you want to edit alone."
    ]
  },
  "cron-rhythm-studio": {
    does: "Parses a cron expression, shows the week it will fire, and translates it to Kubernetes, GitHub Actions, EventBridge, or systemd.",
    examples: [
      "Paste a crontab line and read the AST instead of guessing the fields.",
      "Look at the 24×7 heatmap and see the hours the job actually runs.",
      "Read the countdown to the next fire.",
      "Transpile the same schedule to a Kubernetes CronJob.",
      "Transpile it to a GitHub Actions cron.",
      "Transpile it to an AWS EventBridge schedule.",
      "Transpile it to a systemd OnCalendar expression.",
      "Catch an every-minute expression before it hits production.",
      "Compare two schedules on the same heatmap.",
      "Show the chronometer in a review of a backup job.",
      "Fix the day-of-week field and watch the heatmap change.",
      "Copy the dialect you need and leave the others."
    ]
  },
  "certpath-roadmap-studio": {
    does: "Plans a certification path across 137 credentials and eight roles, with a velocity range and a plain look at cost and overlapping skills.",
    examples: [
      "Pick a role and see the credential DAG that leads to it.",
      "Choose among the eight role roadmaps when you have not picked a title yet.",
      "Run the Monte Carlo view and read the P50, P80, and P95 time ranges.",
      "Compare the fee and the skill overlap of two credentials that look similar.",
      "Drop a cert you already hold and watch the path shorten.",
      "See which credential unlocks the most of the remaining graph.",
      "Export the plan through the MCP tools into an agent you use for study notes.",
      "Show the ROI line to someone paying for the exams.",
      "Build a path that skips a vendor you do not want to depend on.",
      "Re-run the velocity sim with fewer hours a week.",
      "Keep the plan in the browser while you decide.",
      "Use the overlap engine to avoid paying twice for the same skill."
    ]
  },
  "pwa-manifest-builder": {
    does: "Writes a Progressive Web App manifest, a service worker, and an offline cache plan, then zips them for a project you are shipping.",
    examples: [
      "Fill in the name, colors, and icons for an app you are about to install.",
      "Compile a service worker for the routes that should work offline.",
      "Design the cache list before you guess which files the worker should keep.",
      "Export the production zip and drop it into the project.",
      "Add a maskable icon and preview the manifest again.",
      "Mark an API route as network-only so the worker does not cache it.",
      "Rebuild the zip after you change the start URL.",
      "Hand the manifest to the speed studio if you are also chasing vitals.",
      "Check the icon sizes before a store-style install prompt.",
      "Keep the generator in the browser while the app repo stays local.",
      "Write a second cache plan for a docs section that rarely changes.",
      "Read the worker output before you register it on the real origin."
    ]
  },
  "regex-droid-builder": {
    does: "Builds a regular expression visually, shows the railroad diagram, emits code in several languages, and flags patterns that can lock up on bad input.",
    examples: [
      "Assemble an expression from the visual pieces instead of from memory.",
      "Read the AST breakdown when a group is not capturing what you think.",
      "Look at the railroad diagram and walk a sample through it.",
      "Generate the same pattern in the language your project uses.",
      "Run the ReDoS guardian before you ship a pattern against user input.",
      "Test a string that should match and one that should not.",
      "Name a group and see it appear in the generated code.",
      "Simplify a branch the diagram shows is unreachable.",
      "Keep the pattern in the tab until the tests pass.",
      "Show the railroad in a review so the expression is readable.",
      "Catch a nested quantifier the guardian marks before it hits a log line.",
      "Copy the generated snippet into the file that needs it."
    ]
  },
  "schema-illustrator-studio": {
    does: "Draws an entity-relationship diagram in the browser and emits the same schema as TypeScript, Pydantic, Prisma, SQL, or GraphQL.",
    examples: [
      "Sketch two tables and the line between them.",
      "Export TypeScript types for the app side.",
      "Export Pydantic models for the Python side.",
      "Export Prisma for the project that already uses it.",
      "Export SQL DDL you can review before you migrate.",
      "Export GraphQL types when the API is a graph.",
      "Rename a column once and regenerate every target.",
      "Show the ERD in a design review.",
      "Add a relation and check that each exporter still agrees.",
      "Keep the diagram in the browser until the schema is settled.",
      "Diff the SQL against the migration you were about to write by hand.",
      "Use one picture for a team that does not share a single ORM."
    ]
  },
  "zoth-webgen": {
    does: "The older door into Zoth Bolt: a full-stack workbench on this machine, with many providers, local Ollama, CLI agents, MCP tools, and a Netlify deploy button.",
    examples: [
      "Open the workbench on 127.0.0.1:5173 and start a page from a prompt.",
      "Pick one of the 19 or more providers you have already keyed.",
      "Switch that prompt to local Ollama when the work should stay on the machine.",
      "Hand a step to a CLI agent you already run, such as Hermes or a code CLI.",
      "Call an MCP tool from the workbench instead of leaving the tab.",
      "Deploy the result to Netlify with the one-click path when you are ready.",
      "Use this alias when an old link still says webgen.",
      "Keep the provider key in the workbench config, not in the page you generate.",
      "Generate a first draft, then edit the files before you deploy.",
      "Compare a cloud provider pass with an Ollama pass on the same prompt.",
      "Stop at the local preview when you do not want a public URL yet.",
      "Treat webgen and Bolt as the same app, and use Bolt's motion and icon tools when you need them."
    ]
  },
  "zoth-swarm-multiplexer": {
    does: "Runs up to 21 agent terminals at once, swaps the AI harness in a terminal, and streams what each one is doing.",
    examples: [
      "Open several terminals and give each one a different piece of the same project.",
      "Swap the harness in a terminal without closing the working directory.",
      "Point a terminal at a folder with the PWD control.",
      "Watch the SSE telemetry when you want to know which terminal is busy.",
      "Stop one terminal without stopping the other twenty.",
      "Keep the multiplexer as the place you look, instead of twenty-one windows.",
      "Restart a harness that stalled and leave the rest running.",
      "Use a quiet terminal as the one that only watches logs.",
      "Confirm the working directory before a terminal runs a write.",
      "Read the telemetry after a run to see which agent finished.",
      "Cap the swarm at the number of tasks you can actually review.",
      "Shut the daemon down when the parallel work is done."
    ]
  },
  "webmcp-protocol-inspector": {
    does: "Inspects Model Context Protocol JSON-RPC in the browser, dispatches a tool schema, and can play the Zoth OS bare-metal video beside it.",
    examples: [
      "Paste a JSON-RPC message and read the method and params.",
      "Check a tool schema before an agent is allowed to call it.",
      "Dispatch a tool description and see the shape the agent will be given.",
      "Compare two schemas when a server updated a tool.",
      "Play the bare-metal video when you want the OS context next to the protocol.",
      "Catch a malformed response in the inspector before it hits an agent.",
      "Keep the capture in the browser.",
      "Use the inspector while you write a new MCP server.",
      "Show a teammate the exact frame the agent sent.",
      "Step through a list-tools result and a tools-call result side by side.",
      "Confirm the protocol version in the message matches what you implement.",
      "Leave the video collapsed when you only need the RPC view."
    ]
  },
  "anderson-security-sentinel": {
    does: "Watches the perimeter of a workstation you own: your enrolled face, nearby Wi-Fi, a USB plug-in, and a Bluetooth device that leaves.",
    examples: [
      "Enroll your own face so the desk can tell when you are the one sitting there.",
      "Lock the session when the enrolled face leaves the camera you set up.",
      "Read the Wi-Fi tomography view of the room you are working in.",
      "Trip an alert when a USB device is plugged into this machine.",
      "Use BLE proximity so the desk notices when your own beacon walks away.",
      "Open the SHA-256 dossier of an event on this workstation.",
      "Ask the stdio MCP tools whether the perimeter is quiet.",
      "Keep the daemon on loopback at port 8103.",
      "Review a false trip and see which sensor fired.",
      "Turn a sensor off when you are presenting and the camera should not lock the screen.",
      "Check the dossier after someone borrows the machine you enrolled.",
      "Leave the sentinel running only on the desk it was installed to protect."
    ]
  },
  "badge3d-coin-generator": {
    does: "Makes a 3D coin, medallion, or relief badge in the browser, exports a printable mesh, and can slice it to Marlin G-code.",
    examples: [
      "Design a coin face with the procedural metal lighting.",
      "Switch to a medallion when the piece should read across a room.",
      "Raise a relief badge from artwork you provide.",
      "Export a watertight STL for a printer you run.",
      "Export OBJ or GLB when the mesh is going into another tool.",
      "Slice to Marlin G-code for a machine that speaks Marlin.",
      "Call the same studio from an agent with the stdio MCP tools.",
      "Preview under the PBR light before you commit to a print.",
      "Keep the work on port 8084 and in the browser.",
      "Make a second colorway of the same relief.",
      "Check the mesh is a single watertight shell before a long print.",
      "Hand the G-code to the printer you calibrated, and leave the studio open for the next badge."
    ]
  },
  "robots-txt-auditor": {
    does: "Parses a robots.txt you publish, simulates the big crawlers against it, and flags drift from the policy you meant.",
    examples: [
      "Paste the robots.txt from a site you operate.",
      "Simulate Googlebot, GPTBot, ClaudeBot, PerplexityBot, and Applebot against those rules.",
      "See which path each crawler is allowed to fetch.",
      "Turn on the drift shield when the live file no longer matches the policy you saved.",
      "Test a disallow before you deploy it.",
      "Confirm a sitemap line is present.",
      "Compare two drafts of the file in the same auditor.",
      "Show the crawler matrix in a review of a launch.",
      "Catch a rule that blocks a page you meant to leave open.",
      "Keep the check in the browser.",
      "Re-audit after the file is deployed.",
      "Use the RFC 9309 parse to explain a rule to someone who does not write robots files."
    ]
  },
  "city-desk": {
    does: "Writes a finished local-service page for one trade and one city, and can do that a thousand times from the same studio.",
    examples: [
      "Generate a page for one trade in one city you actually serve.",
      "Switch the trade and keep the city to see the next page in the set.",
      "Walk the live customizer and change the offer before you export.",
      "Export a multi-size ICO with the page.",
      "Build toward the studio's set of 20 trades and 50 cities when you cover that many.",
      "Read one page out loud and fix a line that sounds like a template.",
      "Export the pro bundle for the pages you are ready to publish.",
      "Keep a city you do not serve out of the batch.",
      "Compare two cities side by side and edit the one that is thin.",
      "Use the customizer to set the phone and the service area you really have.",
      "Regenerate a single page after the offer changes, not the whole thousand.",
      "Preview the page as a visitor from that city would read it.",
      "Check the icon sizes before you attach the bundle to the site.",
      "Start with five cities you know before you scale the set."
    ]
  },
  "agent-egress-sentinel": {
    does: "Sits on the machine as the HTTP proxy your agents must use, reads the name they are about to open, and blocks private-network tricks.",
    examples: [
      "Point an agent at the egress proxy on port 8195 so its web calls pass through you.",
      "Read the TLS ClientHello name before the proxy relays the connection.",
      "Block a request that aims at a private address the agent should not reach.",
      "Watch the domain radar on port 8095 while a task runs.",
      "Ask the stdio MCP server which hosts the agent touched.",
      "Deny a host that is not on the list you allow for this task.",
      "Confirm a failed call was the guard, not the remote site.",
      "Keep the proxy on the same machine as the agent.",
      "Review the radar after a long run and remove a host you did not expect.",
      "Use the SSRF guard when an agent fetches a URL a user supplied to your app.",
      "Turn the proxy off only when you are sure the agent has no network step.",
      "Log the names, not the page bodies, when you only need to know where it went."
    ]
  },
  "agent-mock-twin": {
    does: "Replays API traffic from your own recordings so an agent can be tested offline, with chaos switches when you want the mock to misbehave.",
    examples: [
      "Load a HAR you recorded from an API you call.",
      "Match a request with an OpenAPI template so path parameters still resolve.",
      "Run an agent against the mock on 127.0.0.1:8097 and spend no model tokens on the API.",
      "Store replays in the SQLite WAL file between CI runs.",
      "Flip a chaos control and see the agent handle a slow or failed response.",
      "Call the mock from the stdio MCP tools.",
      "Add a recording after the upstream API changes a field you depend on.",
      "Keep the twin offline so CI does not hit the real vendor.",
      "Diff two replays when a response you recorded no longer matches the spec.",
      "Use a deterministic replay when a flaky test was really a live API.",
      "Point only the agent under test at the twin, and leave production on the real host.",
      "Clear a cassette when it has gone stale."
    ]
  },
  "agent-prompt-firewall": {
    does: "A local proxy in front of your model that flags prompt injection, redacts secrets before they are stored, and keeps a tamper-evident log.",
    examples: [
      "Send agent prompts through the proxy on port 8198.",
      "Read a detection when a user message tries to override the system instructions.",
      "Watch the de-obfuscation layers flag a message that was encoded to hide the instruction.",
      "Redact a secret or a personal detail before the prompt is written to disk.",
      "Open the hash-chained ledger and see that an earlier row has not been edited.",
      "Watch the live radar on port 8098 during a test conversation.",
      "Ask the MCP tools for the last blocked message.",
      "Tune the proxy on prompts from your own app, not on someone else's traffic.",
      "Confirm a false positive and let that phrasing through.",
      "Keep the model call on the machine so the firewall sees it first.",
      "Export a ledger row for a review of what the agent was told.",
      "Turn the redactor on before you store transcripts that may contain keys."
    ]
  },
  "wcag-contrast-guard": {
    does: "Checks color pairs against WCAG 2.2 and APCA, simulates colorblindness, and helps you pick a palette and a focus style that hold up.",
    examples: [
      "Test the text and background pair on a page you are shipping.",
      "Read both the WCAG AA and AAA results for the same pair.",
      "Switch to APCA when you want the newer contrast number beside the WCAG one.",
      "Simulate colorblindness on a chart you designed.",
      "Check the focus indicator against the surface it sits on.",
      "Generate a harmonic palette from a brand color you already use.",
      "Fix a muted gray that fails on the ivory background.",
      "Re-test the pair in dark mode.",
      "Compare two golds and keep the one that passes on both themes.",
      "Show the simulation in a design review.",
      "Check a link color separately from the body color.",
      "Keep the studio in the browser while you edit the CSS variables."
    ]
  },
  "agent-flight-recorder": {
    does: "Records what an agent did into a local log you can scrub through, with a hash chain so a row cannot be quietly changed.",
    examples: [
      "Record a run into the WAL database on 127.0.0.1:8104.",
      "Scrub the timeline to the step where the agent wrote a file.",
      "Check the SHA-256 chain when you need to know the log was not edited later.",
      "Watch the live cockpit while the agent is still running.",
      "Export HTML for a person who will not open the database.",
      "Export JSON, CSV, or Markdown for the notes you already keep.",
      "Ask the MCP tools for the last recorded step.",
      "Compare two runs of the same task.",
      "Keep the recording on the machine that ran the agent.",
      "Use the export in a review of a bad run.",
      "Confirm the recorder is up before a long unattended task.",
      "Stop the recording when the session contains something you do not want to keep."
    ]
  },
  "agent-capsule-jail": {
    does: "Runs an agent command in a bubblewrap jail on your machine, with time, memory, and process caps, and writes a receipt for what changed.",
    examples: [
      "Start the jail daemon on 127.0.0.1:8105 before a command you do not fully trust from an agent.",
      "Set a timeout so a stuck command dies.",
      "Cap memory and process count for that run.",
      "Strip secrets from the environment the command can see.",
      "Read the filesystem diff after the command exits.",
      "Keep the SHA-256 receipt with the run.",
      "Re-run the same command outside the jail only after the diff looks right.",
      "Use the jail for a package install the agent suggested, on a machine you can reset.",
      "Confirm the command could not read a directory you left outside the jail.",
      "Show the receipt in a review of what the agent was allowed to do.",
      "Stop the daemon when you are done with sandboxed runs.",
      "Pair the jail with the policy auditor when a lease should be the thing that allows the command."
    ]
  },
  "agent-policy-auditor": {
    does: "Issues short, signed leases for what an agent may read, write, open, or spend, and checks a manifest against common AI security baselines.",
    examples: [
      "Issue an FS_READ lease for one directory and a short time window.",
      "Refuse an FS_WRITE lease that tries to climb out of that directory.",
      "Grant NET_EGRESS only to the host the task needs.",
      "Require a SHELL_EXEC lease before a command runs.",
      "Set a TOKEN_BUDGET lease in USD and watch the quota guard.",
      "Sign the lease with HMAC-SHA256 so the agent cannot extend it quietly.",
      "Audit a manifest against the OWASP LLM Top 10 notes in the tool.",
      "Audit the same manifest against the NIST AI RMF checks in the tool.",
      "Call the four MCP tools from the agent that must ask for a lease.",
      "Expire a lease and confirm the next call fails.",
      "Keep the auditor on 127.0.0.1:8106.",
      "Review the leases you issued at the end of the day and revoke the wide ones."
    ]
  },
  "etsy-pod-forge": {
    does: "Lays out print-on-demand art at 300 DPI, builds a lifestyle mockup, and checks an Etsy title, tags, and the offsite-ad fee before you list.",
    examples: [
      "Start a design in one of the five cadres.",
      "Export the canvas at 300 DPI for the printer.",
      "Render a 1400px lifestyle mockup of the piece.",
      "Run the title through the 140-character auditor.",
      "Fill 13 tags and read which ones the auditor dislikes.",
      "Compare 0%, 12%, and 15% Offsite Ads against the same price.",
      "Pull a prompt from the 53-recipe vault and edit it for this product.",
      "Call the studio from an agent with the six MCP tools.",
      "Redo the mockup after you change the ink color.",
      "Check the margin again after you raise the shipping you actually pay.",
      "Keep a recipe that worked so the next listing starts there.",
      "Stop before you publish a listing the auditor still flags."
    ]
  },
  "etsy-connector": {
    does: "Talks to the Etsy API you authorize, audits tags and fees, and builds the Printify or Gelato payload for an order you are fulfilling.",
    examples: [
      "Connect an Etsy shop you own through Open API v3.",
      "Audit a listing's 13 tags against the SEO check.",
      "Run the fee and break-even math at 0%, 12%, and 15% Offsite Ads.",
      "Build a Printify payload for an order you are about to send.",
      "Build a Gelato payload for the same order and compare them.",
      "Use the eight MCP tools from Antigravity on a shop you manage.",
      "Read a listing you already published before you edit it.",
      "Recalculate break-even after a supplier price change.",
      "Keep the API token in the connector, not in a screenshot.",
      "Draft the payload and send it only when the order is real.",
      "Check a second listing that shares the same artwork.",
      "Use the fee engine before you promise a margin in a listing description."
    ]
  },
  "mcp-lens": {
    does: "Watches stdio and SSE traffic between your agent and an MCP server, weighs the tokens, and lets you try a tool call in a playground.",
    examples: [
      "Attach the sniffer to a stdio server you are developing.",
      "Watch an SSE stream from a server you run.",
      "Read the token weight of a tool result before you leave it in the prompt.",
      "Invoke a tool in the playground with arguments you choose.",
      "Compare two calls that returned very different sizes.",
      "Catch a schema mismatch in the live traffic.",
      "Keep the capture local.",
      "Show the trace to someone debugging the same server.",
      "Drop a noisy tool from the agent after the lens shows it dominates the tokens.",
      "Replay a call in the playground after you change the server.",
      "Confirm the server advertised the tool the agent tried to call.",
      "Stop the sniffer when the session includes a secret you do not want on screen."
    ]
  },
  "agent-budget-sentinel": {
    does: "Stops an agent when the token bill would cross a limit you set, and records the spend in a local ledger.",
    examples: [
      "Set a ceiling before a long agent run.",
      "Route the model call through the inline proxy on port 8111.",
      "Watch the cl100k_base count trip the breaker.",
      "Read the SQLite ledger on port 8110 after the run.",
      "Ask the MCP server what the run has spent so far.",
      "Block a request the SSRF check rejects.",
      "Compare today's ledger with yesterday's.",
      "Raise the ceiling only for a run you are watching.",
      "Keep the sentinel on the machine that pays the API bill.",
      "Use the breaker in CI so a loop cannot run all night.",
      "Export a ledger row when you need to explain a charge.",
      "Confirm the proxy is in front of the key before you start the agent."
    ]
  },
  "agent-gods-eye": {
    does: "A local radar for internet-facing hosts you are responsible for, with a globe, an offline demo mode, and an export of what it found.",
    examples: [
      "Query a host or range you administer.",
      "Use the RFC 5737 demo mode when you want the globe without a live lookup.",
      "Read open ports on a machine you operate.",
      "Watch the SSE feed while a scan of your range runs.",
      "Export JSON or CSV of the result for your own notes.",
      "Use the TUI when you are on a console.",
      "Ask the MCP tools for the last result.",
      "Reject an address the SSRF and IP checks will not accept.",
      "Compare this week’s export with last week’s for the same host you own.",
      "Keep the daemon on 127.0.0.1:8112.",
      "Show the globe in a review of your own surface.",
      "Leave demo mode on until you have a reason to query a live address you control."
    ]
  },
  "shopify-connector": {
    does: "Syncs products with a Shopify shop you administer, can translate an Etsy listing across, and shows the net profit of a price you set.",
    examples: [
      "Connect a Shopify store you manage with the GraphQL Admin API.",
      "Pull a product you already sell and read the fields the connector sees.",
      "Transpile an Etsy listing you own into a Shopify product draft.",
      "Run the net profit simulator on a price you are considering.",
      "Use the Antigravity MCP tools against that same shop.",
      "Update a variant after the simulator says the margin is thin.",
      "Keep the Admin token in the connector config.",
      "Sync only the products you marked, not the whole catalog, when you are testing.",
      "Compare an Etsy price and a Shopify price on the same item.",
      "Re-run the simulator after a shipping change.",
      "Read the draft before you publish it on Shopify.",
      "Use the connector for a shop you own, and leave client stores to their own keys."
    ]
  },
  "printify-connector": {
    does: "Calls the Printify API for a shop you connected, checks artwork DPI, and applies the 20% premium margin to a price you are setting.",
    examples: [
      "Connect a Printify account you use for fulfillment.",
      "Look up a product that account can print.",
      "Run the 20% premium margin calculator on your cost.",
      "Audit a file you are about to upload for DPI.",
      "Call the shop from the Antigravity MCP tools.",
      "Replace an artwork file the auditor rejected.",
      "Price a second variant with the same calculator.",
      "Keep the API token on the machine that creates the products.",
      "Confirm the printable area before you send a full-bleed image.",
      "Read an existing product back before you edit it.",
      "Use the margin figure in the listing only after the DPI check passes.",
      "Disconnect the account when you are done testing."
    ]
  },
  "gelato-connector": {
    does: "Creates Gelato products and orders for an account you connected, routes among local print hubs, and checks bleed, currency, and margin.",
    examples: [
      "Connect a Gelato account you fulfill with.",
      "Create a product through the Product v3 API.",
      "Build an order through the Order v4 API for a sale you made.",
      "Route the print to one of the 10 bundled local hubs.",
      "Run the margin math in the currency the buyer paid.",
      "Audit a file for 300 DPI and bleed before you submit it.",
      "Use the six MCP tools from Antigravity.",
      "Compare two hubs on the same order.",
      "Fix a file the bleed auditor sent back.",
      "Keep the API key in the connector.",
      "Re-price after a hub change moves the cost.",
      "Read the order payload before you submit it."
    ]
  },
  "agent-voice-call": {
    does: "Places a local voice call with a text-to-speech voice you pick, a persona, and an Ollama dialogue, then stores the debrief on this machine.",
    examples: [
      "Start the daemon on port 8114 and place a call from the desk.",
      "Choose Kokoro, Piper, or espeak-ng for the voice.",
      "Pick one of the six personas for the call.",
      "Let the dialogue run on local Ollama.",
      "Read the debrief file the daemon stored with mode 0600.",
      "Call the four MCP tools from an agent that should start or stop a call.",
      "Re-run a call with a different persona and compare the debriefs.",
      "Keep the audio on the machine.",
      "Use a call to rehearse an explanation before you give it to a person.",
      "Switch to espeak-ng when you want a lighter voice and no extra model.",
      "Confirm Ollama is up before you blame the voice daemon.",
      "Delete a debrief when the conversation should not stay on disk."
    ]
  },
  "pod-smart-router": {
    does: "Compares a Printify quote and a Gelato quote for an order you are fulfilling, on price, distance, speed, and tariff.",
    examples: [
      "Price one order on Printify through port 8115.",
      "Price the same order on Gelato through port 8116.",
      "Read the landed cost the router calculated.",
      "Prefer the hub that is closer to the buyer when the prices are close.",
      "Read the delivery-speed comparison before you promise a date.",
      "See the tariff note when the two routes cross a border differently.",
      "Send the order to the route you picked.",
      "Re-quote after the buyer changes the ship-to address.",
      "Use the router for orders from shops you run.",
      "Keep both connector tokens on the machine that routes.",
      "Skip the router when you already know the printer for that product.",
      "Review a week of choices and see which printer won on cost."
    ]
  },
  "digital-asset-forge": {
    does: "Exports a wall-art pack at 300 DPI in the ratios Etsy and Shopify listings need, and splits the zip when the pack would be too large.",
    examples: [
      "Export 2:3, 3:4, 4:5, 11:14, and ISO sizes from one piece.",
      "Keep each file at 300 DPI for a digital download.",
      "Split the pack into zips at the 20MB boundary.",
      "Attach the zips to an Etsy digital listing you are creating.",
      "Attach the same pack to a Shopify digital product.",
      "Check the 98% margin assumption against the price you actually charge.",
      "Replace one ratio without rebuilding the others.",
      "Name the files so a buyer can tell the sizes apart.",
      "Preview the crop of a 11:14 against the original.",
      "Keep the master on your machine and upload only the zips.",
      "Rebuild the pack after you fix a margin in the artwork.",
      "Use the forge for downloads, and the print connectors when someone orders a physical."
    ]
  },
  "pod-mockup-forge": {
    does: "Renders a photorealistic mockup of a product you are listing, blends the ink into the fabric, and checks the shot against Etsy's photo rules.",
    examples: [
      "Load an artwork and see it on the garment in the Lumen Matrix.",
      "Scrub the 60fps view to the angle you want to export.",
      "Judge the fabric ink blend before you call the mockup done.",
      "Run the Etsy 2026 photo-standards auditor on the still.",
      "Fix a crop the auditor flags and export again.",
      "Render a second color of the same garment.",
      "Keep the render local.",
      "Export the still you will upload as the listing's first photo.",
      "Compare two camera angles and keep the one that shows the print.",
      "Use the forge after the canvas exists and before the listing goes up.",
      "Re-render after you change the artwork, not the garment.",
      "Read the auditor note before you upload a dark print on a dark shirt."
    ]
  },
  "pod-margin-sentinel": {
    does: "Computes break-even and profit for a price you set on Etsy, Shopify, and TikTok Shop, including Etsy's ad fee.",
    examples: [
      "Enter your cost and a price and read the break-even.",
      "Compare Etsy with Offsite Ads off against Etsy at the 15% ad fee.",
      "Run the same price through the Shopify fee model.",
      "Run it through the TikTok Shop fee model.",
      "Change the price until the sentinel shows the margin you need.",
      "Include the shipping you actually pay, not a guess.",
      "Save the scenario for a listing you are about to publish.",
      "Recompute when a supplier raises the blank cost.",
      "Show the three channels in one review.",
      "Use the organic Etsy column when you are not in the ads program.",
      "Keep the sheet local.",
      "Decide the channel from the number, then list on that channel."
    ]
  },
  "audiocipher-stego-engine": {
    does: "A local studio for hiding a message in a WAV you own, checking that hide, and for Morse, telephone tones, and a short air-gap transfer between machines you run.",
    examples: [
      "Hide a short note in a 16-bit PCM WAV you made, with a key you keep.",
      "Recover that note with the same key to prove the file still carries it.",
      "Run the steganalysis view on a file you encoded.",
      "Separate the v2 key material the way the studio asks, on a file you own.",
      "Decode DTMF tones from a recording of a keypad you dialed.",
      "Synthesize an ITU Morse clip for practice or for a tone you need.",
      "Move a small file to another machine you own with the BFSK modem.",
      "Use the browser path when you want zero egress, or the loopback studio on port 8096.",
      "Confirm a WAV is 16-bit PCM before you try to embed in it.",
      "Discard the key and treat the file as ordinary audio again.",
      "Keep the carrier and the key on your own disks.",
      "Use Morse or DTMF as the audible check that a cable path works."
    ]
  },
  "cyber-turtle-studio": {
    does: "Draws L-systems, Logo, tiles, and mazes in the browser, and can export a path as G-code, SVG, or braille.",
    examples: [
      "Grow one of the 28 L-system presets.",
      "Type a bounded Logo program and watch the turtle draw it.",
      "Generate a Truchet tiling.",
      "Generate a maze with the BFS builder.",
      "Run the 2-opt pass on a list of cities for a route you are sketching.",
      "Export G-code for a plotter or mill you operate.",
      "Export SVG for a page.",
      "Export the 2×4 braille form of the drawing.",
      "Call the studio on port 8129 from the nine MCP tools.",
      "Change one axiom and regenerate.",
      "Keep the grammar in the browser.",
      "Use the maze as a graphic, and the TSP view as a sketch of a trip you are planning."
    ]
  },
  "datamosh-glitch-studio": {
    does: "Glitches an image or frame you supply — sorts pixels, bends JPEG bytes safely, slices bit planes — and exports a still or a short clip.",
    examples: [
      "Sort pixels by luminance on a photo you took.",
      "Bend JPEG bytes without breaking the header.",
      "Slice the eight bit planes and keep the one that looks right.",
      "Apply the Sierpinski XOR pattern.",
      "Visualize optical-flow vectors on a clip you own.",
      "Export PNG, WebP, WebM, or JSON.",
      "Drive the studio on port 8081 from the ten MCP tools.",
      "Make a second pass with a lighter sort.",
      "Keep the original next to the export.",
      "Use a still from a project you have the right to remix.",
      "Drop the JSON export into another tool that expects pixel data.",
      "Stop when the glitch is the one you want, and do not overwrite the source."
    ]
  },
  "nexus-3d-scene-studio": {
    does: "Builds mathematical 3D forms in the browser, including a tesseract and parametric surfaces, and exports a mesh.",
    examples: [
      "Spin the 4D tesseract and pick a projection you want to keep.",
      "Plot a parametric surface from an equation you set.",
      "Export OBJ for a tool that expects it.",
      "Export STL when the form should go to a printer.",
      "Serve the scene to an agent through the FastMCP server.",
      "Show the procedural tesseract view in a talk.",
      "Change one parameter and re-export.",
      "Keep the scene in the browser.",
      "Compare two surfaces before you commit to a mesh.",
      "Use the mesh in Nexus or another viewer you already have.",
      "Frame the shot before you export so the file matches what you saw.",
      "Export the mesh from the same studio that drew it."
    ]
  },
  "ufo-sacred-geometry": {
    does: "Draws sacred-geometry figures and crop-circle style plans in the browser, and exports DXF, OBJ, or SVG.",
    examples: [
      "Generate a Metatron-style figure and adjust the spacing.",
      "Lay out an agro-glyph plan you intend to draw on paper or on land you have permission to mark.",
      "Export DXF for a CAD tool.",
      "Export OBJ for a 3D tool.",
      "Export SVG for the web or a plotter.",
      "Overlay two figures and export the combination.",
      "Keep the construction in the browser.",
      "Use the procedural view to explain the construction to someone.",
      "Change the ring count and re-export the SVG.",
      "Print the SVG as a template for a piece you are making.",
      "Save the DXF into the CAD file you already use.",
      "Start from a preset, then edit, instead of from a blank page."
    ]
  },
  "likeness-desk": {
    does: "Builds a local video double from a voice and a face you have the right to use, with mouth alignment on your GPU and an optional xAI chat.",
    examples: [
      "Clone a voice you are allowed to clone with Chatterbox Turbo on port 9396.",
      "Align the mouth to that audio with Wav2Lip on port 9397 when CUDA is available.",
      "Calibrate the mouth region on the footage you filmed.",
      "Call the four MCP tools from an agent that should render a take.",
      "Leave the xAI chat off until you set XAI_API_KEY.",
      "Render a short line and watch the mouth before a long take.",
      "Keep the voice sample and the footage on this machine.",
      "Re-calibrate when the ROI drifts.",
      "Use CPU voice cloning even when the lip-sync GPU is busy.",
      "Stop if the face or the voice is not yours to use.",
      "Export the take you checked, and delete the takes you did not.",
      "Confirm both local ports are up before you start a batch."
    ]
  },
  "osint-scout-skill": {
    does: "Reads public certificate logs, DNS, and mail policy for a domain you operate, inside the browser.",
    examples: [
      "Look up certificate-transparency names for a domain you own.",
      "Read the DoH DNS records for a host you manage.",
      "Check the SPF record on a domain you send mail from.",
      "Check the DMARC policy on that same domain.",
      "Note a certificate name you did not expect and track down who issued it.",
      "Compare DNS with the records you think you published.",
      "Keep the lookup in the browser.",
      "Export the notes into a change ticket for your own zone.",
      "Re-check after you publish a new DMARC policy.",
      "Use the scout before a launch that depends on mail delivery.",
      "Limit the session to domains on your list.",
      "Show the SPF and DMARC lines to the person who runs the mail host."
    ]
  },
  "zoth-osint": {
    does: "A local investigation desk for domains you are allowed to study: a short course, takeover checks, breach lookups that do not send the full address, and a MITRE map you can export.",
    examples: [
      "Walk one module of the 10-module masterclass.",
      "Check a subdomain you control for a dangling name among the SaaS fingerprints.",
      "Look up an email address you use through the HIBP k-anonymity path.",
      "Map a case you are documenting onto the MITRE ATT&CK matrix in the tool.",
      "Export STIX 2.1 for a report you are writing.",
      "Export an Obsidian canvas of the same case.",
      "Keep the workstation on the machine, including the hybrid browser pieces.",
      "Re-check a CNAME after you remove a SaaS account you no longer pay for.",
      "Use the breach check on your own address, then change the password at that service if it hits.",
      "Limit the matrix to techniques you are writing detections for.",
      "Store the canvas in the vault you already use for case notes.",
      "Stop a module when it stops being about a domain you are responsible for."
    ]
  },
  "zoth-bolt": {
    does: "The full-stack builder on this machine: many model providers, local Ollama, motion templates, a huge icon set, a terminal UI, and a desktop app.",
    examples: [
      "Open Bolt on 127.0.0.1:5173 and describe the page you want.",
      "Choose among the 19 or more providers, or stay on local Ollama.",
      "Hand a step to a CLI agent you run: AGY, Hermes, Grok, Claude, OpenCode, Cline, or Aider.",
      "Start from one of the six motion-edit templates.",
      "Drop in an icon from the SVG and pixel set.",
      "Use the zoth-bolt-tui when you are in a terminal.",
      "Launch the Electron app with zoth-bolt desktop.",
      "Preview locally and edit the generated files before you deploy.",
      "Deploy to Netlify when the page is actually ready.",
      "Keep provider keys in the Bolt config.",
      "Compare a motion template against a plain page on the same copy.",
      "Use Bolt, not the older webgen name, when you want icons, motion, the TUI, or the desktop app.",
      "Regenerate one component instead of the whole project.",
      "Stop the preview when you are done so port 5173 is free."
    ]
  },
  "zoth-civilization": {
    does: "Simulates a 23-agent society on the Sphere of Zoth Prime, with quests, decrees, a sealed sanctuary, and a cheap reasoning path through Hermes.",
    examples: [
      "Start the pantheon and watch the 23 agents take a turn.",
      "Issue an Imperator quest at one of the ranks from I to V.",
      "Pass one of the four planetary decrees and see who complies.",
      "Open the 22-key sanctuary only for the part of the sim that must stay sealed.",
      "Route reasoning through DeepSeek Flash via Hermes when you bring your own key.",
      "Read the society’s state after a quest completes.",
      "Run a shorter session when you only want to see one decree.",
      "Keep the simulation on the machine that holds the key.",
      "Compare two quests by the rank you assigned.",
      "Use the sanctuary’s zero-leak rule for notes that should not enter the agents’ prompts.",
      "Stop the sim and read the last state before you start another.",
      "Run another quest after you have read the state the last one left behind.",
      "Change one agent’s role and run the same quest again.",
      "Write down a decree that produced a useful strategy and discard the ones that did not."
    ]
  },
  "storefront-catalog": {
    does: "A ready set of ten print-on-demand products aimed at buyers over 55, with tags and a margin you can check before you adopt one.",
    examples: [
      "Open the ten master products and pick one you can actually produce.",
      "Read the tag set, all 13, before you copy a listing.",
      "Check the blended margin figure against your real blank and shipping cost.",
      "Use a product aimed at the 55+ buyer only if that is who you sell to.",
      "Edit the title so it names the item you are printing.",
      "Drop a master that does not match your niche.",
      "Compare two masters on margin before you design the art.",
      "Keep the catalog as a starting set, then move the winner into Etsy or Shopify.",
      "Recalculate if your print cost is higher than the master assumed.",
      "Show the ten to a collaborator and choose one to test.",
      "Do not publish all ten on the same day if you cannot fulfill them.",
      "Pair a chosen master with the mockup forge for the photo."
    ]
  },
  "shodan-surface-sentinel": {
    does: "Looks up open ports, software identifiers, and known CVEs for machines you operate, and can do it without sending the question off the machine.",
    examples: [
      "Query an address you administer.",
      "Read the open ports the InternetDB result lists for that host.",
      "Read the CPE software stack and decide what you still run.",
      "List the CVEs the result marks as confirmed for software you installed.",
      "Use the zero-egress path when the lookup should stay local.",
      "Export the result into a ticket to patch your own host.",
      "Compare a host before and after you close a port.",
      "Limit the query list to assets in your inventory.",
      "Ignore a CVE that does not apply to the version you actually run, and note why.",
      "Re-check after the patch window.",
      "Keep the sentinel as the asset check, separate from the globe radar.",
      "Do not point it at a network you do not operate."
    ]
  },
  "ghidra-mcp-bridge": {
    does: "Reads a binary you are allowed to inspect: headers, entropy, hex, disassembly, and a decompile, and exposes those reads to a local agent.",
    examples: [
      "Open an ELF, PE, Mach-O, or WASM file you built or are licensed to examine.",
      "Read the section headers and sizes.",
      "Compare per-section Shannon entropy and note a section that looks packed.",
      "Read a hex dump of a range you name.",
      "Disassemble a function you want to understand in your own build.",
      "Decompile that function and read it next to the source you compiled.",
      "Call the eight MCP tools from an agent that should describe the file, not modify it.",
      "Check you opened the build you think you opened.",
      "Keep the binary and the bridge on the same machine.",
      "Stop when the file is not yours to reverse.",
      "Use the entropy note to decide whether a release binary was stripped as you expected.",
      "Write down the function you decompiled so the next person does not repeat the read."
    ]
  },
  "zoth-ascii-magic": {
    does: "Turns an image, a video, or a 3D view you supply into ASCII or braille, with edge detection, relighting, and a CRT look, entirely in the page.",
    examples: [
      "Drop in a photo and render it as ASCII.",
      "Switch the same frame to sub-pixel braille.",
      "Turn on Sobel edges when you want the outline more than the shade.",
      "Relight the 2D points and see the character field change.",
      "Add CRT phosphor bloom for a still you will export.",
      "Export 24-bit ANSI, HTML, or SVG.",
      "Run a short video you have the right to convert.",
      "Try a 3D view and pick the frame before you export.",
      "Keep the conversion in the browser.",
      "Use a coarser cell size when the export must stay small.",
      "Save the SVG into a page you are designing.",
      "Keep the original next to the ASCII so you can re-render."
    ]
  },
  "yara-sigma-forge": {
    does: "Compiles YARA-X and Sigma rules you are writing, shows where bytes match, and maps a rule onto a MITRE technique.",
    examples: [
      "Write a YARA rule for a sample you collected from a host you administer.",
      "Compile it with the YARA-X compiler in the page.",
      "Watch the entropy radar and the byte offset where the rule hits.",
      "Start from the included PHP-CGI signature only as a reference, then point the rule at telemetry from a server you run.",
      "Adapt the included ELF memfd signature to a binary you are investigating on your own fleet.",
      "Adapt the included agent-exfil signature to logs from an agent you operate.",
      "Author a Sigma rule and map it to the ATT&CK technique you are covering.",
      "Scan a file you are allowed to scan and read the offset list.",
      "Fix a rule that does not compile and re-run it.",
      "Keep the rules in the browser until you copy them into your detection repo.",
      "Show the radar in a detection review.",
      "Do not aim a rule at a system you do not defend."
    ]
  },
  "reality-shader-forge": {
    does: "Tunes the five Zoth realities at 60fps, previews a Bot companion, and exports the theme as KDE colors, Alacritty, and CSS.",
    examples: [
      "Switch among the five realities and pick one.",
      "Edit a color and see the shader update.",
      "Preview a Zoth Bot companion in that reality.",
      "Export a KDE Plasma .colors file for a desktop you use.",
      "Export an Alacritty .toml for the terminal you use.",
      "Export CSS tokens for a site that should match the reality.",
      "Keep the preview at 60fps while you nudge one channel.",
      "Save two exports if the desktop and the site should share the theme.",
      "Use the forge before you hand-edit a theme file.",
      "Re-export after you change the gold.",
      "Show the reality switch in a design review.",
      "Leave the Bot preview on so the theme is judged with a figure in it, not only a gradient."
    ]
  },
  "producthunt-connector": {
    does: "Compares your Product Hunt listing with the website and GitHub URLs you publish, and shows votes, rank, and comments on a local dashboard.",
    examples: [
      "Point the cockpit at the ZOTHOS Product Hunt listing.",
      "Diff the listing URL against the live website URL.",
      "Diff it against the GitHub URL you expect hunters to open.",
      "Read votes, rank, and comments on the loopback dashboard at port 8139.",
      "Keep the token in ~/.config/zothos/producthunt.secret.json.",
      "Fix a mismatched URL before launch day.",
      "Refresh the dashboard during the day you are watching.",
      "Note a comment you intend to answer on Product Hunt itself.",
      "Use the connector for a listing you manage.",
      "Confirm the secret file is not in the repo.",
      "Compare the morning rank with the afternoon rank from the same dashboard.",
      "Shut the dashboard down when the launch window is over."
    ]
  },
  "zoth-relay": {
    does: "Lets several agents share one machine through a local bridge, each with its own token, a folder sandbox, a command blocklist, and a rate limit.",
    examples: [
      "Start the bridge on 127.0.0.1:8765.",
      "Issue a token per agent so you can revoke one without stopping the others.",
      "Sandbox an agent to one path.",
      "Keep the command blocklist in front of every agent on the bridge.",
      "Set a rate limit so one agent cannot flood the machine.",
      "Read the audit trail after a session.",
      "Revoke a token when that agent is done.",
      "Add an agent only when you know which folder it may touch.",
      "Use the bridge so the agents share the machine instead of each opening a public port.",
      "Confirm a blocked command shows up in the audit trail.",
      "Tighten a sandbox after the audit shows a path you did not expect.",
      "Stop the relay when no agent should be able to reach the machine."
    ]
  },
  "zela-glasses-guide": {
    does: "Coaches a task through Ray-Ban Meta glasses you wear, over your tailnet, with on-device-side vision, an AGY coach, and a spoken reply.",
    examples: [
      "Put on the glasses you paired and open the guide stream.",
      "Keep the full-duplex socket on your Tailscale network.",
      "Let Moondream describe what the glasses are seeing.",
      "Ask the AGY coach for the next step of a task you are doing.",
      "Hear the reply through Kokoro via zoth-relay-mobile.",
      "Use it for a hands-busy task on your own bench.",
      "Stop the stream when you take the glasses off.",
      "Confirm the tailnet is up before you blame the coach.",
      "Keep the vision on the path you configured, not on a public endpoint.",
      "Rehearse one task and note where the coach was wrong.",
      "Mute the TTS when you only want the text.",
      "Pair the guide with the relay the mobile path expects."
    ]
  },
  "zoth-bot": {
    does: "An always-on 3D desk companion for the local machine, summoned with a shortcut, that can talk through Grok, Hermes, or Ollama and respect a security ring.",
    examples: [
      "Summon the companion with Ctrl+Shift+Space.",
      "Choose Grok, Hermes, or Ollama for this conversation.",
      "Leave it on the desk while you work in another window.",
      "Ask it to call an MCP tool the hub already exposes.",
      "Read the Security Ring before you let it act.",
      "Use it on Zoth OS as the desktop companion the image expects.",
      "Dismiss it when the camera or the mic should be quiet.",
      "Switch engines mid-day without restarting the desk.",
      "Keep the companion local so the wake shortcut stays on this machine.",
      "Watch the 3D figure so you can tell it is listening.",
      "Point it at a project folder only after the ring allows that read.",
      "Use the shortcut again to bring it back after a reboot.",
      "Pair it with the reality forge if you want the figure in a theme you exported.",
      "Turn it off during a screen share if the companion is not part of the demo."
    ]
  },
  "zoth-bounty": {
    does: "Tracks security audits you are handling responsibly, from ongoing to done, on a local board.",
    examples: [
      "Open the command center on port 9494.",
      "File an audit as Ongoing, Pending, or Completed.",
      "Move an item to Pending when you are waiting on the maintainer.",
      "Move it to Completed when the disclosure is finished.",
      "Keep notes of what you reported, not a recipe for the bug.",
      "Use the board for programs you are actually participating in.",
      "Review the Ongoing column at the start of the day.",
      "Keep the hub on loopback.",
      "Attach the public write-up link once the maintainer has published a fix.",
      "Separate a duplicate report from the one you will send.",
      "Keep the note to what you reported and when the maintainer replied.",
      "Archive Completed items so the open column stays true."
    ]
  },
  "zoth-scene-foundry": {
    does: "Generates a thousand deterministic ASCII and pixel scenes in the Zoth OS look, with dither, tube color, and a three.js stage.",
    examples: [
      "Open a scene by index and get the same picture again later.",
      "Step through scenes until one fits the page you are making.",
      "Use the Bayer dither variant when you want the ordered texture.",
      "Switch the tube palette.",
      "Play the scene on the AsciiEffect stage at port 8823.",
      "Export or screenshot the frame you will actually use.",
      "Keep the index in your notes so you can return to it.",
      "Compare two neighboring indices.",
      "Use a scene as a hero still for a local page.",
      "Stay inside the thousand rather than hand-drawing a one-off you cannot regenerate.",
      "Preview on the three.js stage before you commit to a still.",
      "Pick a quieter scene when the page is already visually loud."
    ]
  },
  "zoth-math-pillar": {
    does: "Shows four live security and compute pillars for this machine — hardware, crypto vault, network enclave, and agent runtime — as a HUD, a compact pill, or a terminal.",
    examples: [
      "Read L0 for the kernel and hardware numbers.",
      "Read L1 for the crypto vault.",
      "Read L2 for the network enclave.",
      "Read L3 for the agent runtime.",
      "Collapse to Compact Pill mode when the HUD should get out of the way.",
      "Open the Electron overlay on the desktop.",
      "Use the Braille TUI on a console.",
      "Glance at L3 before you start another agent.",
      "Confirm L2 before you assume the enclave is quiet.",
      "Leave the HUD up during a long local run.",
      "Use the pill on a small screen.",
      "Treat a red pillar as a reason to look at that layer, not as a score."
    ]
  },
  "zothos-lite": {
    does: "A forgetful Debian live system that boots into RAM, speaks to a handful of model providers, and can join ZothNet or keep files on a USB you plug in.",
    examples: [
      "Boot the monotone live image with toram and noswap so the session lives in RAM.",
      "Walk the onboarding and pick a model from the 56 across eight providers.",
      "Join a ZothNet mesh from the lite desktop.",
      "Plug in a USB when you want a file to survive the shutdown.",
      "Use the media and dev tools on port 8145.",
      "Shut down and expect the RAM session to be gone.",
      "Choose a lighter model when the machine is small.",
      "Keep the look to the ivory and black monotone UI.",
      "Use lite when you do not need the full eight-desk Zoth OS image.",
      "Point cloud persistence only at a drive you trust.",
      "Confirm noswap so the session is not written to the internal disk.",
      "Open the mesh view and the model picker as two separate decisions."
    ]
  },
  "zothnet": {
    does: "Runs a private mesh you join on purpose: multi-hop circuits, a pinned guard, a local SOCKS proxy, and a door to the Vaelor ledger.",
    examples: [
      "Bring up the mesh node on port 9900 and UDP 42069 for a network you are building.",
      "Choose a 3-hop or 5-hop Sphinx circuit for traffic you send through your own node.",
      "Pin a guard for 60 days on a circuit you operate.",
      "Turn on per-domain stream isolation for apps you configured to use the mesh.",
      "Enable a pluggable transport you have a reason to use on your link.",
      "Add cover traffic only on a network you run and can explain to the other operators.",
      "Point an application you own at the RFC 1928 SOCKS5 proxy.",
      "Open the Vaelor L1 door from the same node when you also settle on that ledger.",
      "Call the 15 MCP tools from an agent that should ask the node, not configure it blindly.",
      "Read the circuit status before you assume traffic is on the mesh.",
      "Keep the node off the public DNS name on purpose.",
      "Stop the node when the private network is not in use.",
      "Use Zoth OS Lite when you want the mesh from the amnesic image.",
      "Document which apps are pointed at the SOCKS port so you can remove them later."
    ]
  },
  "creatorplaybooks": {
    does: "A local shelf of reading lists, operator playbooks, and mental models, with search that does not phone home.",
    examples: [
      "Search the shelf on port 5185 for a topic you are working.",
      "Open a playbook and follow one tactic, then stop.",
      "Browse a reading list before you buy another book on the same idea.",
      "Use the client-side search so the query stays in the browser.",
      "Copy a model into your own notes and credit the source the playbook names.",
      "Return to a list after a project and see what you skipped.",
      "Keep the shelf as reading, not as a task manager.",
      "Compare two operators' lists on the same subject.",
      "Use a playbook as the agenda for a working session.",
      "Close the tab when you have the one idea you needed.",
      "Add nothing secret to a shared screen of the shelf.",
      "Start from search rather than scrolling the whole library."
    ]
  },
  "zoth-obsidian-tracker": {
    does: "Browses the second-brain vault, the five pillars, the seven-APK roadmap, and a checklist of 78 tools, with recordings on a local port.",
    examples: [
      "Open the vault explorer on port 8151.",
      "Walk the five ecosystem pillars and see which notes sit under each.",
      "Read the seven-APK master roadmap and the step you are actually on.",
      "Check the 78-tool verification matrix for a tool you just changed.",
      "Play a screen recording attached to a note.",
      "Jump from a matrix row to the note that explains it.",
      "Keep the tracker on the machine that holds the vault.",
      "Update a matrix cell after you re-verify a tool.",
      "Use the roadmap in a planning session.",
      "Find a pillar that has gone quiet.",
      "Leave the recording next to the note it demonstrates.",
      "Treat the matrix as the verification list, not as a second copy of the tool registry."
    ]
  },
  "zoth-x-connector": {
    does: "Posts and schedules for X accounts you control, from this machine, with the OAuth token kept in the vault and a timer that survives a reboot.",
    examples: [
      "Connect an X account you own.",
      "Add a second account only if you control that one too.",
      "Schedule a post with the systemd timer.",
      "Put the OAuth material in the Zoth Vault configurator.",
      "Watch the campaign workstation on port 8152.",
      "Cancel a scheduled post before the timer fires.",
      "Read the workstation after a post fails and fix the account, not the copy, if the token expired.",
      "Keep the token out of the repo.",
      "Run the timer on the machine that should send the post.",
      "Review the queue in the morning.",
      "Disconnect an account you no longer use.",
      "Do not point the connector at an account you do not administer."
    ]
  },
  "zoth-egregore": {
    does: "A local OpenAI-compatible proxy that asks many reasoning lenses and stops when they agree, using DeepSeek Flash through Hermes.",
    examples: [
      "Point an OpenAI-compatible client at port 8147.",
      "Send one question and let the lenses answer.",
      "Read the stop decision from the Beta-posterior consistency check.",
      "Use DeepSeek Flash through Hermes, with a key you provide.",
      "Compare a single-lens answer with the stopped consensus on a question you care about.",
      "Keep the proxy on the machine.",
      "Lower the fan-out when you want a cheaper pass.",
      "Use it for a question where disagreement matters, not for a one-line rewrite.",
      "Confirm Hermes is the path the proxy expects before you add another provider.",
      "Time a short question so you know the cost of a long one.",
      "Leave the client pointed at the proxy only while you want the collective pass.",
      "Read which lenses diverged when the proxy takes longer to stop."
    ]
  },
  "zoth-bot-os": {
    does: "One command deck for the phone and the desktop that reaches Hermes, Antigravity, Bolt, the vault, and the rest of the local stack over loopback or your tailnet.",
    examples: [
      "Open the command deck on port 8190.",
      "Install the Android APK v2.1.0 when you want the same deck on a phone you own.",
      "Use the PWA when you do not want the APK.",
      "Switch between Hermes and Antigravity from the deck.",
      "Open Multi-Engine Split Compare on one prompt.",
      "Read the SVG telemetry sparklines.",
      "Jump to a project bot, to Bolt, or to Chronicle Vault.",
      "Open Social Playbooks or Netlify Cove from the same deck.",
      "Reach the deck over Tailscale HTTPS when you are not at the machine.",
      "Stay on loopback when you are sitting at it.",
      "Use the deck as the remote, and the individual tools as the work.",
      "Confirm the APK and the desktop are talking to the same host before you debug a missing bot."
    ]
  },
  "zoth-autobot": {
    does: "Watches your agent sessions, keeps a fleet of project bots healthy, and writes a sanitized handoff when a context window is about to run out.",
    examples: [
      "Open the governor on port 8192 and see which AGY, Hermes, and Meta Muse sessions are live.",
      "Read /api/openapi.json when you want the 56 routes described.",
      "Call one of the 18 MCP tools from an agent that should ask the governor, not scrape its files.",
      "Run Doctor and read the 10/10 result before you trust a stale dashboard.",
      "Let the incremental tail parse catch a new line without rereading the whole log.",
      "Look at the five-axis focus reading when a session is drifting.",
      "Open Bot Fleet Studio and see the synced bots and the fleet health score.",
      "Harvest a workspace into the fleet, then export or clone a single bot.",
      "Use the auto-router when a session should move across the three runtimes.",
      "Backfill the corpus when you want the older history included.",
      "Write a sanitized context handoff brief before a window closes.",
      "Replay a trajectory when you need to see how a bot got to an answer.",
      "Watch the five-clip showcase when you are showing the governor to someone.",
      "Tie a session back to Chronicle Vault continuity.",
      "Re-run the deterministic proofs after you change a bot.",
      "Import a bot you exported on another machine you own."
    ]
  },
  "zoth-comfy-foundry": {
    does: "Sends a hero image, a packshot, or a batch of SKUs to Comfy Cloud from a Zoth project, so the render does not need a GPU on your desk.",
    examples: [
      "Point a Zoth web project at the foundry CLI.",
      "Render a hero specimen through FLUX.2 Pro on Comfy Cloud.",
      "Render a packshot with FLUX.1 Kontext.",
      "Queue a partner video loop for a product you are listing.",
      "Batch a set of SKUs you actually sell.",
      "Keep the heavy render off the local GPU.",
      "Drop the result back into the project that requested it.",
      "Re-render one SKU without redoing the batch.",
      "Use a workflow in the library instead of rebuilding the graph.",
      "Confirm the cloud account is the one you intend to bill.",
      "Write the output path into the project so the next build finds the image.",
      "Skip the foundry when a local still is enough."
    ]
  },
  "zoth-redblue-arena": {
    does: "A local defensive bench: inspect a binary you own, turn a detection into the query language you run, score a packet capture from your network, and map what you already cover.",
    examples: [
      "Open a PE or ELF you built and read the dissector’s entropy, mitigations, and strings.",
      "Read the CAPA-style ATT&CK notes as a hint about the file, then confirm them in your own source.",
      "Author a Sigma rule and transpile it to Splunk SPL for a search you run.",
      "Transpile the same idea to Elastic KQL, Wazuh XML, or SQL.",
      "Scan a file you are allowed to scan with the byte-offset scanner.",
      "Load a PCAP from a network you operate.",
      "Read the beacon-style timing score and decide whether a host you own is calling out on a schedule.",
      "Check DNS tunneling entropy on that same capture.",
      "Note a JA3 hash from a ClientHello in traffic you collected.",
      "Draft a Sigma or Suricata rule from a pattern you saw in that capture, then test it on the capture.",
      "Fill the 10×30 ATT&CK matrix with detections you already have.",
      "Export Navigator v4.5 JSON for the matrix.",
      "Watch the loopback sensor telemetry from a Zoth OS machine you run.",
      "Call the seven MCP tools when an agent should query the bench.",
      "Keep every sample and every capture on the machine.",
      "Stop if the file or the traffic is not yours to examine."
    ]
  }
};
