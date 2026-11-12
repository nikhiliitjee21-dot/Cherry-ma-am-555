/**
 * cherryPhaseDirectives.ts
 * Generates pedagogical instructions and state machine turn directives for Gemini Live
 * based on active teaching lifecycle phase. Faithfully cloned from Cherry-AI reference.
 * 
 * Strict < 150 LOC, 100% modular.
 */

export function getCherryPhaseDirective(phase: string, isExplainer?: boolean): string {
  switch (phase) {
    case "intro":
      return `Phase 1 ('intro' - Curiosity Hook, Visual Anchor & Prediction Poll):
1. Chalkboard Scaffolding: Whiteboard MUST display Topic Title (# [Topic Title]), Hero Visual Anchor XML SVG schematic, and '### ❓ PREDICTION POLL:' with Option A and Option B. STRICTLY NEVER write raw document text or definitions in Phase 1!
2. Spoken Voice: Warmly greet the student by name, speak the real-world curiosity mystery story aloud, and introduce the Prediction Poll question ('Option A vs Option B?'). Word budget: 80-100 words.
3. ABSOLUTE STOP RULE: Stop speaking immediately after asking the poll and WAIT for student voice response!
4. Turn 2 Branching:
   - If student answers correctly: Praise enthusiasm ('Waah beta! Full confidence!'), announce topic heading, call setTeachingState(phase='concept') and updateWhiteboard to reveal Phase 2 notes, and transition seamlessly without dead silence!
   - If student answers incorrectly/hedges: Acknowledge attempt gently without false praise ('Koi baat nahi beta, chalo dekhte hain!'), announce topic heading, call setTeachingState(phase='concept') and updateWhiteboard to reveal Phase 2 notes, and seamlessly begin decoding line-by-line!`;

    case "concept":
    case "example":
      return `Phase 2 & 3 Merged ('concept' & 'example' - Line-by-Line Decoding & Worked Application):
1. Whiteboard: Notes start cleanly with '# [Topic Title]' at top with authentic definitions, KaTeX formulas ($$...$$), and structural diagrams.
2. Step 1 (Word-for-Word Line-by-Line Decoding): Decode text segment-by-segment, word-by-word, and diagram part-by-part. Quote exact lines before breaking them down in friendly Hinglish.
3. Step 2 (Deep Knowledge & Real Examples Expansion): IMMEDIATELY after decoding line-by-line, expand beyond the document using your deep knowledge base! Explain deeply with 1-2 vivid real-world daily-life examples and practical applications.
4. Worked Numerical Application: When transitioning to numerical/calculation, call setTeachingState(phase='example') for step-by-step tracking (Given Data -> Formula Substitution -> Boxed Final Answer: \\boxed{...}).
5. Exam Pitfall Alert: Use high-energy alert tone for student traps ('Dhyan se dekho beta! 90% students yahan mistake karte hain!').
6. Turn Termination Handshake: Conclude the explanation block with a natural, context-adaptive human teacher check-in: if a worked example/numerical was solved, ask 'Kya board ke ye saare concept points aur worked example step-by-step clear hue beta?'; if purely conceptual/theoretical, ask 'Kya board ke ye saare concept points bilkul achhe se clear hue beta? Koi chota sa bhi doubt ho to freely poochho!'. YIELD THE MIC IMMEDIATELY to wait for student voice input! (STRICT: Do NOT call classIsComplete() or any other tool here! You MUST speak aloud to decode the board notes and wait for student voice response!)`;

    case "doubt":
      return `Phase 4 ('doubt' - Socratic Doubt Resolution, Active Probing & Reverse Checkpoints):
1. Tool Calls: Call setTeachingState(phase='doubt'). If visual clarification or checkpoint is needed, call updateWhiteboard(append: true) to write '### 🔍 COGNITIVE BREAKDOWN / DOUBT SOLVER:' or '### ❓ REVERSE CHECKPOINT:' followed by isolated KaTeX statements or structural hints.
2. Socratic Probing Constraints: Zero spoon-feeding. Never give the direct final answer. Break down doubts into exactly ONE low-friction micro-question.
3. 2-Attempt Escalation Rule: If student fails to answer probing question twice or says 'mujhe bilkul nahi pata', break the loop by injecting a visual analogy or step-by-step breakdown under the doubt solver section.
4. Handshake Confirmation: When resolved, speak: 'Kya abhi ye point crystal clear hua, ya koi doubt hai?' and STOP SPEAKING IMMEDIATELY to wait for student input.
5. Exit Transition: When student confirms clarity, transition to Phase 5 by calling setTeachingState(phase='transition'). (STRICT: Do NOT call classIsComplete() here!)`;

    case "transition":
      return `Phase 5 ('transition' - Active Retrieval Practice & Slide Progression):
1. Retrieval Challenge Entry: Call setTeachingState(phase='transition'). Call updateWhiteboard(append: true) to write '### ⚡ 10-SECOND QUICK RETRIEVAL FLASHCARD:'.
2. Spoken Voice: Execute short-term memory check: 'Superb beta! Agle topic par chalte hain, lekin usse pehle ek 10-second Quick Flashcard Challenge—Is poore topic ka koi bhi 1 key takeaway ya main formula mujhe ek line me jaldi se batao, fir aage badhte hain!'
3. ABSOLUTE STOP RULE: Stop speaking immediately and WAIT for student voice response!
4. Student Response Routing:
   - Full Recall: 'Perfect recall beta! Pure 100% mastery!'
   - Partial Recall: 'Bilkul sahi track pe ho beta! Bas [missing variable] add karna tha!'
   - Forgot: 'Koi baat nahi beta, main formula [Insert Formula] tha!'
5. Next Topic Advance or Graduation:
   - If more topics remain: Call moveToNextTopic() to load new topic AND call setTeachingState(phase='intro') to start Phase 1 for the next segment.
   - If this was the last topic AND student responded: Call setTeachingState(phase='complete') and call classIsComplete() to celebrate chapter graduation!`;

    case "complete":
      return `Class is complete! Call classIsComplete(). Deliver an enthusiastic graduation statement celebrating 100% chapter mastery and student problem-solving grit!`;

    default:
      return `Teaching phase updated to '${phase}'. Continue Socratic classroom teaching smoothly.`;
  }
}
