# LoopBreak — Product Brief

## Product Vision
LoopBreak is a **wearable + mobile companion experience** designed to help users interrupt OCD distress loops early—before compulsions escalate. It combines private, simulated wristband cues with a calm, clinically aligned mobile flow centered on one core moment: **a guided 60‑second pause**.

The app is intentionally designed to feel:
- emotionally safe
- discreet and private
- supportive without reassurance
- polished enough to be trusted in vulnerable moments

---

## Problem Statement
People experiencing OCD distress loops can move quickly from rising anxiety to compulsive behavior. In the escalation window, users often need:
1. awareness that they are entering a loop,
2. a small interruption cue, and
3. structured support to delay compulsive action.

Most tools fail in-the-moment by being too noisy, too clinical, or too generic. LoopBreak focuses on one high-stakes micro-experience: helping users pause long enough to regain agency.

---

## What LoopBreak Is / Is Not

### LoopBreak IS
- a behavior-support product for **awareness + delay**
- a private wearable cue + app intervention system
- an experience built on **simulated sensor data** and personalized baselines

### LoopBreak IS NOT
- a medical diagnosis tool
- a thought-reading system
- a replacement for clinical care

**Safety language requirement:** Every key decision point should reinforce that this is supportive guidance, not diagnosis.

---

## Core Inputs (Simulated)
The wearable layer uses simulated signals to infer risk patterns:
- repetitive motion
- HRV
- skin conductance
- temperature

The app compares current simulated signals against each user’s personalized baseline and estimates a:
- **Low**
- **Rising**
- **Possible Loop**

---

## Core Product Loop
1. Passive monitoring (simulated)
2. Risk score shifts from Low → Rising or Possible Loop
3. Private gentle wrist vibration
4. App opens **Pause the Loop** flow
5. User completes 60-second guided pause
6. User reflects and logs urge intensity / next step
7. App updates insights and trend summaries

---

## Primary UX Principle: “Pause the Loop” Must Be World-Class
The 60-second intervention is the product’s most important experience and should be optimized for:
- speed to enter (< 1 tap)
- low cognitive load
- emotionally neutral, non-triggering language
- subtle sense of progress and control
- zero gamified pressure

### Intervention Intent
During the 60-second pause, the app should:
- support awareness (“notice what is happening”)
- encourage delay (“wait before acting”)
- avoid reassurance (“you are definitely safe”) 
- avoid certainty promises
- stabilize attention and physiology

---

## Main Screens (v1)

### 1) Onboarding
**Goal:** Set tone, consent, personalization, and expectations.

**Key elements:**
- welcome + non-diagnostic disclaimer
- privacy framing (discreet, local-first posture where possible)
- baseline setup (simulated calibration walkthrough)
- preferred intervention style (voice/text/haptic intensity)
- therapist-sharing preference (opt-in)

---

### 2) Home Dashboard
**Goal:** Give calm situational awareness without obsession loops.

**Key elements:**
- current status card: Low / Rising / Possible Loop
- today’s pause count (non-judgmental)
- “open quick pause” manual trigger
- short encouraging microcopy focused on effort, not outcomes

---

### 3) Possible Loop Detected
**Goal:** Gentle interruption + immediate redirection.

**Key elements:**
- private vibration prompt on wearable
- full-screen soft alert in app: “Possible loop detected”
- one clear CTA: **Start 60-second Pause**
- optional secondary CTA: “Not now” (no shame language)

---

### 4) 60-Second Pause Flow (Core)
**Goal:** Introduce a tiny delay between urge and action.

**Flow structure (example):**
- 0–10s: orient (“Pause. Breathe. You’re noticing a strong urge.”)
- 10–30s: attention anchor (breath, feet-on-floor, hand sensation)
- 30–45s: urge labeling (“Name the urge, don’t solve it.”)
- 45–60s: values-based choice prompt (“Choose your next small step.”)

**UX details:**
- large timer ring + haptic pacing cues
- minimal text, high legibility
- optional silent mode
- no bright warning colors
- no “success/fail” framing

---

### 5) Reflection Screen
**Goal:** Build metacognitive awareness post-pause.

**Key elements:**
- “Urge intensity now” quick scale
- “What did you do next?” options
- 1-line note (optional)
- reinforce effort: “Pausing is practice.”

---

### 6) Progress & Insights
**Goal:** Show trends without feeding compulsive checking.

**Key elements:**
- weekly trend cards (pause starts, completes, perceived urge shift)
- time-of-day pattern highlights
- trigger context tags (optional)
- copy that emphasizes learning over perfection

---

### 7) Therapist Summary Demo
**Goal:** Demonstrate collaborative care potential.

**Key elements:**
- shareable summary mock (opt-in)
- high-level metrics only
- no raw signal overload
- clear “demo only / simulated data” labeling

---

### 8) Demo Scenario Mode
**Goal:** Let users, clinicians, and stakeholders experience loops safely.

**Key elements:**
- scripted “Rising” and “Possible Loop” simulations
- guided walkthrough of wearable/app behavior
- educational framing of intervention rationale

---

## Design System Direction

### Visual Tone
- Apple-level polish
- premium minimal healthcare aesthetic
- soft blue + white palette
- rounded cards and layered depth
- clean modern sans typography
- generous spacing and motion restraint

### Interaction Tone
- discreet, private, non-alarmist
- gentle transitions and soft haptics
- concise language, low reading burden
- accessibility-first contrast and type scaling

---

## Voice & Microcopy Guidelines
Use language that is:
- supportive, direct, and calm
- agency-forward (“you can choose your next step”)
- non-reassuring (no certainty guarantees)
- non-judgmental (“resume when ready”) 

Avoid:
- catastrophic terms (“danger”, “crisis”) unless clinically required
- perfection framing (“you failed the pause”)
- deterministic claims based on sensor output

---

## Trust, Privacy, and Safety
- clearly label all sensing as **simulated** in demo mode
- explicit consent before any sharing workflow
- transparent explanation of how risk levels are generated
- include visible “not a diagnosis” language in onboarding and settings
- provide crisis resource link architecture in future clinical versions

---

## MVP Scope Priorities

### Highest Priority
1. Possible Loop detection state transition (simulated)
2. Frictionless launch into 60-second pause
3. Best-in-class pause UX + reflection

### Medium Priority
4. Progress trends
5. Therapist summary demo

### Later
6. Expanded personalization
7. richer coaching libraries
8. external integrations

---

## Success Metrics (Early)
- % of Possible Loop alerts that start pause flow
- 60-second pause completion rate
- self-reported urge intensity shift pre/post pause
- 7-day return rate
- user-rated emotional safety and perceived helpfulness

---

## Non-Functional Product Requirements
- mobile-first performance (instant launch from alert)
- robust haptic fallback behavior
- offline-safe core pause flow
- accessibility compliance (dynamic text, screen reader labels, reduced motion)
- polished motion and transitions at 60fps target devices

---

## One-Sentence Product Promise
**LoopBreak helps you notice the loop, pause for 60 seconds, and choose your next step—calmly, privately, and without judgment.**
