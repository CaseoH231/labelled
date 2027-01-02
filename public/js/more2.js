// Dæmon, Magic guild, Pokémon type, Warriors clan and temperament.
import { icon } from './icons.js';

const HUE = { W: '#f3ead0', U: '#3b86c8', B: '#3a3340', R: '#d4492f', G: '#3f8f4f' };
const duo = (a, b) => `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4a20 20 0 0 0 0 40z" fill="${HUE[a]}"/><path d="M24 4a20 20 0 0 1 0 40z" fill="${HUE[b]}"/><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`;

export const MORE2 = [
{
  id: 'daemon', name: 'Dæmon', from: 'His Dark Materials', type: 'pick', mode: 'shift', free: true, hint: 'Pine marten',
  theme: { bg: '#b9c8e8', ink: '#16234a', card: '#eef3ff', cardInk: '#16234a', hot: '#a5441f', on: '#fff4e6', font: 'Gloock', dust: 'motes' },
  title: 'What shape is your soul?',
  about: 'In Lyra’s world your soul walks beside you as an animal. While you’re a child it changes shape all the time, and one day it settles into the one that’s really you. Yours hasn’t settled yet.',
  how: 'Your dæmon keeps changing while it listens. Answer it, and it’ll get closer to settling.',
  reveal: ['It’s stopped changing.', 'Look at it properly'],
  results: {
    Ca: { n: 'Cat', e: icon('Lynx'), d: 'Proud, private and nobody’s fool. You decide who gets close, and you never beg for anything.' },
    Ma: { n: 'Pine marten', e: icon('Stoat'), d: 'Quick, curious and braver than is strictly sensible. If there’s a gap in the wall, you’re through it.' },
    Mo: { n: 'Moth', d: 'Soft, strange and drawn to lovely things. You feel a great deal, and you do it quietly.' },
    Ha: { n: 'Hawk', d: 'Clear-eyed and direct. You see what matters from a long way off, and you go straight for it.' },
    Mk: { n: 'Monkey', d: 'Clever hands and a cleverer mouth. You’re always up to something, and it’s usually funny.' },
    Mu: { n: 'Mouse', d: 'Gentle and easily missed, which is a mistake on their part. You notice everything, and you’re brave when it counts.' },
    Ra: { n: 'Raven', e: icon('Raven'), d: 'Sharp, dark-humoured and hungry for the truth. You remember what people would rather you’d forgotten.' },
    Do: { n: 'Dog', e: icon('Hound'), d: 'Loyal all the way down. You love openly, you turn up, and you’d follow your people anywhere.' },
    Li: { n: 'Lizard', d: 'Still, patient and self-contained. You need warmth and time, and you don’t waste words.' },
    Go: { n: 'Goose', d: 'Bold, loud when it matters, and very hard to move. People laugh until they’ve crossed you.' },
    He: { n: 'Hedgehog', d: 'Prickly outside, soft inside, and careful about who finds that out. You’re worth the wait.' },
    Bt: { n: 'Bat', d: 'You come alive when everyone else has gone to sleep. You find your way by a sense other people don’t have.' }
  },
  questions: [
    ['When you were little, what did your dæmon do most?', ['Hid in my pocket', 'Mu He Li'], ['Flew off to look at things', 'Ha Ra Bt'], ['Climbed everything', 'Mk Ca Ma'], ['Stayed right beside me', 'Do Go Mo']],
    ['A stranger asks you a strange question.', ['Answer honestly', 'Do Go Ha'], ['Answer with another question', 'Ca Ra Mk'], ['Say as little as I can', 'Li He Bt'], ['Wonder what they really want', 'Mu Mo Ma']],
    ['Which word fits your mind?', ['Quick', 'Ma Mk Mu'], ['Sharp', 'Ha Ca Ra'], ['Deep', 'Bt Mo Li'], ['Steady', 'Do Go He']],
    ['It’s the middle of the night.', ['I’m wide awake, this is my time', 'Bt Mo Ca'], ['Asleep, with people nearby', 'Do Go Mu'], ['I’m planning something', 'Ra Mk Ma'], ['I’m asleep, I like early mornings', 'Ha Li He']],
    ['Someone breaks a promise to you.', ['They’re going to hear about it', 'Go Ha Do'], ['They don’t get another chance', 'Ca Ra Li'], ['It hurts, and I hide it', 'He Mo Mu'], ['I’ll get them back, just a bit', 'Mk Ma Bt']],
    ['What do you want most?', ['Home', 'Mu Do He'], ['The truth', 'Ra Ha Bt'], ['To be left free', 'Ca Go Li'], ['Something wonderful', 'Mo Ma Mk']],
    ['In your group, you’re...', ['The one out in front', 'Go Ha Mk'], ['The warm one', 'Do Mu Ma'], ['The one who notices', 'Ra Bt Mo'], ['The one who comes and goes', 'Ca Li He']],
    ['You’re frightened.', ['Go very still', 'Li Mo He'], ['Get away fast', 'Mu Ma Bt'], ['Make a lot of noise', 'Go Mk Ra'], ['Stand my ground', 'Do Ha Ca']],
    ['Your kind of weather?', ['Hot sun', 'Li Ca Mk'], ['A proper storm', 'Ra Ha Bt'], ['Soft rain', 'He Mo Go'], ['Crisp snow', 'Ma Do Mu']],
    ['What don’t most people know about you?', ['I’m softer than I look', 'He Ca Ha'], ['I’m braver than I look', 'Mu Mo Ma'], ['I’m lonelier than I look', 'Bt Ra Li'], ['I’m sillier than I look', 'Do Go Mk']],
    ['There’s a locked room at the end of the hall.', ['Look for the key, however long it takes', 'Ra Li Mo'], ['Squeeze in through a gap', 'Mu Ma Bt'], ['Ask whose room it is', 'Do Go He'], ['Get in now, worry later', 'Mk Ca Ha']],
    ['How do you show someone you love them?', ['Stay close and watch over them', 'Do Ca Ha'], ['Bring them things', 'Mk Go Mu'], ['Tease them without mercy', 'Ma Bt Ra'], ['Quietly, and hope they notice', 'Mo He Li']],
    ['How do you like to travel?', ['High up, seeing all of it', 'Ha Go Bt'], ['By the back ways', 'Mu Li Ma'], ['With good company', 'Do Mk Ra'], ['Only if I really have to', 'He Ca Mo']],
    ['When your dæmon settles, you’ll feel...', ['Relieved', 'Mu He Do'], ['Proud', 'Ha Ca Go'], ['Curious', 'Ra Mk Ma'], ['A little bit sad', 'Mo Bt Li']]
  ]
},
{
  id: 'guild', name: 'Guild', from: 'Magic: The Gathering', type: 'pair', mode: 'hand',
  theme: { bg: '#4a2d63', ink: '#f6ecff', card: '#fbf3e2', cardInk: '#2b1a3c', hot: '#f4c04e', on: '#2b1a3c', font: 'Almendra', dust: 'motes' },
  title: 'Which guild would take you?',
  about: 'Magic has five colours, and each one believes in something different. In the city of Ravnica, every pair of colours has a guild. We’ll find your two strongest colours, and that tells us whose door to knock on.',
  how: 'You’re holding five cards. Play one by dragging it up to the table, or just tap it.',
  reveal: ['The last card is played.', 'Open the guild door'],
  results: { W: { n: 'White', e: '' }, U: { n: 'Blue', e: '' }, B: { n: 'Black', e: '' }, R: { n: 'Red', e: '' }, G: { n: 'Green', e: '' } },
  colours: { W: 'White wants peace and order', U: 'Blue wants knowledge', B: 'Black wants power and choice', R: 'Red wants freedom and feeling', G: 'Green wants growth and belonging' },
  pairs: {
    WU: { n: 'Azorius', e: duo('W', 'U'), d: 'Law and logic. You think things work better with good rules, and you’ve probably already written some.' },
    UB: { n: 'Dimir', e: duo('U', 'B'), d: 'Secrets and schemes. You listen more than you talk, and you know much more than you let on.' },
    BR: { n: 'Rakdos', e: duo('B', 'R'), d: 'Chaos and showmanship. You want life loud, wild and completely your own.' },
    RG: { n: 'Gruul', e: duo('R', 'G'), d: 'Wild and proud of it. You trust your gut, you hate being fenced in, and you’d fight anything for your clan.' },
    WG: { n: 'Selesnya', e: duo('G', 'W'), d: 'Everyone together. You look after people and living things, and you believe nobody should be left out.' },
    WB: { n: 'Orzhov', e: duo('W', 'B'), d: 'Loyalty with a price. You remember every favour and every debt, and your inner circle does very well.' },
    UR: { n: 'Izzet', e: duo('U', 'R'), d: 'Brilliant and slightly on fire. You have ten ideas a day, and you try the dangerous one first.' },
    BG: { n: 'Golgari', e: duo('B', 'G'), d: 'Life out of decay. You waste nothing, you’re comfortable in the dark, and you make things grow where nobody else could.' },
    WR: { n: 'Boros', e: duo('R', 'W'), d: 'Justice with a temper. If something’s wrong you can’t sit still, and you run in first.' },
    UG: { n: 'Simic', e: duo('G', 'U'), d: 'Curious about everything alive. You want to know how it works, and then how it could work better.' }
  },
  questions: [
    ['The best kind of day?', ['Everything goes to plan', 'W'], ['I learn something strange', 'U'], ['I get exactly what I wanted', 'B'], ['Something completely unexpected', 'R'], ['Outside, nowhere to be', 'G']],
    ['What makes a group strong?', ['Everyone’s different and does what they’re good at', 'G'], ['They’d do anything for each other', 'R'], ['Clear rules everybody follows', 'W'], ['Everyone gets something out of it', 'B'], ['Good information', 'U']],
    ['You’re given a day to change one law.', ['Get rid of it completely', 'R'], ['Change it so it helps me and mine', 'B'], ['Protect somewhere wild', 'G'], ['Make it fairer', 'W'], ['Study what it actually does first', 'U']],
    ['Why do you get up in the morning?', ['There’s so much I don’t know yet', 'U'], ['People are counting on me', 'W'], ['I’ve got things to get', 'B'], ['It’s just what living things do', 'G'], ['Because something might happen', 'R']],
    ['Someone betrays you.', ['They’ll pay for it, eventually', 'B'], ['I tell them exactly what I think', 'R'], ['I want to know why', 'U'], ['My people close ranks', 'G'], ['I want it dealt with properly', 'W']],
    ['Pick a place in the city.', ['An overgrown garden', 'G'], ['A library with no windows', 'U'], ['A square full of people', 'W'], ['A loud bar', 'R'], ['A back room with a good lock', 'B']],
    ['What’s the worst sin?', ['Giving up what you feel', 'R'], ['Being cruel to people who can’t fight back', 'W'], ['Refusing to learn', 'U'], ['Wasting things', 'G'], ['Wasting what you’re good at', 'B']],
    ['You find something powerful and dangerous.', ['Test it, carefully', 'U'], ['Set it off', 'R'], ['Learn to use it before somebody else does', 'B'], ['Lock it away', 'W'], ['Put it back where it came from', 'G']],
    ['How do you win?', ['By outlasting everyone', 'G'], ['Together', 'W'], ['However I have to', 'B'], ['By knowing what’s coming', 'U'], ['Fast', 'R']],
    ['What would people thank you for?', ['Saying what nobody else would', 'B'], ['Keeping the peace', 'W'], ['Making it fun', 'R'], ['Being there, year after year', 'G'], ['Working out the answer', 'U']],
    ['Your room is...', ['Full of plants or animals', 'G'], ['Tidy', 'W'], ['Full of half-read books and half-made things', 'U'], ['An explosion', 'R'], ['Private', 'B']],
    ['A rule gets in your way.', ['Find the loophole', 'U'], ['Break it', 'R'], ['Work out who I can talk to', 'B'], ['Follow it, or get it changed', 'W'], ['Go around, like water', 'G']],
    ['What scares you?', ['Being powerless', 'B'], ['Everything falling into chaos', 'W'], ['Being wrong about something big', 'U'], ['Being numb', 'R'], ['Everything wild disappearing', 'G']],
    ['Somebody weaker needs help.', ['Help them. That’s what strength is for', 'W'], ['Help them, and remember that I did', 'B'], ['Help them get strong enough to manage', 'G'], ['Jump in before I’ve thought about it', 'R'], ['Work out what’d actually fix it', 'U']],
    ['Finish the sentence: people should be...', ['Free', 'R'], ['Kind to each other', 'W'], ['Curious', 'U'], ['Honest about what they want', 'B'], ['Themselves', 'G']]
  ]
},
{
  id: 'pokemon', name: 'Pokémon type', from: 'Pokémon', type: 'pick', mode: 'grass', second: 'with a bit of',
  theme: { bg: '#8ccf6c', ink: '#12320f', card: '#f4ffe9', cardInk: '#12320f', hot: '#d8322f', on: '#ffffff', font: 'Fredoka', dust: 'petals' },
  title: 'What type would you be?',
  about: 'If you were a Pokémon, what would it say next to your name? All 18 types are hiding in here, and you’ll get a main type plus a second one that came close.',
  how: 'Something’s rustling. Tap the patch of grass with your answer in it.',
  reveal: ['A wild YOU appeared!', 'Check your type'],
  results: {
    No: { n: 'Normal', e: icon('Plain'), d: 'Easy to be around and good at a bit of everything. You don’t need to show off, and people relax near you.' },
    Fi: { n: 'Fire', e: icon('Flame'), d: 'Warm, passionate and quick to flare up. When you care about something, everyone can feel the heat.' },
    Wa: { n: 'Water', e: icon('Drop'), d: 'Calm on top with a lot going on below. You adapt to almost anything, and you’re stronger than you look.' },
    El: { n: 'Electric', e: icon('Bolt'), d: 'Fast, bright and a bit much, in a good way. You walk in and the room wakes up.' },
    Gr: { n: 'Grass', e: icon('Leaf'), d: 'Gentle, patient and always growing. You look after things, and you come back after every winter.' },
    Ic: { n: 'Ice', e: icon('Snow'), d: 'Cool, graceful and hard to read. You don’t let many people in, but it’s lovely in there.' },
    Fg: { n: 'Fighting', e: icon('Glove'), d: 'All heart and hard work. You earn what you get, and you get back up every time.' },
    Po: { n: 'Poison', e: icon('Poison'), d: 'Sharp-tongued and misunderstood. You’re fiercely loyal to the few people who bothered to get to know you.' },
    Gd: { n: 'Ground', e: icon('Ground'), d: 'Practical and dependable. You keep everyone’s feet on the floor, and not much knocks you over.' },
    Fl: { n: 'Flying', e: icon('Feather'), d: 'Free, light and hard to hold on to. You see the big picture, and you hate being kept in.' },
    Ps: { n: 'Psychic', e: icon('Psychic'), d: 'Thoughtful and a little spooky. You pick up on things people haven’t said yet.' },
    Bu: { n: 'Bug', e: icon('Bug'), d: 'Underestimated, hard-working and always changing. You’re building up to something great.' },
    Ro: { n: 'Rock', e: icon('Rock'), d: 'Solid, stubborn and always there. You don’t change your mind easily, and people lean on you for it.' },
    Gh: { n: 'Ghost', e: icon('Ghost'), d: 'Strange, funny and a bit lonely. You love a good scare, and you feel at home in odd places.' },
    Dr: { n: 'Dragon', e: icon('Dragon'), d: 'Proud, powerful and a slow burner. You know you’re capable of something big, and you’re right.' },
    Da: { n: 'Dark', e: icon('Dark'), d: 'Clever, moody and a rule-bender. You play the villain, but you’ve got a much softer heart than you admit.' },
    St: { n: 'Steel', e: icon('Steel'), d: 'Disciplined and tough to crack. You protect yourself well, and you protect your people even better.' },
    Fa: { n: 'Fairy', e: icon('Fairy'), d: 'Kind, playful and surprisingly dangerous. People who think you’re just sweet only make that mistake once.' }
  },
  questions: [
    ['What do people notice about you first?', ['My energy', 'El Fi Fg'], ['How calm I am', 'Wa Ic Ro'], ['That I’m a bit odd', 'Gh Bu Ps'], ['That I’m kind', 'Fa Gr No'], ['My confidence', 'Dr St Fl'], ['My sharp side', 'Da Po Gd']],
    ['How do you battle?', ['Hit hard', 'Fi Fg Dr'], ['Outlast them', 'Ro St Gd'], ['Be quicker', 'El Fl Bu'], ['Get in their head', 'Ps Gh Da'], ['Wear them down', 'Po Gr Ic'], ['Change to suit them', 'Wa No Fa']],
    ['Where would a trainer find you?', ['A cave in the mountains', 'Ro Gd Dr'], ['By the water', 'Wa Fl No'], ['Deep in the forest', 'Gr Bu Fa'], ['The city, after dark', 'El Da Po'], ['Somewhere cold and quiet', 'Ic St Ps'], ['By a campfire, telling stories', 'Fi Fg Gh']],
    ['Your friend is really upset.', ['Hug them', 'Fa No Gr'], ['Make them laugh', 'El Gh Fl'], ['Get angry for them', 'Fi Da Fg'], ['Just listen', 'Wa Ps Ro'], ['Do something useful', 'St Gd Bu'], ['Tell them the blunt truth, nicely', 'Po Ic Dr']],
    ['What bothers you most?', ['Being bored', 'El Fl Fi'], ['Being underestimated', 'Bu Dr Fg'], ['Being alone', 'No Fa Gh'], ['Being crowded', 'Ic Ro Ps'], ['Being lied to', 'St Da Wa'], ['Good things going to waste', 'Gr Gd Po']],
    ['What are you like in the morning?', ['Up with the birds', 'Gr Fl No'], ['Don’t talk to me for an hour', 'Ro Gh Ic'], ['Already moving', 'Fg El Fi'], ['Sorting out my day', 'St Ps Gd'], ['Depends on my mood', 'Wa Fa Dr'], ['Mornings are my enemy', 'Da Po Bu']],
    ['What’s your hidden strength?', ['I never give up', 'Bu Fg Ro'], ['I understand people', 'Ps Fa Wa'], ['I can turn bad things into something useful', 'Po Gr Gd'], ['I keep my cool', 'Ic St Da'], ['I make things happen', 'El Fi Dr'], ['I get on with anyone', 'No Fl Gh']],
    ['And what’s the trouble with you?', ['My temper', 'Fi Dr Fg'], ['I’m stubborn', 'Ro St Gd'], ['I’m sarcastic', 'Po Gh Da'], ['I get distracted', 'El Fl Bu'], ['I can be distant', 'Ic Ps Wa'], ['I’m too nice', 'Fa No Gr']],
    ['Pick a snack.', ['Something spicy', 'Fi Fg Dr'], ['Something sweet', 'Fa Bu Gr'], ['Something sour', 'Po El Gh'], ['Something fresh and cold', 'Wa Ic Fl'], ['Something filling', 'Ro Gd No'], ['Whatever nobody else wants', 'Da St Ps']],
    ['How do you feel about rules?', ['They help', 'St No Ro'], ['They can bend a bit', 'Wa Fl Bu'], ['I’ll break an unfair one', 'Fg Gr Dr'], ['Breaking them is half the fun', 'Gh El Da'], ['I quietly ignore them', 'Ic Ps Po'], ['I’d break one for a friend', 'Fa Fi Gd']],
    ['A trainer wants you on their team.', ['If they’re kind, sure', 'No Fa Gr'], ['They’ll have to beat me first', 'Fg Dr St'], ['Only if it’ll be fun', 'El Gh Fl'], ['I’ll watch them for a while', 'Ps Da Ic'], ['It’ll take time, but then it’s forever', 'Ro Gd Wa'], ['Wait, they picked me?', 'Bu Po Fi']],
    ['You’re about to evolve. What do you hope for?', ['To be stronger', 'Fi Fg St'], ['To be wiser', 'Ps Wa Ro'], ['To be who I was meant to be', 'Bu Dr Fa'], ['To be freer', 'Fl Gh El'], ['To be harder to hurt', 'Ic Po Gd'], ['To stay mostly the same', 'Gr No Da']],
    ['It’s raining on your day off.', ['Go out in it anyway', 'Wa Fg Gr'], ['Blankets and a film', 'No Ic Fa'], ['Perfect, it’s spooky', 'Gh Da Po'], ['Finally, time to fix things', 'St Bu Gd'], ['Stare out of the window and think', 'Ps Ro Dr'], ['Bounce off the walls', 'El Fl Fi']]
  ]
},
{
  id: 'clan', name: 'Clan', from: 'Warrior Cats', type: 'pick', mode: 'paws',
  theme: { bg: '#4b5d2e', ink: '#f8f5da', card: '#64783f', cardInk: '#f8f5da', hot: '#ffd15e', on: '#2b2405', font: 'Kaisei Decol', dust: 'petals' },
  title: 'Which Clan do you run with?',
  about: 'Five Clans of wild cats share the forest and the lake, and they all think theirs is the best. Follow the trail, and see whose camp you end up in.',
  how: 'Tap a stone, and your paw prints will find their way there.',
  reveal: ['You can smell a camp up ahead.', 'Step through the ferns'],
  results: {
    Th: { n: 'ThunderClan', e: icon('Oak'), d: 'Brave, stubborn and always sticking your nose in when something’s wrong. You do what’s right, even if it isn’t your business.' },
    Ri: { n: 'RiverClan', e: icon('River'), d: 'Graceful, clever and happy in your own skin. You enjoy good things, and you don’t see why you should apologise for it.' },
    Wi: { n: 'WindClan', e: icon('Wind'), d: 'Fast, loyal and a bit on edge. You need open space and honest people, and you can outrun nearly anything.' },
    Sh: { n: 'ShadowClan', e: icon('Pine'), d: 'Proud, sharp and ambitious. You know your own worth, and you look after your own before anyone else.' },
    Sk: { n: 'SkyClan', e: icon('Sunrise'), d: 'You’ve been the outsider, so you leave the door open. You’re adaptable, warm and good at starting again.' }
  },
  stall: { label: 'Loner', d: 'You don’t belong to just one Clan. You go where you like, you eat where you like, and several camps would be glad to have you.' },
  questions: [
    ['You smell a stranger in your territory.', ['Ask if they’re lost', 'Sk'], ['Chase them to the border', 'Wi'], ['Go and face them', 'Th'], ['Follow them without being seen', 'Sh'], ['Watch from somewhere comfortable', 'Ri']],
    ['Your favourite way to hunt?', ['Running it down in the open', 'Wi'], ['Waiting by the water', 'Ri'], ['Leaping out of a tree', 'Sk'], ['Stalking through the undergrowth', 'Th'], ['At night, in total silence', 'Sh']],
    ['Another Clan is starving.', ['Share what we have', 'Th'], ['Invite them to stay', 'Sk'], ['We can spare some, we’ve got plenty', 'Ri'], ['Send food, and remember they owe us', 'Sh'], ['Help, if they’ve helped us', 'Wi']],
    ['What makes a good leader?', ['They’re strong enough to keep us safe', 'Sh'], ['They listen to everybody', 'Sk'], ['They do what’s right, even alone', 'Th'], ['They keep their head', 'Ri'], ['They never break their word', 'Wi']],
    ['Where would you sleep?', ['Under the open sky', 'Wi'], ['In a hollow under the roots', 'Th'], ['On an island, hearing the water', 'Ri'], ['Somewhere dark with one way in', 'Sh'], ['High up, where I can see', 'Sk']],
    ['Somebody breaks the code to save a life.', ['Good. I’d have done it too', 'Th'], ['They should still own up to it', 'Wi'], ['There’s usually a neater way', 'Ri'], ['Good, if it kept our own safe', 'Sh'], ['The code should have room for that', 'Sk']],
    ['What do other Clans say about you?', ['That you’re arrogant', 'Sh'], ['That you’re spoiled', 'Ri'], ['That you’re nosy', 'Th'], ['That you’re jumpy', 'Wi'], ['That you’re not really one of them', 'Sk']],
    ['You’ve lost a fight.', ['Learn from it and change how I fight', 'Sk'], ['I’ll win next time, whatever it takes', 'Sh'], ['At least I stood up', 'Th'], ['Clean myself up and walk off like I meant it', 'Ri'], ['Run it off', 'Wi']],
    ['What do you teach an apprentice first?', ['How to listen', 'Sh'], ['How to swim', 'Ri'], ['How to look after the others', 'Sk'], ['How to be brave when you’re scared', 'Th'], ['How to run', 'Wi']],
    ['A kit with no Clan turns up at camp.', ['They’re ours now', 'Th'], ['Of course they can stay', 'Sk'], ['Feed them first, then decide', 'Ri'], ['They can stay if they earn it', 'Sh'], ['Find out where they came from', 'Wi']],
    ['Your favourite season?', ['New leaves, everything starting again', 'Sk'], ['Long hot days by the water', 'Ri'], ['Windy and gold', 'Wi'], ['Deep winter', 'Sh'], ['Full, green and noisy', 'Th']],
    ['What could you never forgive?', ['Someone hurting the helpless', 'Th'], ['Someone betraying their own', 'Wi'], ['Someone making us look weak', 'Sh'], ['Someone ruining something beautiful', 'Ri'], ['Someone being shut out for no reason', 'Sk']],
    ['At a big gathering, you’re...', ['Arguing about something', 'Th'], ['Looking good and enjoying it', 'Ri'], ['Listening to what people let slip', 'Sh'], ['Talking to the one nobody’s talking to', 'Sk'], ['Near the edge, ready to go', 'Wi']],
    ['Pick a warrior’s gift.', ['Courage', 'Th'], ['Speed', 'Wi'], ['Cunning', 'Sh'], ['Grace', 'Ri'], ['A new start', 'Sk']],
    ['What’s home?', ['Wherever they let me in', 'Sk'], ['The place I’d fight for', 'Th'], ['The place I’m proudest of', 'Sh'], ['Wherever I’m comfortable', 'Ri'], ['Anywhere with a big enough sky', 'Wi']]
  ]
},
{
  id: 'temperament', name: 'Temperament', from: 'Ancient Greece', type: 'pick', mode: 'pour', second: 'with a streak of',
  theme: { bg: '#c9633a', ink: '#1d0e08', card: '#1d0e08', cardInk: '#f7cba6', hot: '#1d0e08', on: '#f7cba6', font: 'Cinzel', dust: 'motes' },
  title: 'What are you made of?',
  about: 'Around 2,400 years ago, Greek doctors thought four liquids in your body decided how you felt and behaved. They were wrong about the liquids, but the four personalities stuck around, and people still use them.',
  how: 'Each jar is an answer. Pour the one that’s you into the bowl.',
  reveal: ['The bowl is full.', 'Read what’s in it'],
  note: 'This one is history, not science. Doctors stopped believing in the four liquids a long time ago, but it was one of the first personality tests anybody ever made.',
  results: {
    Sa: { n: 'Sanguine', e: icon('Sun'), d: 'Cheerful, chatty and hopeful. You make friends anywhere, you hate being bored, and you forgive fast.' },
    Ch: { n: 'Choleric', e: icon('Lion'), d: 'Driven and strong-willed. You see what needs doing and do it, and you’ve got a temper to match.' },
    Me: { n: 'Melancholic', e: icon('Moon'), d: 'Deep, careful and creative. You feel things for a long time, you notice the details, and you expect a lot of yourself.' },
    Ph: { n: 'Phlegmatic', e: icon('Lake'), d: 'Calm, kind and steady. You keep the peace and don’t rush, and people feel better for sitting next to you.' }
  },
  questions: [
    ['Your plans get cancelled.', ['Great, a quiet night', 'Ph'], ['I’ll find something else in five minutes', 'Sa'], ['I’m annoyed, I’d organised my day', 'Ch'], ['I wonder if it was because of me', 'Me']],
    ['How do you walk?', ['Fast, I’ve got somewhere to be', 'Ch'], ['Slowly, in my own world', 'Me'], ['Comfortably', 'Ph'], ['Chatting the whole way', 'Sa']],
    ['Someone criticises you.', ['I think about it for a week', 'Me'], ['I argue', 'Ch'], ['I laugh it off', 'Sa'], ['I nod and carry on', 'Ph']],
    ['What’s your room like?', ['Cosy', 'Ph'], ['Bright and messy', 'Sa'], ['Exactly how I want it', 'Me'], ['Set up so I can get things done', 'Ch']],
    ['A new person sits next to you.', ['We’re friends by lunch', 'Sa'], ['I’ll talk if they do', 'Ph'], ['I work out what they’re like first', 'Me'], ['I ask them what they do', 'Ch']],
    ['You’ve got a big job to do.', ['Plan it properly, then worry about it', 'Me'], ['Start right now', 'Ch'], ['A bit at a time, no panic', 'Ph'], ['Get people to do it with me', 'Sa']],
    ['What are you like when you’re angry?', ['Loud, then it’s over', 'Ch'], ['I’m hardly ever angry', 'Ph'], ['Quiet, and it lasts', 'Me'], ['I forget why by dinner', 'Sa']],
    ['Which one gets you in trouble?', ['Talking too much', 'Sa'], ['Overthinking', 'Me'], ['Being bossy', 'Ch'], ['Putting it off', 'Ph']],
    ['How do you make choices?', ['Quickly', 'Ch'], ['Whatever sounds fun', 'Sa'], ['After looking at every side', 'Me'], ['I’m happy with either', 'Ph']],
    ['Which would you miss most?', ['Peace and quiet', 'Ph'], ['My music, or my art, or my books', 'Me'], ['People', 'Sa'], ['Having a goal', 'Ch']],
    ['Your friends come to you for...', ['A push', 'Ch'], ['A laugh', 'Sa'], ['Calm', 'Ph'], ['Someone who really gets it', 'Me']],
    ['How long do your feelings last?', ['Ages', 'Me'], ['They’re big, but quick', 'Sa'], ['They don’t move much', 'Ph'], ['I turn them into action', 'Ch']],
    ['It’s a long car trip.', ['Singing', 'Sa'], ['Asleep', 'Ph'], ['Looking out of the window, thinking', 'Me'], ['Driving, or telling the driver how to', 'Ch']],
    ['What do you want said about you?', ['They got things done', 'Ch'], ['They were lovely to be around', 'Ph'], ['They were so much fun', 'Sa'], ['There was nobody like them', 'Me']]
  ]
}
];

const T4 = ['Which one sounds most like you?', 'Which would hurt the most?', 'What do you need most?', 'What would your friends say about you?'];
export const TIES2 = {
  daemon: { ask: ['Your dæmon is nearly settled. Which sounds most like you?', 'It flickers. What are you most afraid of?', 'One last change. What makes you happiest?'], lines: {
    Ca: ['I’ll come over when I feel like it', 'Needing someone too much', 'A warm spot that’s all mine'], Ma: ['I’m in there before anyone’s finished saying no', 'Being kept in', 'A dare'], Mo: ['I’d follow something beautiful anywhere', 'Something lovely being ruined', 'A lamp on, and nobody talking'],
    Ha: ['I see it, I want it, I go', 'Missing my chance', 'Getting it exactly right'], Mk: ['I can’t leave anything alone', 'Nobody laughing', 'Getting away with it'], Mu: ['I’m small, and I still turn up', 'Being looked at by everyone', 'A tiny safe place with snacks'],
    Ra: ['I want to know, even if I won’t like it', 'Being lied to', 'Finding something out'], Do: ['I’m yours, that’s all there is to it', 'Being sent away', 'Someone coming home'], Li: ['I’ll move when I’m ready', 'Being rushed', 'Sun, and silence'],
    Go: ['I said what I said', 'Being pushed around', 'Winning an argument'], He: ['Give me a minute and I’ll uncurl', 'Someone getting in and then hurting me', 'One person I don’t need spikes for'], Bt: ['I make more sense at night', 'Nobody understanding me', 'Everyone asleep except me and a friend']
  } },
  guild: { ask: ['Which could you not live without?', 'Which one makes you angriest?', 'What would you put on your door?', 'Which would you rather be called?'], lines: {
    W: ['Fairness', 'Someone hurting people and getting away with it', '“Everyone’s welcome, wipe your feet”', 'Good'], U: ['Answers', 'People who don’t think', '“Busy. Leave a note”', 'Brilliant'], B: ['Choices of my own', 'Being told what I’m allowed to want', '“No.”', 'Powerful'],
    R: ['Excitement', 'Being told to calm down', '“Kick it, it sticks”', 'Wild'], G: ['Roots', 'People treating living things like they’re nothing', '“Mind the plants”', 'Strong']
  } },
  pokemon: { ask: ['Two shapes in the grass. Which is more you?', 'Which one would annoy you the most?', 'Last one. Pick a feeling.'], lines: {
    No: ['I’m happy just being me', 'Having to be special', 'Comfortable'], Fi: ['I burn for the things I love', 'Being told I care too much', 'Burning with it'], Wa: ['I go with it, until I don’t', 'Everyone being dramatic', 'Floating'], El: ['I can’t sit still', 'Waiting in a queue', 'Buzzing'], Gr: ['I’ll get there, slowly', 'Being pulled up before I’m ready', 'Sun on your face'], Ic: ['I need my space, and a lot of it', 'Someone in my space', 'The quiet after snow'],
    Fg: ['I’ll try again tomorrow', 'Someone not even trying', 'Tired, but proud'], Po: ['I’m nicer than I sound', 'People judging me before they know me', 'A really good comeback'], Gd: ['Somebody has to be sensible', 'Everyone panicking', 'Solid ground'], Fl: ['You can’t pin me down', 'Being stuck indoors', 'The top of a swing'], Ps: ['I knew you were going to say that', 'People ignoring my advice', 'Everything clicking into place'], Bu: ['Just wait until I’m finished', 'Being squashed', 'Nearly there'],
    Ro: ['I said no, and I meant it', 'Being rushed', 'Not moving an inch'], Gh: ['I think the scary bit is the best bit', 'Being ignored', 'A shiver that makes you laugh'], Dr: ['I know I’m meant for something big', 'Being treated like I’m small', 'Waking up powerful'], Da: ['I’m not bad, I’m just honest about it', 'Goody-goodies', 'Being out past midnight'], St: ['You’ll have to try harder than that', 'Sloppy work', 'Everything in its place'], Fa: ['I’m sweet, until I’m not', 'Someone being mean for no reason', 'A bit magic']
  } },
  clan: { ask: T4, lines: {
    Th: ['I can’t walk past when something’s wrong', 'Standing by and doing nothing', 'Something worth fighting for', '“They can’t help getting involved”'], Ri: ['I like nice things, and I’m not sorry', 'Being made to look silly', 'Comfort', '“They’re so relaxed it’s annoying”'], Wi: ['I need space, and people who keep their word', 'Being trapped', 'Open sky', '“They’d run through the night for you”'],
    Sh: ['I know what I’m worth', 'Being looked down on', 'Respect', '“Never, ever underestimate them”'], Sk: ['I know how it feels to be left out, so I don’t do it', 'Being told I don’t belong', 'A place that’s mine', '“They’ve always got room for one more”']
  } },
  temperament: { ask: T4, lines: {
    Sa: ['I’d rather be out with people', 'Everyone leaving without me', 'Fun', '“They’re impossible to be sad around”'], Ch: ['I’d rather be doing something', 'Failing at it', 'A challenge', '“They’re in charge and nobody voted”'], Me: ['I’d rather do it properly or not at all', 'Being misunderstood', 'Time to think', '“They feel everything so deeply”'], Ph: ['I’d rather everyone just got along', 'A big argument', 'Peace', '“They’re the calmest person I know”']
  } }
};
