export const sourceWorkbook = {
  "signals": [
    {
      "id": "G001",
      "category": "Questioning",
      "name": "Open question",
      "behavior": "Invites an answer beyond yes or no",
      "example": "What matters most to you?",
      "caution": "Opportunity to gather information; open is not automatically better",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G002",
      "category": "Questioning",
      "name": "Closed question",
      "behavior": "Asks for a bounded factual response",
      "example": "Do you already have a plan?",
      "caution": "Useful for confirming a fact; not inherently poor",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G003",
      "category": "Questioning",
      "name": "Follow-up on concern",
      "behavior": "Asks a question connected to a concern already expressed",
      "example": "You mentioned cost; what part worries you?",
      "caution": "Concern must have been expressed; inspect prior turn",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G004",
      "category": "Questioning",
      "name": "Ask for clarification",
      "behavior": "Asks what an ambiguous statement means",
      "example": "What do you mean by flexible?",
      "caution": "Ambiguity or missing information should exist",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G005",
      "category": "Questioning",
      "name": "Elicit priorities",
      "behavior": "Asks which goal or outcome matters most",
      "example": "Which of these matters most to you?",
      "caution": "Needs or alternatives relevant to scenario",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G006",
      "category": "Questioning",
      "name": "Explore reason for priority",
      "behavior": "Asks why a stated goal matters",
      "example": "What makes that especially important?",
      "caution": "A stated goal; avoid intrusive probing",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G007",
      "category": "Questioning",
      "name": "Ask about constraints",
      "behavior": "Invites the person to identify relevant limitations",
      "example": "What constraints should we keep in mind?",
      "caution": "Constraints relevant to decision",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G008",
      "category": "Questioning",
      "name": "Invite unmentioned concerns",
      "behavior": "Offers space for another concern",
      "example": "Is there anything else you would like us to consider?",
      "caution": "Opportunity to raise concern; no fixed phrase required",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G009",
      "category": "Questioning",
      "name": "Check decision readiness",
      "behavior": "Asks whether the person is ready to discuss next steps",
      "example": "Would you like to explore options now?",
      "caution": "A decision or recommendation is possible",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G010",
      "category": "Listening",
      "name": "Simple reflection",
      "behavior": "Restates the meaning close to the other person's words",
      "example": "Keeping costs manageable is important to you.",
      "caution": "Must match earlier statement; possible AnnoMI reflection label",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G011",
      "category": "Listening",
      "name": "Complex reflection",
      "behavior": "Offers a supported inference or deeper meaning to check",
      "example": "You want protection but also worry about a long commitment.",
      "caution": "Needs preceding evidence; inference can be corrected",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G012",
      "category": "Listening",
      "name": "Summarise multiple points",
      "behavior": "Combines two or more concerns accurately",
      "example": "Your priorities are flexibility and predictable costs.",
      "caution": "Prior conversation must contain the points",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G013",
      "category": "Listening",
      "name": "Verify summary",
      "behavior": "Invites the other person to correct a recap",
      "example": "Have I understood that correctly?",
      "caution": "A summary must have been offered",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G014",
      "category": "Listening",
      "name": "Accept correction",
      "behavior": "Adjusts an interpretation after the person corrects it",
      "example": "Thank you; I misunderstood the timeline.",
      "caution": "Correction must occur; assess response sequence",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G015",
      "category": "Listening",
      "name": "Recall earlier detail",
      "behavior": "Returns accurately to information stated earlier",
      "example": "Earlier you said you wanted more time.",
      "caution": "Earlier relevant detail must be observable",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G016",
      "category": "Listening",
      "name": "Use customer information later",
      "behavior": "Uses a stated need to guide a later question or option",
      "example": "Because flexibility matters, let's discuss that feature.",
      "caution": "Compare earlier detail with later response",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G017",
      "category": "Listening",
      "name": "Respond before changing topic",
      "behavior": "Addresses the person's point before shifting the discussion",
      "example": "First, let me address your concern about timing.",
      "caution": "A concern or question needs to occur",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G018",
      "category": "Listening",
      "name": "Invite completion",
      "behavior": "Allows the person to finish or invites them to continue",
      "example": "Please go on; you were saying…",
      "caution": "Audio or turn sequence useful; do not treat every overlap as interruption",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G019",
      "category": "Empathy",
      "name": "Acknowledge concern",
      "behavior": "Recognises a concern raised by the person",
      "example": "I hear that the commitment worries you.",
      "caution": "Concern must be expressed; acknowledgement alone does not prove empathy",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G020",
      "category": "Empathy",
      "name": "Name stated concern accurately",
      "behavior": "Identifies the concern without changing its meaning",
      "example": "It sounds like timing is the main issue.",
      "caution": "Compare with earlier words; ask if uncertain",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G021",
      "category": "Empathy",
      "name": "Validate without judgement",
      "behavior": "Treats the concern as understandable or legitimate",
      "example": "It makes sense to consider that carefully.",
      "caution": "Not every situation requires explicit validation",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G022",
      "category": "Empathy",
      "name": "Invite elaboration",
      "behavior": "Invites the person to explain a concern further",
      "example": "Would you like to tell me more about that?",
      "caution": "A concern or relevant opportunity exists",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G023",
      "category": "Empathy",
      "name": "Avoid dismissing concern",
      "behavior": "Does not minimise or ignore a concern when responding",
      "example": "Let's look at the issue you raised.",
      "caution": "Use an observed response; absence in partial transcript is uncertain",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G024",
      "category": "Empathy",
      "name": "Affirm specific strength",
      "behavior": "Recognises a specific effort or strength without empty praise",
      "example": "You have thought carefully about your priorities.",
      "caution": "Genuine observed effort; do not reward flattery",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G025",
      "category": "Collaboration",
      "name": "Seek collaboration",
      "behavior": "Invites the other person's input on direction or next step",
      "example": "What would you like us to focus on first?",
      "caution": "An agenda or decision is being set",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G026",
      "category": "Collaboration",
      "name": "Invite correction",
      "behavior": "Explicitly invites the person to point out an error",
      "example": "Please tell me if I have misunderstood.",
      "caution": "A claim or summary is available to check",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G027",
      "category": "Collaboration",
      "name": "Invite other options",
      "behavior": "Asks whether the person wants to consider another route",
      "example": "Would you like to explore another option?",
      "caution": "Relevant alternatives should be available",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G028",
      "category": "Collaboration",
      "name": "Respond to preference",
      "behavior": "Changes the conversation after a preference is stated",
      "example": "Let's focus on the first option as you suggested.",
      "caution": "A preference must be expressed",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G029",
      "category": "Collaboration",
      "name": "Negotiate agenda",
      "behavior": "Agrees with the person on what to discuss",
      "example": "We can cover your main concern first.",
      "caution": "A choice of agenda exists",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G030",
      "category": "Autonomy",
      "name": "Emphasise autonomy",
      "behavior": "States that the choice belongs to the other person",
      "example": "It is your decision how to proceed.",
      "caution": "Do not imply choice where it does not exist",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G031",
      "category": "Autonomy",
      "name": "Seek permission to advise",
      "behavior": "Asks before offering a recommendation or persuasive input",
      "example": "Would it be okay if I shared an idea?",
      "caution": "Opportunity for advice; response may be verbal or contextual",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G032",
      "category": "Autonomy",
      "name": "Respect a request for time",
      "behavior": "Stops pushing for a decision after a time request",
      "example": "Of course; take the time you need.",
      "caution": "A request for time must occur",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G033",
      "category": "Autonomy",
      "name": "Respect refusal",
      "behavior": "Acknowledges no without continued pressure",
      "example": "Understood; we can stop here.",
      "caution": "A refusal must occur; not all follow-up is coercion",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G034",
      "category": "Autonomy",
      "name": "Offer relevant choice",
      "behavior": "States realistic alternatives including defer when appropriate",
      "example": "We can discuss this now or arrange another time.",
      "caution": "Available choices must be genuine",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G035",
      "category": "Autonomy",
      "name": "Ask preferred next step",
      "behavior": "Invites the person to choose how to continue",
      "example": "How would you like to proceed?",
      "caution": "A next-step decision exists",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G036",
      "category": "Information",
      "name": "Give neutral information",
      "behavior": "Presents an explanation without imposing a choice",
      "example": "This option has a fixed term.",
      "caution": "Correctness requires verified field-specific source",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G037",
      "category": "Information",
      "name": "Explain in plain language",
      "behavior": "Explains a technical term using accessible words",
      "example": "By waiting period, I mean time before a benefit applies.",
      "caution": "Technical term and opportunity to explain exist",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G038",
      "category": "Information",
      "name": "Break explanation into parts",
      "behavior": "Gives a manageable point before continuing",
      "example": "First let's discuss cost; then we can cover limits.",
      "caution": "Conversation length and setting matter",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G039",
      "category": "Information",
      "name": "Invite questions",
      "behavior": "Gives the person an opportunity to ask",
      "example": "What questions do you have so far?",
      "caution": "A meaningful explanation or decision is under discussion",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G040",
      "category": "Information",
      "name": "Check understanding",
      "behavior": "Asks person to explain understanding in own words",
      "example": "How would you explain the next step in your own words?",
      "caution": "Opportunity to check; do not infer understanding from yes",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G041",
      "category": "Information",
      "name": "Repair misunderstanding",
      "behavior": "Re-explains or corrects after an observed misunderstanding",
      "example": "Let me explain that differently.",
      "caution": "An actual misunderstanding must be apparent",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G042",
      "category": "Information",
      "name": "Explain trade-offs",
      "behavior": "Mentions relevant benefits and limitations of an option",
      "example": "This offers flexibility, but the cost may be higher.",
      "caution": "Needs correct scenario-specific facts",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G043",
      "category": "Information",
      "name": "Check preferred detail",
      "behavior": "Asks if the person wants more or less detail",
      "example": "Would more detail about that be useful?",
      "caution": "Detail should be available and relevant",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G044",
      "category": "Sequence",
      "name": "Discover before recommending",
      "behavior": "Asks relevant discovery questions before recommending",
      "example": "What matters most? … Based on that, consider this option.",
      "caution": "Requires a recommendation and suitable opportunity for discovery",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G045",
      "category": "Sequence",
      "name": "Link recommendation to need",
      "behavior": "States why an option relates to an earlier need",
      "example": "You mentioned flexibility, so this feature may help.",
      "caution": "Check stated need and actual option facts",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G046",
      "category": "Sequence",
      "name": "Address hesitation before proceeding",
      "behavior": "Acknowledges hesitation and responds before continuing",
      "example": "You are unsure about the commitment; let's discuss it.",
      "caution": "Hesitation must occur",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G047",
      "category": "Sequence",
      "name": "Agree next step",
      "behavior": "Summarises a mutually accepted next action",
      "example": "We agreed you will review the information first.",
      "caution": "A next step is discussed; do not force a decision",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G048",
      "category": "Sequence",
      "name": "Check invitation before continuation",
      "behavior": "Seeks agreement to continue after a sensitive topic",
      "example": "Is it okay to continue with this topic?",
      "caution": "Topic and continuation need to be relevant",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G049",
      "category": "Concerns",
      "name": "Advice without permission",
      "behavior": "Pushes a recommendation without seeking or establishing permission",
      "example": "You should do this; let me tell you why.",
      "caution": "Not every information statement is persuasion; inspect context",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G050",
      "category": "Concerns",
      "name": "Confronting response",
      "behavior": "Argues, shames or challenges the person's autonomy",
      "example": "You are wrong to feel that way.",
      "caution": "Code observed words; assess interaction context",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G051",
      "category": "Concerns",
      "name": "Repeated pressure after refusal",
      "behavior": "Continues urging agreement after a clear no",
      "example": "You said no, but sign now anyway.",
      "caution": "Clear refusal plus repeated pressure; distinguish clarification",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G052",
      "category": "Concerns",
      "name": "Unsupported urgency",
      "behavior": "Claims a deadline without a supported factual basis",
      "example": "You must decide in the next minute.",
      "caution": "Verify scenario facts; urgency alone is not automatically false",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G053",
      "category": "Concerns",
      "name": "Guilt or fear pressure",
      "behavior": "Uses guilt or fear to obtain agreement",
      "example": "If you cared about others, you would agree.",
      "caution": "Context needed; factual risk explanation is not automatically coercion",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G054",
      "category": "Concerns",
      "name": "Dismissive response",
      "behavior": "Minimises a concern rather than addressing it",
      "example": "That concern is silly.",
      "caution": "A concern and a response must be observable",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G055",
      "category": "Concerns",
      "name": "Contradicts earlier stated preference",
      "behavior": "Recommends or continues in conflict with the person's stated preference without addressing it",
      "example": "You said you cannot commit long term; sign for ten years.",
      "caution": "Need both stated preference and later action",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G056",
      "category": "Courtesy",
      "name": "Specific appreciation",
      "behavior": "Thanks the person for a specific relevant contribution",
      "example": "Thank you for explaining your concern.",
      "caution": "Courtesy is not proof of empathy and is not mandatory",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G057",
      "category": "Courtesy",
      "name": "Repair after error",
      "behavior": "Acknowledges a specific mistake and corrects it",
      "example": "Sorry, I gave the wrong figure; let me correct it.",
      "caution": "An observable error and correction must exist",
      "modality": "Transcript; audio optional"
    },
    {
      "id": "G058",
      "category": "Delivery",
      "name": "Overlapping speech",
      "behavior": "Notes overlap and whether it cuts off a meaningful point",
      "example": "Both speak; one person abandons their point.",
      "caution": "Audio required; supportive overlap is possible",
      "modality": "Audio / video"
    },
    {
      "id": "G059",
      "category": "Delivery",
      "name": "Pause after response",
      "behavior": "Notes a pause after a meaningful question or hesitation",
      "example": "Person pauses before answering.",
      "caution": "Audio required; no universal ideal length",
      "modality": "Audio / video"
    },
    {
      "id": "G060",
      "category": "Delivery",
      "name": "Turn opportunity",
      "behavior": "Notes whether each person has opportunity to contribute",
      "example": "Adviser pauses and invites a response.",
      "caution": "Turn count alone is not skill; situation matters",
      "modality": "Audio / video"
    },
    {
      "id": "G061",
      "category": "Visual",
      "name": "Explanatory gesture",
      "behavior": "Gesture visibly refers to a relevant object or diagram",
      "example": "Adviser points to the item being explained.",
      "caution": "Video required; camera angle and access matter",
      "modality": "Video (+ audio if needed)"
    },
    {
      "id": "G062",
      "category": "Visual",
      "name": "Visible attention to material",
      "behavior": "Person orients toward material being discussed",
      "example": "Adviser looks at the shared form.",
      "caution": "Video required; do not infer internal attention or empathy",
      "modality": "Video (+ audio if needed)"
    },
    {
      "id": "G063",
      "category": "Visual",
      "name": "Gesture connected to explanation",
      "behavior": "Visible movement accompanies a spoken explanation",
      "example": "Adviser traces a chart while explaining it.",
      "caution": "Video and audio required; meaning uncertain",
      "modality": "Video (+ audio if needed)"
    }
  ],
  "rubric": [
    {
      "id": "A3.1-01",
      "criterion": "Customer-First",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-02",
      "criterion": "Diagnosis Before Recommendation",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-03",
      "criterion": "Position Discovery",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-04",
      "criterion": "Interest and Priority Discovery",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-05",
      "criterion": "Balance Between Advising/Trust-Building and Selling Language/Tone",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-06",
      "criterion": "Explanation Clarity Without Overload",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-07",
      "criterion": "Pressure Management",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-08",
      "criterion": "Relevant, Better-Fit Guidance and Suitable Next Step",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-09",
      "criterion": "Trust and Customer Decision Confidence",
      "scoring": "0 / 5 / 10 / 20"
    },
    {
      "id": "A3.1-10",
      "criterion": "Avoidance of Product Pushing / Customer-led Guidance",
      "scoring": "0 / 5 / 10 / 20"
    }
  ]
};

export const signals = sourceWorkbook.signals;
export const rubricCriteria = sourceWorkbook.rubric;

