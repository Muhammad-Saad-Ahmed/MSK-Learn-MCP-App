# Step 00: Readiness check, my notes

Muhammad Saad Ahmed · 2026-12-13

## Tool versions

| Tool | Version | OK? |
| --- | --- | --- |
| node | v26.13.1 | ✅ (24.22.1 or newer is required) |
| npm | 12.2.3 | ✅ |
| git | 2.56.1.windows.2 | ✅ |
| npx cf | 1.1.0 | ✅ (installed, not signed in yet; Claude runs `cf` from Step 01 on) |

Machine: Windows 11, PowerShell, GitHub Desktop.

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | ✅ Fork cloned with GitHub Desktop; this file committed, tagged `step-00-done` and pushed by me | Nothing extra |
| 2. The terminal | ✅ First try. Versions printed; set `$env:STOCKROOM_ENV` and explained why a new window doesn't have it (an environment variable lasts only for its terminal session) | Nothing extra |
| 3. Reading TypeScript | ✅ Second try. First try I missed that `return` ends the function at once, guessed "Page Not Found" instead of filling `${res.status}`, and mixed up the server's body with the function's return value. Passed a new test (`applyDiscount`) | 13.1, 13.3, 13.6, 14.2, 14.4, 14.5, 14.8, 14.9 (TypeScript parts) |
| 4. HTTP, JSON and APIs | ✅ Status 200, `application/json`, `default_branch` is `main`, 404 for a missing repo; a `Bearer` token proves who is calling, and the server checks it on every request (401 if it's wrong) | Nothing extra |
| 5. SQL basics | ✅ Second try. Learned SQL basics first, then my first JOIN matched every customer with every order. Traced it again step by step (JOIN, WHERE, GROUP BY, SUM) and got `Karachi Foods | 500`; `customers.id` is the primary key and `orders.customer_id` the foreign key | SQL basics taught in the thread; 19.2 and 19.3 to read |
| 6. Keeping secrets safe | ✅ Second try. I first said `.env`; Workers read **`.dev.vars`** locally (git-ignored, with `.dev.vars.example` committed), and production secrets are set with `npx cf workers secrets update <NAME>`, which I run in my own terminal. If a key leaks, rotate it first (revoke the old one, make a new one), then clean up | Field guide F1, 17.8 |
| 7. Working with Claude in a Claude project | ✅ Project has my local folder and my fork, and instructions say never commit, tag or push. Ran `build-mcp-server` (answer: a remote MCP server over streamable HTTP), asked Claude which permissions, folders and accounts it has and matched the answer with my settings, and saw no commit I didn't make | Nothing extra |

Note for later: the skills in `.claude/skills/` don't show in the `/` menu of a project thread until I install the `mcp-server-dev` plugin under **Customize → Plugins**. Asking Claude to use the skill by name works meanwhile.

## Reflection

- **What I learned:** Meny kafi chezien sekhi hain. Mujhy `export` aur session variable ki knowledge nahi thi, aur SQL thora sa bhi samajh nahi aata tha, wo bhi sekha.
- **What was hard, and how I got past it:** Dono thory mushkil lagy, aur Zod (TypeScript ko samajhna) bhi thora mushkil laga. Last mein Claude aur Gemini ki help se sab kuch dobara samjha aur thora thora khud socha. Jahan stuck hua, wahan kya hona hai, wo online videos se samjha.
- **What I will learn next on my own:** Abhi jo aata hai us ke sath kuch naya seekhna hai. Mujhy thora zyada time laga, lekin bohot khushi hui ke ye zyada tar khud se kiya. Main is sab ko le kar bohot positive hoon.
