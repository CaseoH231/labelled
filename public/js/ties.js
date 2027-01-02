// Tie-breakers. When results are close, the ones still in it go head to head.
// Each result has one line for every question in `ask`, in the same order.
const ASK = ['Which one sounds most like you?', 'Which would hurt the most?', 'What do you need most?', 'What would your friends say about you?'];

export const TIES = {
  cabin: { ask: ASK, lines: {
    Ze: ['I end up in charge, whether I asked for it or not', 'Everyone watching me fail', 'Respect', '“They take over, but it works”'],
    Po: ['I’d drop everything for a friend, no questions asked', 'Losing a friend I could have saved', 'Space to move, and people to come back to', '“They’d do something really dumb for us”'],
    De: ['I look after things, and I notice when they’re struggling', 'Someone I raised or looked after leaving', 'Something to care for', '“They always make sure we’ve eaten”'],
    Ar: ['I don’t back down, especially for my people', 'Being called a coward', 'Something worth fighting for', '“You want them on your side”'],
    At: ['I like having a plan, and a backup for the backup', 'Being wrong in front of everybody', 'Time to think', '“They saw that coming”'],
    Ap: ['I make things, and I like making people feel better', 'Nobody caring about what I made', 'Somewhere to show what I can do', '“They light up a room”'],
    Am: ['I like my freedom, and I choose my people carefully', 'Being tied down', 'To answer to nobody', '“You have to earn it, but it’s worth it”'],
    He: ['I’m happiest with a project in front of me', 'Being told I’m useless', 'A quiet space and the right tools', '“They can fix anything except a conversation”'],
    Af: ['I can tell what people feel before they say it', 'Loving someone who doesn’t love me back', 'To be really seen', '“They knew before I did”'],
    Hm: ['There’s always a way around, and I’ll find it', 'Being stuck with no way out', 'Something new happening', '“Check your pockets”'],
    Di: ['I bring people together and let them be weird', 'Everyone going home', 'Good company', '“It’s not a party until they get here”'],
    Ha: ['I feel a lot more than I show, and I don’t forget', 'Being left out or forgotten', 'A few people who never leave', '“It took ages to know them properly”']
  } },
  class: { ask: ASK, lines: {
    Bb: ['I feel everything at full volume, and I’d put myself between danger and my friends', 'Not being strong enough when it counted', 'To let it all out', '“They go from zero to a hundred”'],
    Bd: ['I bring people together, and I know how to change the mood of a room', 'Being ignored', 'An audience, even if it’s one person', '“They could talk anyone into anything”'],
    Cl: ['I’m the one who patches people up and keeps them going', 'Not being able to help', 'To know everyone’s okay', '“We’d fall apart without them”'],
    Dr: ['I feel most like myself around living things, and I look after what’s mine', 'Seeing something beautiful ruined', 'Fresh air and no people', '“They like animals more than us”'],
    Fi: ['I show up, do the work and get good at it through practice', 'Letting my team down', 'A clear job to do', '“You can always count on them”'],
    Mo: ['I quietly work on myself until I’ve got it right', 'Knowing I didn’t try my best', 'Calm', '“They’re so much harder on themselves than anyone else is”'],
    Pa: ['When I give someone my word, I mean it completely', 'Breaking a promise', 'Something to believe in', '“They’ve never once lied to me”'],
    Ra: ['I like my own space, but I’d track down anyone who hurt my people', 'Being trapped indoors with strangers', 'Room to breathe', '“They disappear, but they always turn up when it matters”'],
    Ro: ['I find the clever way around, and I don’t always tell people how', 'Getting caught', 'A way out, just in case', '“How did they even do that?”'],
    So: ['There’s a lot going on inside me, and it comes out when I least expect it', 'Being told I’m too much', 'To stop holding it in', '“They have no idea how talented they are”'],
    Wa: ['I have a dark side I’m fond of, and I’d make a risky deal for the right reason', 'Being ordinary', 'Someone who isn’t scared of the real me', '“They’re a bit spooky and we love it”'],
    Wi: ['I want to understand how everything works', 'Being made to feel stupid', 'Answers', '“Ask them, they’ll know”']
  } },
  nation: { ask: ASK, lines: {
    W: ['I feel things deeply and hold on tight to my people', 'Someone I love drifting away', 'To feel close to people', '“They feel everything”'],
    E: ['I’m steady, and I don’t get pushed around', 'Something solid in my life falling apart', 'To know where I stand', '“Good luck changing their mind”'],
    F: ['I want to be great at what I do', 'Giving it everything and still failing', 'A goal', '“They don’t do anything halfway”'],
    A: ['I’d rather be free than right', 'Being trapped in someone else’s plan', 'Room to breathe', '“Nothing ever seems to bother them”']
  } },
  faction: { ask: ASK, lines: {
    Ab: ['I put other people first', 'Finding out I’d been selfish', 'To be useful', '“They never think about themselves”'],
    Am: ['I keep things kind and peaceful', 'Everybody I love fighting', 'People getting along', '“They make everywhere feel like home”'],
    Ca: ['I say what’s true', 'Being lied to by someone I trusted', 'People being straight with me', '“They’ll tell you, even if you didn’t ask”'],
    Da: ['I do it even when I’m scared', 'Freezing when somebody needed me', 'A bit of danger', '“They’ll try anything once”'],
    Er: ['I want to understand everything', 'Being wrong about something big', 'To keep learning', '“They had to look it up straight away”']
  } },
  house: { ask: ASK, lines: {
    Gr: ['I’d rather do it badly than not do it', 'Hanging back when I could have done something', 'Something worth being brave for', '“They were already halfway out of the door”'],
    Hu: ['I’d rather be relied on than noticed', 'Being the one who let everybody down', 'A place where I belong', '“If they said they’d do it, it’s done”'],
    Ra: ['I’d rather know, even if I don’t like the answer', 'Being wrong about something I was sure of', 'Something new to think about', '“I have no idea how their brain works”'],
    Sl: ['I’d rather aim high and be called too much', 'My closest person choosing somebody else', 'To make something of myself', '“They’ve had a plan this whole time”']
  } },
  patronus: { ask: ['Which one sounds most like you?', 'What are you most scared of?', 'What makes you feel better?'], lines: {
    St: ['I stay calm so other people can', 'Not being there when I’m needed', 'A long walk somewhere quiet'],
    Ot: ['I’m small trouble, but I’m good company', 'Being bored forever', 'Messing around with someone I like'],
    Fo: ['I’m always two steps ahead, just in case', 'Being cornered', 'Getting away with something'],
    Wo: ['My people come first, and everyone else has to wait', 'My group falling apart', 'All of us in the same room'],
    Ha: ['I notice every little thing, and some of it’s too much', 'Not being able to get away', 'Somewhere soft and safe'],
    Ow: ['I’d rather watch for a while and then say one useful thing', 'Missing something important', 'The quiet after everyone’s asleep'],
    Ra: ['I remember everything and laugh at the wrong moments', 'Being forgotten', 'Finding something strange and interesting'],
    Ho: ['When I love someone, that’s it, they’re stuck with me', 'Being left behind', 'Someone being happy to see me'],
    Ca: ['You can know me, but only if I decide so', 'Letting the wrong person in', 'A closed door and my own company'],
    Ba: ['Leave me alone and I’m lovely, push me and I won’t move', 'Losing my home', 'My own bed and my own things'],
    Hr: ['I need room, or I start to go a bit mad', 'Being held back', 'Going fast with music on'],
    Sw: ['I look fine, and I’m working very hard at it', 'Losing the person I love most', 'Being held'],
    Do: ['I’d rather be laughing with somebody', 'Being completely alone', 'Making someone else laugh'],
    Be: ['I’m soft until someone hurts a person I love', 'Not being strong enough', 'A big meal and a long sleep'],
    Sn: ['People get me wrong, and I let them', 'Being known by somebody who’d use it', 'Shedding the whole day and starting again'],
    He: ['I’m happy standing still while everybody else rushes', 'Too much noise, all the time', 'Being on my own near water']
  } },
  wand: { ask: ['The shopkeeper squints at you. Which sounds most like you?', 'Two boxes rattle. Which would hurt more?', 'Last box. Which do you want more?'], lines: {
    Fi: ['I get knocked down and I get back up', 'Giving up', 'To be unbreakable'], Ho: ['I get angry because I care', 'Hurting someone I was trying to protect', 'To keep people safe'],
    Wi: ['I doubt myself more than I should', 'Proving everybody who doubted me right', 'To see what I can really do'], Oa: ['I stay, even when it’s hard', 'A friend giving up on me', 'People I can count on'],
    Ye: ['I’m a lot, and I know it', 'Living a small, dull life', 'To leave a mark'], Ha: ['I’m two opposite things at once', 'People only seeing one side of me', 'Someone who gets all of it'],
    Ch: ['I’m stronger than I look, and I keep it under control', 'Losing control', 'To master something'], As: ['Once I’ve made up my mind, that’s it', 'Being talked out of who I am', 'To stay true to my people'],
    Eb: ['I’m me, whether people like it or not', 'Having to pretend', 'To be left to be myself'], Ce: ['I notice, and I don’t forget', 'Being fooled by someone I loved', 'The truth'],
    Hz: ['I feel it all, and it shows', 'Feeling nothing', 'To feel understood'], Ro: ['I’m kind, even when it costs me', 'Finding out I’d been cruel', 'To do some good'],
    Ph: ['I do things in my own time', 'Losing my freedom', 'To find my own way'], Un: ['I give my heart slowly and keep it there', 'Being betrayed', 'Something that lasts'], Dr: ['I go big or not at all', 'Being held back', 'To be powerful']
  } },
  district: { ask: ASK, lines: {
    D1: ['I like to shine, and I’m good at it', 'Being laughed at', 'To be admired', '“They always look like they’ve got it together”'],
    D2: ['I do the hard thing because somebody has to', 'Being called weak', 'A challenge', '“They never quit”'],
    D3: ['I’ll think my way out of it', 'Nobody listening when I was right', 'Something to work out', '“They had it figured out ages ago”'],
    D4: ['I stay calm when the water gets rough', 'Losing someone I couldn’t reach', 'The people I love, safe', '“They’re so easy to like”'],
    D5: ['I’d rather be underestimated than watched', 'My secrets getting out', 'To be left alone', '“I keep forgetting they’re here, then they say something genius”'],
    D6: ['Half of me is always somewhere else', 'Being stuck here forever', 'To go somewhere', '“They’re in their own little world”'],
    D7: ['I say it, and I deal with it after', 'Having nobody left to lose', 'To stop pretending', '“They said what we were all thinking”'],
    D8: ['I don’t accept “that’s just how it is”', 'Watching people give up', 'Something worth standing up for', '“They’d start a revolution over this”'],
    D9: ['I just get on with it', 'Working so hard and nobody noticing', 'Someone to notice', '“They do so much and never say anything”'],
    D10: ['I look after things that can’t look after themselves', 'Letting something in my care suffer', 'Useful work and a quiet evening', '“They’re so patient, it’s unreal”'],
    D11: ['Everything I do is for my family', 'Not being there when they needed me', 'My family around me', '“They’d share their last bit of bread”'],
    D12: ['I’ll survive this, and so will you', 'Not protecting the person I promised to', 'Everyone I love fed and safe', '“They’re prickly, but they’d die for you”']
  } },
  mbti: { ask: ['That one’s nearly even. Which is more you?', 'What would your friends say?', 'Still close. Which is harder for you?'], lines: {
    E: ['I’d rather be with people', '“They never stop talking”', 'A whole day with nobody around'], I: ['I’d rather have time to myself', '“They’ve gone quiet again”', 'A whole day with no time alone'],
    S: ['I like facts', '“They’re so practical”', 'Plans with no details'], N: ['I like ideas', '“Where did that even come from?”', 'Doing the same thing the same way every day'],
    T: ['I ask if it makes sense', '“They’re a bit blunt”', 'Talking about feelings for an hour'], F: ['I ask how it’ll make people feel', '“They care so much”', 'Telling someone something that’ll hurt them'],
    J: ['I like knowing what’s happening', '“They’ve already made a list”', 'Plans changing at the last minute'], P: ['I like leaving it open', '“They’ll work it out on the day”', 'Having every hour planned for me'],
    A: ['I’m okay with how I am', '“Nothing shakes them”', 'Understanding why people worry so much'], B: ['I’m always trying to be better', '“They’re way too hard on themselves”', 'Letting something go']
  } },
  enneagram: { ask: ['Still very close. Which would your friends tease you about?', 'Which compliment would mean the most?', 'Last one. Which do you do too much?'], lines: {
    1: ['Fixing things that were fine', '“You did that exactly right”', 'Correct things'], 2: ['Mothering everybody', '“I don’t know what I’d do without you”', 'Give'], 3: ['Turning everything into a competition', '“You’re so good at this”', 'Achieve'],
    4: ['Being dramatic about it', '“There’s nobody else like you”', 'Feel'], 5: ['Disappearing for days', '“How do you know all this?”', 'Think'], 6: ['Asking “but what if?”', '“I trust you completely”', 'Worry'],
    7: ['Never finishing anything', '“You make everything more fun”', 'Plan the next thing'], 8: ['Starting arguments', '“I feel safe with you around”', 'Push'], 9: ['Saying “I don’t mind”', '“You make everything calmer”', 'Go along with it']
  } }
};

// Extra alignment questions, asked only when you’re right on the edge.
export const EDGE = {
  L: [
    ['The guards wave you through without checking.', ['Brilliant, keep walking', -2], ['Show them my papers anyway', 2], ['Walk quickly and don’t ask', 0]],
    ['Your party votes on a plan and you lose.', ['We voted, so I’m in', 2], ['I’ll go along, unless it goes wrong', 0], ['I’m doing mine', -2]],
    ['Someone breaks a tradition your village has always kept.', ['Good, it was getting old', -2], ['Depends why they did it', 0], ['Traditions are there for a reason', 2]],
    ['You could finish the quest early by bending the deal.', ['A deal’s a deal', 2], ['Bend it, they’ll never know', -2], ['Ask if they’d mind', 0]]
  ],
  G: [
    ['A rival drops something valuable and doesn’t notice.', ['Run after them', 2], ['Finders keepers', -2], ['Leave it where it is', 0]],
    ['There’s one healing potion left and two people hurt.', ['Whoever needs it most', 2], ['Whoever’s more use in the fight', 0], ['I’m keeping it', -2]],
    ['A villain offers you a job. Good pay, no questions.', ['How good is the pay?', -2], ['No, and I’m warning people', 2], ['No thanks, not my business', 0]],
    ['Nobody would ever know what you did.', ['Then I’d please myself', -2], ['I’d know, so I’d do the right thing', 2], ['I’d probably do what’s easiest', 0]]
  ]
};
