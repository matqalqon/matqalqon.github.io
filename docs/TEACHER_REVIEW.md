# Teacher review, 2026-12-18

The owner showed the live site (https://matqalqon.github.io/) to the course teacher in a 40-minute screen recording, in Uzbek.
This file lists what the teacher asked for, so a developer does not have to watch the video. The plan for the work is in `docs/PLAN.md` (Priority 4).

**Sources:**
- the recording (transcribed with Whisper large-v3; the audio is noisy, so these are the points that were clear);
- the teacher's handwritten lecture notes for topic 1 ("1, 2-mavzu: Kompleks sonlarning algebraik, trigonometrik va ko'rsatkichli shakli");
- the textbook PDF (S. S. Sadaddinova, *Hisob (Calculus)*, TATU, 2023, 398 pages).

## What the teacher liked
- The 3D scenes are correct ("ular to'g'ri"), and so is the 2.1 sequence animation: you cannot show infinity, but the animation shows the terms settling into the ε band.
- Explaining a topic visually, with values you can change, is the right idea. The teacher, looking at it "as a teacher", wants to use it in lectures.

## What the teacher asked for

| # | Request | Where in the recording |
|---|---|---|
| 1 | **Each topic follows the textbook's plan (reja).** A topic opens into its subsections (1.1 → 1.1.1 … 1.1.6), and the theory starts with that plan, as every lecture does. | 1:44, 3:30–4:30 |
| 2 | **The four missions sit above the readouts** (top of the right panel). | 1:27 |
| 3 | **Theory must not cover the drawing.** It opens beside the scene, so the graph stays visible while the theory is read. | 10:38–11:30 |
| 4 | **Teaching order:** "Why do we need it?" → theory → the drawing → 5 examples → practical exercise ("amaliy mashq"). | 7:30, 17:00 |
| 5 | **Explain one piece at a time.** For 1.1: first the number z on the plane, then its modulus and argument, then the rotation; each subsection ("Geometric form") shows its own drawing and the textbook's explanation of it. | 6:42–9:50, 11:53 |
| 6 | **Type the number itself.** For a complex number you type a and b (z = a + bi), or the modulus, and the drawing redraws. The values that follow (|z|, arg z) are computed automatically. The range must allow lengths like 2,5 or 3. | 5:20–6:30, 13:05–14:30 |
| 7 | **2D first, then 3D.** Show the exact flat drawing (as in the textbook) first, then open it into 3D and rotate it to see it from any side. | 24:20–26:40, 36:36–37:53 |
| 8 | **Your own formula.** In 2.1 the sequence aₙ = 1 + 1,5·(−1)ⁿ/n is fixed; the teacher wants to type any sequence. | 25:23–26:12 |
| 9 | **Exact values, as mathematicians write them**: √13, π/3, 3/4 rather than 0,17-style decimals. | 30:36–31:28 |
| 10 | **"Why do we need it?" stays short and mathematical.** Claims like "cybersecurity: Wi-Fi signal analysis" are too general to be convincing; keep only uses that are clearly true, and base them on the textbook. | 28:57–30:30 |
| 11 | **Practice matches the lecture.** Problems strengthen that lecture's sections, at the level of the book's examples (not too easy, not too hard). Students choose a section and practise it, for points (on the phone, e.g. in the metro). | 18:01–18:55, 21:24–21:46 |
| 12 | **A short bonus at the end of a topic:** an animation or short video of a real use (waves, satellites, physics). | 35:42–36:34, 37:55 |

## Found while checking the files
- The textbook has **one author**: S. S. Sadaddinova (TATU, 2023). The docs said "Sadaddinova et al.". Fixed.
- Its table of contents has exactly our 32 topics in 7 chapters, with 100 numbered subsections. They are now in `content/topics/plan.py`, with page numbers.
- The teacher's notes divide complex numbers with the denominator c² − d²; it must be **c² + d²** ((c + di)(c − di) = c² + d²). Tell the teacher; the app already uses the correct formula.
- The notes and the book use their own examples (z = −3 + 2i on the plane, z = 1 + √3 i with r = 2, φ = π/3). The app's 1.1 examples should include them (part of request 5).

- The textbook's printed answer to example 1.1.13 reads "5^{3+2i} = 124.63 9.65i": the minus signs are missing. The value is **−124,63 − 9,65i** (2 ln 5 ≈ 3,22 rad is just past π). The app gives the correct value and says so in the lesson. Tell the teacher.

## The owner's feedback after the first changes (2026-12-19)
After PR #6 went live, the owner checked 1.1 and asked for:

| # | Request |
|---|---|
| 13 | Keep only concrete uses; "Why do we need it?" should be general, not about cybersecurity only. |
| 14 | Clicking a subsection (1.1.1, 1.1.2, …) in the left list must change the main page; "Why do we need it?" should come up first. |
| 15 | Focus on Kompleks sonlar only for now. |
| 16 | The 2D/3D switch was not visible (the docked sheet covered the right panel). |
| 17 | At least 10 worked examples. |
| 18 | Highlight the subsections the teacher actually explained, in another colour; an accidental click should not count, while working with the topic (why, 2D/3D, other buttons) should. |
| 19 | Amaliy mashq: problems only from the taught subsections (skip 1.1.3 if it was skipped). |
| 20 | Theory: one subsection at a time, explained fully with the key formulas, with ‹ › buttons. |
| 21 | The content is for universities and schools: enough to teach an **80-minute** class. |

Then, with a screenshot of theory docked beside the 2D drawing:

| # | Request |
|---|---|
| 22 | Theory should cover the whole page. The 2D/3D drawing becomes a mission ("design") in the missions list. Chosen missions are highlighted; one chosen covers the page, two show side by side (as in the screenshot), pressing one again turns it off, at most two at a time (e.g. examples + practice). |
| 23 | Make **all** Ko'rsatkichlar editable, not only two or three: edit |z|, arg z, z̄, z₁ + z₂ … and see the result in the 2D/3D drawing. |
| 24 | A toggle that hides the left side and shows it again; the same for the right side (missions). |

Then, after PR #8 went live, checked on an iPhone:

| # | Request |
|---|---|
| 25 | "Why do we need it?" must come first whenever any topic opens: the teacher reads it out (history, uses), then theory starts. |
| 26 | The phone version is uncomfortable: stretched from top to bottom. Turn it horizontal automatically and show more at once, like the desktop on a smaller screen. |

Then, after PR #9 went live (second check, desktop and iPhone):

| # | Request |
|---|---|
| 27 | On opening, only "Why do we need it?": one mission selected, not two panes. |
| 28 | The subsections under the topic look stretched and unprofessional; fix their structure. |
| 29 | The 2D/3D buttons should appear only when the drawing (Chizma) is selected. |
| 30 | Pressing 2D/3D marked a subsection as taught. A subsection is taught only when its Nazariya was opened and explained. |
| 31 | A sign in / sign up page on first load, a settings page and an account page. |
| 32 | 21 examples are too many: the whole topic should have 10–12 tasks, covering each subsection. The Nazariya is good as it is. |
| 34 | "O'zingizni tekshiring" in the theory is extra: show the worked examples there instead, or remove it. |
| 33 | Phone: the step note above the drawing ("1.1.4 Ko'paytirish — burish") is cut and not structured. |

Third check by the owner on the live site, 2026-12-20 (seven screenshots, as admin):

| # | What the owner asked |
|---|---|
| 35 | A panel like the admin panel for students and teachers too. |
| 36 | The admin panel should show how many teachers there are. |
| 37 | Topics in the admin panel: under a "Math" label, shown only when pressed. |
| 38 | The logo goes back to the main page, in the panel and in the app. |
| 39 | The panel's browser tab has no icon. |
| 40 | Remove 2D/3D from the right panel. |
| 41 | The AI window has no Send button; pasted screenshots should show as thumbnails before sending. |
| 42 | The class link should not join by itself: students open it and type the code the teacher tells them. |
| 43 | The creator sees no information about the class; teachers should be able to freeze, delete and create classes. |
| 44 | The home page looks messy: structured buttons, information in order. |
| 45 | 2D for all topics, not only 1.1. |
| 46 | Put the name, Panel, Teacher and Settings buttons into one account menu that opens from the name. |
| 47 | On the class page, give the teacher role to another user. |
| 48 | On a phone the page cannot go down; the drawing keeps zooming out. |
| 49 | Still cannot scroll on the phone: the empty area of the drawing should scroll the page, only the graph itself should be interactive. |
| 50 | In 1.1 every subsection shows the same *Nima uchun kerak?*; each subsection needs its own, shorter one. |
| 51 | On the teacher's smaller screen the step note above the drawing hides the animation; put it over the drawing or otherwise fix it. |
| 52 | Remove *Qadam (reja)* from Ko'rsatkichlar. |
| 53 | Remove the plan (*Reja*) from the right side: the left list already shows it. |
| 54 | Remember the Google account: sign in without asking again; a new email asks; one email works on several devices. |
| 55 | The note is still above the drawing on a big screen; the text should disappear when the drawing reaches it. |
| 56 | A button to put the drawing back when it was dragged out of place. |
| 57 | Remove the step texts from the drawing in all topics and move them to Nazariya. |
| 58 | Open one mission at a time (two can still be opened); a new topic starts with *Nima uchun kerak?* alone. |

## Status
Ticked in `docs/PLAN.md`, Priority 4 (step 2b covers 13–21 for topic 1.1, step 2c covers 22–24, step 2d covers 25–26, step 2e covers 27–34, step 2g covers 35–41, step 2h covers 42–49, step 2i covers 50–58).
