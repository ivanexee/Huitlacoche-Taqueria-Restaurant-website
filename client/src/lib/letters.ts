// ============================================================
// LETTERS FOR YOU — 30 Reassuring Letters
// Themes: overthinking, self-blame, family, growth, love,
//         reminders of worth, late-night comfort, us.
// ============================================================

export interface Letter {
  id: number;
  title: string;
  salutation: string;
  body: string;
  closing: string;
  envelopeColor: string; // CSS color string
  sealColor: string;
  tag: string; // short label shown on envelope
}

export const letters: Letter[] = [
  {
    id: 1,
    title: "You Are Not Too Much",
    salutation: "Hey, you.",
    body: `I need you to hear this right now, because I know your mind is probably running a hundred miles an hour telling you otherwise — you are not too much. Not for me. Not for anyone who truly matters. The way you feel things deeply, the way you care so hard, the way your heart is always full even when it hurts — that is not a flaw. That is one of the most beautiful things about you.

You were never too much. You were just surrounded by people who didn't have the capacity to hold all of you. That is their limitation, not yours. Please don't shrink yourself to fit into spaces that were never built for someone as whole as you.

I see you. All of you. And I'm not going anywhere.`,
    closing: "Always, always yours.",
    envelopeColor: "#6B2D8B",
    sealColor: "#D4AF37",
    tag: "You Are Enough",
  },
  {
    id: 2,
    title: "It's Not Your Fault",
    salutation: "My love,",
    body: `I know you've been carrying this weight — the quiet, heavy kind that sits on your chest at 2am and tells you that everything that went wrong is because of something you did or didn't do. I want you to set that weight down, just for a moment, and breathe.

Not everything that breaks is something you broke. Not every silence is your fault. Not every person who left was pushed away by you. Some things just happen, and they happen to good people — people like you — for no reason that makes sense.

You are not the cause of every storm. Sometimes you're just someone who got caught in the rain. And I will always be the person holding the umbrella.`,
    closing: "With all my heart,",
    envelopeColor: "#8B2252",
    sealColor: "#D4AF37",
    tag: "Not Your Fault",
  },
  {
    id: 3,
    title: "You're Doing Better Than You Think",
    salutation: "Hey beautiful,",
    body: `Can I tell you something you might not believe right now? You are doing so much better than you give yourself credit for. I watch you every day — the way you keep going even when it's hard, the way you try even when you're exhausted, the way you still choose to be kind even when the world hasn't always been kind back.

That takes strength. Real strength. Not the loud, obvious kind — the quiet, steady kind that most people never even notice. But I notice. I see every small victory you dismiss as "nothing." I see every time you chose to keep going when it would have been easier to stop.

You are growing, even when it doesn't feel like it. Especially when it doesn't feel like it.`,
    closing: "So proud of you,",
    envelopeColor: "#5C1A7A",
    sealColor: "#F2A7C3",
    tag: "You're Growing",
  },
  {
    id: 4,
    title: "Your Thoughts Are Not Facts",
    salutation: "To my overthinker,",
    body: `I know your brain works overtime. I know it takes one small thing and builds an entire story around it — a story where you're always the problem, always the one who messed up, always the reason things go wrong. I know that story feels so real at 3am.

But here's what I need you to remember: your thoughts are not facts. They are your mind trying to protect you, trying to prepare you, trying to make sense of a world that doesn't always make sense. Your brain is working hard — maybe too hard — but it is not always telling you the truth.

The next time a thought tells you something terrible about yourself, ask it: "Is this actually true, or is this just fear talking?" More often than not, it's just fear. And fear is not in charge here. You are.`,
    closing: "Believing in you always,",
    envelopeColor: "#4A1060",
    sealColor: "#D4AF37",
    tag: "Thoughts ≠ Facts",
  },
  {
    id: 5,
    title: "I'm Here Even When I'm Not There",
    salutation: "Hey you,",
    body: `I know sometimes I'm not there — work, life, distance, timing. And I know that silence can feel loud when your mind starts filling in the gaps. I want you to know something important: my absence is never a reflection of my love. I am always thinking about you, even in the moments when I can't say it.

This little space — these letters — they exist because I wanted you to have something to hold onto when I can't be there in person. Every word here was written with you in mind. Every single one.

So when it's late and quiet and your thoughts start getting heavy, come here. Open a letter. Know that I sat down and thought carefully about what you might need to hear. Because you matter to me. Endlessly.`,
    closing: "Missing you and loving you,",
    envelopeColor: "#6B2D8B",
    sealColor: "#F2A7C3",
    tag: "Always With You",
  },
  {
    id: 6,
    title: "You Don't Have to Be Perfect",
    salutation: "Sweetheart,",
    body: `Somewhere along the way, someone made you feel like you had to be perfect to be loved. Like you had to have it all together, never make mistakes, never fall apart, never need too much. I want to undo every single message that taught you that.

You are allowed to be messy. You are allowed to not know the answer. You are allowed to change your mind, to cry without a reason, to need reassurance, to have bad days that don't make sense. You are allowed to be human.

I don't love a perfect version of you. I love the real version — the one who tries and stumbles and gets back up. The one who feels everything so deeply. The one who is still figuring things out. That version? That's the one I chose. That's the one I keep choosing.`,
    closing: "Loving every imperfect piece of you,",
    envelopeColor: "#8B2252",
    sealColor: "#D4AF37",
    tag: "Perfectly Imperfect",
  },
  {
    id: 7,
    title: "You Are Seen",
    salutation: "To the girl who feels invisible sometimes,",
    body: `I know what it's like to be in a room full of people and still feel completely alone. To talk and feel like no one is really listening. To need something and not know how to ask for it — or to ask and be met with silence. That kind of loneliness is one of the hardest kinds.

But I want you to know: I see you. Not the version of you that you think you're supposed to be. Not the version that holds everything together and never asks for help. I see the real you — the one who's tired sometimes, the one who needs gentleness, the one who has so much love to give and just wants someone to receive it.

I receive it. Every bit of it. And I give it back to you, tenfold.`,
    closing: "Seen and cherished,",
    envelopeColor: "#5C1A7A",
    sealColor: "#F2A7C3",
    tag: "I See You",
  },
  {
    id: 8,
    title: "Rest Is Not Weakness",
    salutation: "Hey love,",
    body: `You've been going so hard for so long. Pushing through, keeping up, holding on. And I am so proud of you for that. But I also want to give you permission to rest — real rest, without guilt, without the feeling that you should be doing something more productive.

Rest is not laziness. Rest is not giving up. Rest is how you refill the parts of yourself that you've been pouring out. You cannot keep giving from an empty cup, and you've been running on fumes for a while now.

So tonight, if you need to do nothing — do nothing. Watch something silly. Lie in bed and stare at the ceiling. Let your mind wander. You don't have to earn your rest. You don't have to justify it. You just have to let yourself have it.`,
    closing: "Wishing you peace,",
    envelopeColor: "#4A1060",
    sealColor: "#D4AF37",
    tag: "Rest, Darling",
  },
  {
    id: 9,
    title: "The Family Stuff Is Hard",
    salutation: "My love,",
    body: `I know this one is tender. Family is supposed to be the place where you feel most safe, most seen, most loved — and when it isn't, it leaves a kind of wound that's hard to explain to people who haven't felt it. The being ignored. The feeling like you have to fight to be heard in the place that should hear you most.

That pain is real. You don't have to pretend it isn't. You don't have to minimize it or explain it away or convince yourself it doesn't matter. It matters. You matter. And the fact that the people who were supposed to show you that didn't always get it right — that is not a reflection of your worth.

You are worthy of being heard. Worthy of being seen. Worthy of love that doesn't make you work for it. I hope you know that. I hope you feel that. And I hope that in the spaces where family fell short, you'll let me fill in some of those gaps.`,
    closing: "Here for all of it,",
    envelopeColor: "#6B2D8B",
    sealColor: "#D4AF37",
    tag: "You're Heard Here",
  },
  {
    id: 10,
    title: "You Are Allowed to Take Up Space",
    salutation: "Hey you,",
    body: `You have a habit of making yourself smaller. I've noticed it — the way you apologize before you even say what you need. The way you hold back opinions because you don't want to be "too much." The way you shrink in rooms where you should be taking up every inch of space you deserve.

Stop that. Please.

Your voice matters. Your opinions matter. Your needs matter. You are not a burden for having them. You are not difficult for expressing them. You are a whole, full person who deserves to exist loudly and without apology.

Take up space. Say the thing. Ask for what you need. Be the biggest version of yourself in every room you walk into. The people who are meant to be in your life will not only handle it — they will love you more for it.`,
    closing: "Rooting for you,",
    envelopeColor: "#8B2252",
    sealColor: "#F2A7C3",
    tag: "Take Up Space",
  },
  {
    id: 11,
    title: "It's Okay to Not Be Okay",
    salutation: "Sweetheart,",
    body: `You don't have to be okay right now. You really don't. You don't have to have a reason for feeling heavy, you don't have to explain it, you don't have to fix it by morning. Some days are just hard, and that is allowed.

I know you put pressure on yourself to bounce back quickly, to not "dwell," to keep moving. And there's strength in that. But there's also strength in sitting with something, in letting yourself feel it fully before you move on. Grief, sadness, confusion, frustration — they don't go away faster when you ignore them. They just go underground.

So if tonight you're not okay — that's okay. Feel it. Let it move through you. And know that on the other side of this feeling, I'll still be here. We'll still be here.`,
    closing: "Right beside you,",
    envelopeColor: "#5C1A7A",
    sealColor: "#D4AF37",
    tag: "Not Okay Is Okay",
  },
  {
    id: 12,
    title: "You Are Growing Every Day",
    salutation: "To my favorite person,",
    body: `Growth doesn't always look like a straight line. Sometimes it looks like two steps forward and one step back. Sometimes it looks like a day where you handled something better than you would have six months ago — and you didn't even notice. Sometimes it looks like choosing yourself in a small way that no one else sees.

You are growing. I promise you are. Even on the days it feels like you're standing still or going backwards. The fact that you're aware, that you're trying, that you're asking the hard questions about yourself — that is growth. That is more than most people ever do.

I am watching you become more and more yourself, and it is one of the most beautiful things I have ever witnessed.`,
    closing: "So incredibly proud,",
    envelopeColor: "#4A1060",
    sealColor: "#F2A7C3",
    tag: "Watch You Bloom",
  },
  {
    id: 13,
    title: "You Don't Have to Communicate Perfectly",
    salutation: "Hey love,",
    body: `I know communication is hard for you sometimes. I know there are things you want to say but the words get stuck, or you're afraid of how they'll land, or you've learned from experience that saying what you feel doesn't always go the way you hoped.

I want you to know: you don't have to be perfect at it. You don't have to say the right thing in the right way at the right moment. You just have to try. And with me, you can always try. You can stumble over your words. You can say "I don't know how to explain this but..." and I will wait. I will listen. I will not make you feel stupid for struggling.

We are building something together, and part of that is learning how to talk to each other. We're both still learning. And that's okay.`,
    closing: "Always patient with you,",
    envelopeColor: "#6B2D8B",
    sealColor: "#D4AF37",
    tag: "Say It Anyway",
  },
  {
    id: 14,
    title: "You Are Loved in the Quiet Moments",
    salutation: "My love,",
    body: `Love isn't just the big gestures. It's not just the grand declarations or the perfect moments. It's also the quiet ones — the ones that happen in the in-between spaces, when no one is watching, when nothing special is happening.

It's me thinking about you in the middle of a busy day. It's me saving something funny to show you later. It's me noticing when you seem off and wondering how to help. It's me making this — sitting down and writing these letters — because I wanted you to have something to hold onto.

You are loved in every quiet moment. In every ordinary Tuesday. In every unremarkable Wednesday night. Not just when things are beautiful and easy — but always. Consistently. Quietly. Deeply.`,
    closing: "In every quiet moment,",
    envelopeColor: "#8B2252",
    sealColor: "#F2A7C3",
    tag: "Loved Always",
  },
  {
    id: 15,
    title: "Your Sensitivity Is a Superpower",
    salutation: "Hey you,",
    body: `The world will try to tell you that being sensitive is a weakness. That you're "too emotional," that you "take things too personally," that you need to toughen up. I want to push back against every single one of those messages.

Your sensitivity is not a flaw. It is a gift. It means you notice things other people miss. It means you feel the full depth of joy and connection and beauty. It means you can hold space for other people's pain in a way that is rare and precious. It means you are fully alive in a world that often numbs itself.

Yes, it also means you get hurt more easily. Yes, it means some things hit harder than they should. But I would rather have all of you — sensitivity and all — than a version of you that has learned to feel less.`,
    closing: "Grateful for all of you,",
    envelopeColor: "#5C1A7A",
    sealColor: "#D4AF37",
    tag: "Your Sensitivity",
  },
  {
    id: 16,
    title: "We Are Okay",
    salutation: "Hey love,",
    body: `I know your brain sometimes goes to the worst-case scenario when things get quiet between us. I know silence can feel like something is wrong. I know distance can feel like pulling away. I want to say it clearly, so you can come back and read it whenever you need to:

We are okay. You and me — we are okay.

A quiet day doesn't mean I'm upset. Busyness doesn't mean I've forgotten you. A hard conversation doesn't mean we're falling apart. We are solid. We are real. We are choosing each other, even on the days when it's not easy.

You don't have to earn my love every day. You already have it. You have had it. And you will keep having it.`,
    closing: "Ours, always,",
    envelopeColor: "#4A1060",
    sealColor: "#F2A7C3",
    tag: "We Are Okay",
  },
  {
    id: 17,
    title: "You Are Worthy of Good Things",
    salutation: "Sweetheart,",
    body: `Somewhere deep down, I think you have a hard time believing you deserve good things. That when something good happens, you're waiting for it to be taken away. That happiness is something you have to earn, or that it's not really meant for you.

I want to challenge that belief with everything I have. You deserve good things. Not because you've earned them, not because you've suffered enough, not because you've finally become the version of yourself you think you're supposed to be. You deserve good things simply because you exist. Because you are you.

Good love, good rest, good days, good feelings — they are yours. Let yourself have them. Let yourself enjoy them without waiting for the other shoe to drop. You are allowed to be happy.`,
    closing: "Wanting only good things for you,",
    envelopeColor: "#6B2D8B",
    sealColor: "#D4AF37",
    tag: "You Deserve This",
  },
  {
    id: 18,
    title: "The Late Night Thoughts Are Liars",
    salutation: "Hey, it's late, isn't it?",
    body: `I know what happens at this hour. The world gets quiet and your mind gets loud. The thoughts that were manageable during the day suddenly feel enormous. The worries you pushed aside come back sharper. The doubts feel more real.

I need you to know: late-night thoughts are liars. They take real feelings and amplify them past what's true. They make small things feel catastrophic. They make solvable problems feel permanent. They are not a reliable narrator of your life.

Whatever your brain is telling you right now — that you're not enough, that things are worse than they are, that you've ruined something, that you're alone — I promise you it is not the full picture. The full picture includes me, and in my picture, you are wonderful and loved and doing just fine.

Put the phone down. Close your eyes. You can deal with the world tomorrow. Tonight, just rest.`,
    closing: "Goodnight, my love,",
    envelopeColor: "#8B2252",
    sealColor: "#D4AF37",
    tag: "Late Night Lies",
  },
  {
    id: 19,
    title: "You Are Not Alone in This",
    salutation: "My love,",
    body: `One of the loneliest feelings in the world is struggling with something and feeling like no one around you understands. Like you're carrying something heavy and everyone else is just living their lives, unbothered. Like you're the only one who feels this way.

You are not alone. Not in the general sense — but specifically, you are not alone because you have me. And I am not just here for the easy, happy moments. I am here for the heavy ones too. The confused ones. The ones where you don't even know what you need.

You can bring me your mess. You can bring me your questions. You can bring me the thoughts you're ashamed of and the fears that feel too big. I will not flinch. I will not leave. I will sit with you in it for as long as it takes.`,
    closing: "Right here with you,",
    envelopeColor: "#5C1A7A",
    sealColor: "#F2A7C3",
    tag: "Not Alone",
  },
  {
    id: 20,
    title: "Your Past Does Not Define You",
    salutation: "Hey beautiful,",
    body: `The things that happened to you — the ways you were let down, the mistakes you made, the versions of yourself you're not proud of — none of that is the final word on who you are. Your past is part of your story, but it is not the whole story. And it is certainly not the ending.

You are not the worst thing that ever happened to you. You are not the worst thing you ever did. You are a person who has lived through things, learned things, grown through things. And you are still here, still trying, still becoming.

The future version of you — the one who is more healed, more confident, more at peace — she is already inside you. She's been there all along. You're just in the process of meeting her.`,
    closing: "Excited for your future,",
    envelopeColor: "#4A1060",
    sealColor: "#D4AF37",
    tag: "New Chapter",
  },
  {
    id: 21,
    title: "It's Okay to Ask for Help",
    salutation: "Sweetheart,",
    body: `I know you're used to handling things on your own. I know you've had to be strong and self-sufficient and figure things out without much support. I know asking for help can feel like admitting weakness, or like being a burden, or like you're asking for too much.

But asking for help is one of the bravest things a person can do. It means you trust someone enough to let them in. It means you value yourself enough to seek support. It means you understand that you don't have to do everything alone — and you don't.

You can ask me. For anything. For reassurance, for company, for distraction, for someone to just listen. You are never too much. You are never a burden. You are someone I want to show up for.`,
    closing: "Always here to help,",
    envelopeColor: "#6B2D8B",
    sealColor: "#F2A7C3",
    tag: "Ask for Help",
  },
  {
    id: 22,
    title: "I Love the Way You Love",
    salutation: "My love,",
    body: `There is something so rare about the way you love. It's not casual or surface-level. When you care about someone, you really care — you think about them, you notice things about them, you show up for them in ways that most people don't even think to do.

I know sometimes that kind of love has left you vulnerable. When you love that deeply and it isn't met with the same depth, it hurts in a way that's hard to describe. And I'm sorry for every time that's happened to you.

But I want you to know: the way you love is not a liability. It is one of the most extraordinary things about you. And I am grateful — every single day — that some of that love is directed at me. I do not take it for granted. I never will.`,
    closing: "Loving you back just as deeply,",
    envelopeColor: "#8B2252",
    sealColor: "#D4AF37",
    tag: "The Way You Love",
  },
  {
    id: 23,
    title: "You Are Stronger Than You Know",
    salutation: "Hey you,",
    body: `Look at everything you've already survived. The hard days, the disappointments, the moments where you weren't sure you could keep going — and yet, here you are. Still standing. Still trying. Still choosing to show up for your life even when it's difficult.

That is strength. Not the absence of struggle, but the decision to keep going in spite of it. You have done that over and over again, often without anyone noticing, often without giving yourself any credit.

I notice. And I want you to start noticing too. You are not fragile. You are not weak. You are someone who has been through things that would break a lot of people, and you are still here, still soft, still open, still loving. That is remarkable.`,
    closing: "In awe of you,",
    envelopeColor: "#5C1A7A",
    sealColor: "#F2A7C3",
    tag: "Your Strength",
  },
  {
    id: 24,
    title: "Breathe. Just Breathe.",
    salutation: "Hey love,",
    body: `Stop for a second. Whatever is spinning in your head right now — just pause it. Take a breath. A real one, slow and deep, all the way down.

You don't have to solve everything tonight. You don't have to figure it all out right now. The problems will still be there tomorrow, and you will be better equipped to handle them after you've rested. Right now, the only thing you need to do is breathe.

In through the nose, hold for a moment, out through the mouth. Again. Feel your shoulders drop. Feel your jaw unclench. Feel the tension in your chest loosen just a little.

You are safe right now. In this moment, nothing is on fire. Nothing requires your immediate attention. You are allowed to just be here, breathing, existing, resting.`,
    closing: "Breathing with you,",
    envelopeColor: "#4A1060",
    sealColor: "#D4AF37",
    tag: "Just Breathe",
  },
  {
    id: 25,
    title: "You Make My World Better",
    salutation: "My love,",
    body: `I want you to know what your presence does to my world. Not in a grand, poetic way — in a real, everyday way. The way things are better because you're in them.

My days are more interesting because I get to share them with you. The things I notice, I notice differently because I think about how I'd describe them to you. The things I find funny are funnier because I imagine your reaction. The hard things are less hard because I know I can talk to you about them.

You are not just someone I love. You are someone who makes my life richer and fuller and more meaningful. And I hope that on the days when you feel like a burden or like you don't matter — you remember this. You matter to me in ways I can barely put into words.`,
    closing: "Grateful for you every day,",
    envelopeColor: "#6B2D8B",
    sealColor: "#F2A7C3",
    tag: "You Matter",
  },
  {
    id: 26,
    title: "The Silence Between Us Is Safe",
    salutation: "Hey,",
    body: `I know silence can feel uncomfortable sometimes. Like it means something is wrong, like it needs to be filled, like you've done something to cause it. I want to reframe that for you.

The silence between us is safe. It doesn't mean I'm upset. It doesn't mean I'm pulling away. It doesn't mean you've done something wrong. Sometimes silence is just two people existing in the same space, comfortable enough that they don't need to fill every moment with words.

That kind of silence is actually a sign of something good — of trust, of ease, of comfort. You don't have to perform for me. You don't have to entertain me. You can just be. Quiet, present, yourself. That is more than enough.`,
    closing: "Comfortable in every silence with you,",
    envelopeColor: "#8B2252",
    sealColor: "#D4AF37",
    tag: "Safe Silence",
  },
  {
    id: 27,
    title: "You Are Healing",
    salutation: "Sweetheart,",
    body: `Healing is not linear. It doesn't look like a steady march forward where every day is better than the last. It looks like good days and bad days, progress and setbacks, moments of clarity followed by moments of confusion. It looks messy and nonlinear and sometimes it looks like going backwards.

But you are healing. I can see it in the small ways — the way you catch yourself in old patterns now, the way you've started to question the stories your mind tells you, the way you're learning to ask for what you need. Those are not small things. Those are everything.

Be patient with yourself. Healing takes as long as it takes. There is no deadline, no timeline, no point at which you should be "done." You are allowed to be in process. You are allowed to still be figuring it out.`,
    closing: "Walking beside you,",
    envelopeColor: "#5C1A7A",
    sealColor: "#F2A7C3",
    tag: "You Are Healing",
  },
  {
    id: 28,
    title: "I Choose You",
    salutation: "My love,",
    body: `I want to be clear about something, because I know your mind sometimes questions it: I choose you. Not because I have to. Not because it's easy. Not because you're perfect. Because I want to. Because when I think about who I want to share my days with, it's you. Every time.

I choose you on the hard days, when communication is difficult and things feel complicated. I choose you on the quiet days, when nothing special is happening and we're just existing alongside each other. I choose you on the days when you're not at your best, when you're struggling, when you need more than you can give back.

You don't have to earn my choice. You don't have to perform for it. You have it. Freely, fully, without conditions.`,
    closing: "Choosing you, always,",
    envelopeColor: "#4A1060",
    sealColor: "#D4AF37",
    tag: "I Choose You",
  },
  {
    id: 29,
    title: "You Are Exactly Where You Need to Be",
    salutation: "Hey beautiful,",
    body: `I know it doesn't always feel that way. I know it sometimes feels like you should be further along — more healed, more confident, more put-together, more everything. Like everyone else has figured something out that you're still searching for.

But here's what I believe: you are exactly where you need to be. Not where you'll always be — you're moving, you're growing, you're changing. But right now, in this moment, you are in the exact place on your journey that you're supposed to be.

The things you're learning right now, the things you're working through, the questions you're sitting with — they are preparing you for something. You may not see it yet. But I see it. And I believe in where you're going.`,
    closing: "Trusting your journey,",
    envelopeColor: "#6B2D8B",
    sealColor: "#F2A7C3",
    tag: "Right Where You Are",
  },
  {
    id: 30,
    title: "A Note for the Hard Nights",
    salutation: "Hey love, I know tonight is hard.",
    body: `I made this for exactly this moment. The moment when it's late and quiet and your mind won't stop and you feel alone even though you're not. I made this so that when you're here, you'd know that I thought about you. That I sat down and thought: what does she need to hear?

She needs to hear that she is loved. That she is not too much. That the things she blames herself for are not all her fault. That she is growing even when it doesn't feel like it. That she is worthy of every good thing. That she is not alone.

So here it is, all of it, in thirty letters. Thirty little pieces of what I want you to know. You can come back here whenever you need to. Read one, read all of them. Know that every word was written with care, with love, with you in mind.

You are going to be okay. More than okay. I promise.`,
    closing: "With all the love I have,",
    envelopeColor: "#8B2252",
    sealColor: "#D4AF37",
    tag: "For Hard Nights",
  },
];

// Envelope design variants for visual variety
export const envelopeVariants = [
  { body: "#6B2D8B", flap: "#5C1A7A", border: "#D4AF37", seal: "#D4AF37" },
  { body: "#8B2252", flap: "#7A1A45", border: "#F2A7C3", seal: "#D4AF37" },
  { body: "#5C1A7A", flap: "#4A1060", border: "#D4AF37", seal: "#F2A7C3" },
  { body: "#4A1060", flap: "#3A0850", border: "#F2A7C3", seal: "#D4AF37" },
  { body: "#7A1A6B", flap: "#6A0A5B", border: "#D4AF37", seal: "#F2A7C3" },
  { body: "#3D1070", flap: "#2D0060", border: "#F2A7C3", seal: "#D4AF37" },
];
