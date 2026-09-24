// ============================================================
// Client-facing copy for the questionnaire + blueprint.
// ALL of this is placeholder copy written for the build.
// Ciara J. should review and replace with her own words.
// Rules: no em/en dashes, no emojis.
// ============================================================

export const COPY = {
  welcomeEyebrow: 'CJE Media Brand Strategy Intensive',
  welcomeTitleTop: 'The Brand',
  welcomeTitleScript: 'starts with you',
  welcomeGreeting: (firstName: string) => (firstName ? `Hi ${firstName},` : 'Hi,'),
  welcomeLead:
    'Before I build your brand strategy, I want to get to know you, your business and where you want to go. I already filled in what I know. Review it, fix anything that isn’t quite right, and complete the rest.',
  welcomeMeta: ['8 sections', 'Saves as you go', 'About 20 to 30 minutes'],
  welcomeNote: 'There are no wrong answers here. Be honest, be specific and be YOU.',
  welcomeNoteSign: 'Ciara J.',
  startButton: 'Start My Questionnaire',
  resumeButton: 'Pick Up Where I Left Off',
  prefilledTag: 'Pre-filled for you. Edit if needed.',
  requiredNote: 'Required',
  optionalNote: 'Optional',
  saveLater: 'Save & Finish Later',
  saveLaterDone: 'Saved. Come back to this same link anytime to finish.',
  back: 'Back',
  next: 'Save & Continue',
  submit: 'Submit My Questionnaire',
  missingTitle: 'A few required questions still need an answer:',
  progressMessage: (pct: number) =>
    pct >= 100
      ? 'Ready to submit'
      : pct >= 75
        ? 'Almost there'
        : pct >= 50
          ? 'Halfway there'
          : pct >= 25
            ? 'Keep going, great things take time'
            : 'Great start',
  doneTitleTop: 'Thank you',
  doneScript: 'you did it',
  doneBody:
    'Your answers are in. I’ll review everything and start building your custom Brand Blueprint. I’ll reach out when it’s ready for you.',
  alreadySubmitted: 'This questionnaire has already been submitted. If you need to change something, reach out to media@ciarajevans.com.',
  notFound: 'This link is not active. Please reach out to media@ciarajevans.com for a new one.',

  // Blueprint
  blueprintEyebrow: 'CJE Media Brand Blueprint',
  blueprintTitleTop: 'Your Brand',
  blueprintTitleScript: 'Blueprint',
  blueprintPrepared: 'Prepared by Ciara J. Evans',
  closingTitle: 'Now go build it',
  closingSign: 'Ciara J.',
  contact: 'media@ciarajevans.com',
}
