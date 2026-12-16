# CarGPT

CarGPT uses the same dated inventory, filters, and ranking rules as Global Search. It can show matching listings in the first response using the request, saved preferences, or the screen already open. In the current snapshot the seven-seat diesel search has 104 eligible cars, including 21 within the 300 km nearby band and 83 farther away. The app shows the closest cards first and labels geographic expansion.

## Context

`buildContext({profile, screen, handoff, session, business})` keeps the serialized UTF-8 object under 2 KB. It includes saved preferences, active filters, visible listings, the referenced listing, the recent four trimmed turns, a pending offer, and active journey, vehicle and appointment context. The registration is represented by its presence in the business block. An explicit open preference stays `any`. Gemini Live receives the same context for free-form text and speech. Screen and filter changes update the context, while tool results supply the data needed for subsequent steps in a turn.

## Tools

| Tool | Behavior |
| --- | --- |
| `search_cars` | Searches the shared engine with typed filters. Returns a count, ladder step, notice, up to six actual listings, reasons, differences and relevant services. |
| `refine` | Applies the requested additions, removals and sort to the current filters. |
| `find_listings` | Finds real listing IDs for named models without changing the active shortlist. |
| `get_car` | Returns facts for a listing ID, the current car, or an ordinal from the shown order. |
| `compare` | Returns two or three sets of listing facts in the requested order. Two cars use the existing comparison widget. |
| `calc_emi` | Returns an estimate using the existing finance formula. Inputs support a deposit percentage or an exact rupee amount and a term in months. |
| `save_car` | Uses the existing local save state. |
| `book_test_drive` | Opens the shared appointment picker. An explicit date and time can create an offer for the shopper to confirm. |
| `get_appointment_slots` | Shows the shared date/time picker for a known listing or seller vehicle and returns its demo availability. |
| `get_business_context` | Returns relevant journeys and their data limits from the shared service catalogue. |
| `get_sell_estimate`, `get_demo_challans` | Use the existing sample valuation and challan data. |
| `services` | Shows an existing Cars24 action, including valuation, loans, insurance, inspection, ownership, orders and saved cars. |
| `outside_cars24` | Presents the app-owned Cars24 scope redirect. |

Gemini can run several tools for the same prompt. It can search for cars, use an ID from the shortlist for an EMI estimate, and show a service action in the same answer. Independently requested lists keep their own cards and labels. Known fields and explicit open choices stay resolved. Missing listing facts are described as “not listed.” If Gemini skips tools on an actionable inventory request, CarGPT searches the local inventory using the transcript. Other ungrounded replies receive the app-owned scope redirect. Voice can play grounded Gemini audio or a recap from the completed answer.

The existing comparison widget renders two cars. A request for three returns structured facts and a reply. An explicit booking offer uses the reply and existing booking confirmation widget.

## Flags and review

The default is enabled by `GPT_BRAIN_DEFAULT` in `brain-flag.js`. Use `?gptBrain=off` for the preceding CarGPT flow and Gemini tool declarations. The global Search flag remains `?aiSearch=off`. Gemini Live uses the existing locally configured ephemeral-token broker. The app can still use deterministic inventory search when the broker is unavailable.

From the repository root, run the mock and Gemini Live evaluations:

```sh
node prototype/public/cargpt/eval/run.mjs
CARGPT_EVAL_BROKER=http://127.0.0.1:4198 node prototype/public/cargpt/eval/run.mjs --live
```

Add a profile, screen, turns, scripted tool calls and named checks to `eval/scenarios.json`. Add a scoring function in `run.mjs` for a new kind of assertion. Use `--only=id[,id]` to diagnose a subset. Scripted calls exercise the real tools and session over the pinned inventory. Each of the three live runs opens a Gemini Live socket through the broker and resets the app state between scenarios. The voice case sends a synthetic 16 kHz sample and checks the received audio and captions. The runner reports first-car turn, known-field questions, numerical claims unsupported by tool results, tool errors, and p50 and p95 latency. A failed scenario produces a nonzero exit status.
