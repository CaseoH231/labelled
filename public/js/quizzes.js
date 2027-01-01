// Every quiz and label category lives here. To add a quiz, copy one and change the words.
// type "pick": each answer gives a point to one or more results.
// type "axis": each answer moves you along law/chaos or good/evil.
// type "tug": drag between two sides, one pair of letters at a time.
// type "rate": slide statements from "No" to "So me", then tie-breakers.
// mode: how you answer it (offer, hold, bowls, doors, deal, slide, hat, forest, boxes, train, tug). See play.js.
// type "pair": finds your top two, which together give the result.
// Hogwarts house, Patronus, wand, district and MBTI are in more.js. The next five are in more2.js. Tie-breakers are in ties.js.

import { icon } from './icons.js';
import { MORE } from './more.js';
import { MORE2 } from './more2.js';
import { animalIcon } from './draw.js';

const svg = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const QUIZZES = [
{
  id: 'cabin', name: 'Godly parent', from: 'Percy Jackson', type: 'pick', mode: 'offer',
  theme: { bg: '#12332e', ink: '#fff1d6', card: '#1f4f45', cardInk: '#fff1d6', hot: '#ff8a3d', on: '#2b1204', font: 'Cinzel', dust: 'embers' },
  title: 'Who claims you at camp?',
  about: 'Every demigod has a godly parent, and that decides which cabin you sleep in. Answer by throwing your offering into the fire, and see who claims you.',
  how: 'Drag your answer into the fire, or just tap it.',
  reveal: ['The fire roars up.', 'See who claims you'],
  results: {
    Ze: { n: 'Zeus', e: '1', d: 'You take the lead and expect a lot, mostly from yourself. People look to you when things go wrong.' },
    Po: { n: 'Poseidon', e: '3', d: 'Loyal, restless and ruled by your heart. You’d pick your friends over the whole quest.' },
    De: { n: 'Demeter', e: '4', d: 'You grow things, feed people and keep everyone going. You’re gentle right up until somebody hurts what you care about.' },
    Ar: { n: 'Ares', e: '5', d: 'Brave, blunt and protective. You say it to their face, and you never leave anyone to fight alone.' },
    At: { n: 'Athena', e: '6', d: 'You think first and win later. You love working things out, and being wrong really bugs you.' },
    Ap: { n: 'Apollo', e: '7', d: 'Warm, talented and a little dramatic. You brighten a room, and you care about getting good at your thing.' },
    Am: { n: 'Artemis', e: '8', d: 'Independent and hard to tame. You’d rather have a small loyal pack than a crowd.' },
    He: { n: 'Hephaestus', e: '9', d: 'You build, fix and tinker. Things can feel easier than people, but the people you love get the best of you.' },
    Af: { n: 'Aphrodite', e: '10', d: 'You understand people, and that’s a real power. You care about beauty, love and being seen properly.' },
    Hm: { n: 'Hermes', e: '11', d: 'Quick, funny and full of ideas. Rules are a puzzle to you, and everyone’s welcome at your table.' },
    Di: { n: 'Dionysus', e: '12', d: 'You’re the one who makes it fun and lets people be themselves. There’s more going on underneath than you let on.' },
    Ha: { n: 'Hades', e: '13', d: 'Private, deep and loyal to a chosen few. You keep hurt to yourself, and you’d do anything for your people.' }
  },
  questions: [
    ['It’s your first day at camp. What do you do?', ['Act like I already belong here', 'Ze Ar Af'], ['Find a quiet spot and watch', 'Ha At Am'], ['Chat to whoever’s closest', 'Ap Hm Di'], ['See if anyone needs a hand', 'De He Po']],
    ['Which feels worst?', ['Being left out or forgotten', 'Ha He Di'], ['Not being able to protect someone', 'Po De Ar'], ['Being made to look stupid', 'At Ze Af'], ['Being stuck in one place', 'Hm Am Ap']],
    ['You get a whole day free.', ['Make or grow something', 'He De Ap'], ['Go outside and move', 'Am Ar Po'], ['See friends and do whatever', 'Di Hm Af'], ['Be left alone to do my own thing', 'Ha At Ze']],
    ['You’re losing a game badly.', ['Change the whole plan', 'At Hm He'], ['Get louder and hit harder', 'Ar Ze Po'], ['Go quiet and dig in', 'Ha De Am'], ['Laugh, it was fun anyway', 'Di Ap Af']],
    ['A friend gets blamed for something they didn’t do.', ['Charge in and defend them', 'Po Ar Am'], ['Talk our way out of it', 'Af Hm Ap'], ['Take charge and find proof', 'Ze At He'], ['Stay next to them until it’s over', 'Ha De Di']],
    ['Which flaw is closest to you?', ['I hold grudges', 'Ha Ar De'], ['I always think I’m right', 'At Ze Ap'], ['I give too much to my friends', 'Po Di Am'], ['I get carried away with what I want', 'Af Hm He']],
    ['You find out a huge secret.', ['Take it to the grave', 'Ha Am He'], ['Work out what it’s worth', 'Hm At Ze'], ['Tell one person. Maybe two', 'Af Di Ap'], ['Go straight to them and check they’re okay', 'De Po Ar']],
    ['Pick a place to sleep.', ['A tower with a huge view', 'Ze At Ap'], ['Somewhere near water or trees', 'Po Am De'], ['A workshop that never goes quiet', 'He Hm Ar'], ['A dark, cosy room with good curtains', 'Ha Di Af']],
    ['There’s a party. Where are you?', ['Right in the middle', 'Ze Af Ap'], ['On the edge with one person I trust', 'Ha He At'], ['In charge of the food or the music', 'De Di Hm'], ['Outside, doing something better', 'Am Po Ar']],
    ['You’re really angry.', ['It all comes out at once', 'Po Ze Ar'], ['I go cold and quiet', 'Ha At Am'], ['I throw myself into a project', 'He De Ap'], ['I joke about it, then get even', 'Hm Di Af']],
    ['A god offers you a gift.', ['Something they made by hand', 'He De Ha'], ['A weapon with a story', 'Ar Am Po'], ['An ordinary object with a secret', 'Hm Ap At'], ['Something beautiful', 'Af Ze Di']],
    ['Choose a power.', ['Command a piece of nature', 'Ze Po De'], ['Slip away without being seen', 'Ha Hm Am'], ['Change how people feel', 'Af Di Ap'], ['Win any fight or fix any problem', 'At He Ar']],
    ['Your friends are bored.', ['Turn it into a competition', 'Ze Ar Ap'], ['Suggest something we probably shouldn’t do', 'Hm Di Po'], ['Make some food', 'De He Af'], ['Enjoy the quiet', 'Ha At Am']],
    ['You’ve got a really hard decision to make.', ['Trust my gut', 'Po Ar Di'], ['List the good and the bad', 'At He Ze'], ['Ask someone I love', 'Af De Ap'], ['Go off alone until I know', 'Ha Am Hm']],
    ['Someone new joins your group.', ['Show them around', 'De Ap Hm'], ['Watch until I know I can trust them', 'Ha At Ar'], ['Make them laugh', 'Di Af Po'], ['See what they can do', 'Ze Am He']],
    ['What’s on the shelf by your bunk?', ['Things I’ve won', 'Ze Ar Ap'], ['Things I found outside', 'Po De Am'], ['Half-finished projects', 'He At Hm'], ['Old letters and photos', 'Ha Af Di']]
  ]
},
{
  id: 'enneagram', name: 'Enneagram', from: 'Personality type', type: 'rate', mode: 'slide',
  theme: { bg: '#f8c3cd', ink: '#32102b', card: '#fde6ea', cardInk: '#32102b', hot: '#d42f17', on: '#ffffff', font: 'Gloock', dust: 'none' },
  title: 'What’s driving you?',
  about: 'The Enneagram sorts people into nine types by why they do things, not what they do. You’ll get your type, your wing (the neighbour you lean towards) and your tritype.',
  how: 'Slide the bead to how much each one is like you. The symbol fills in as you go.',
  reveal: ['The symbol is complete.', 'Find out your type'],
  note: 'The Enneagram is a fun way to think about yourself, but it doesn’t have strong science behind it. If another type fits better, trust that over the score.',
  results: {
    1: { n: 'Reformer', e: '1', d: 'You have a strong sense of how things should be, and you hold yourself to it hardest of all.', wing: 'a careful streak and high standards' },
    2: { n: 'Helper', e: '2', d: 'You tune in to people fast and show love by doing things for them. You sometimes forget to say what you need.', wing: 'warmth and a pull towards looking after people' },
    3: { n: 'Achiever', e: '3', d: 'You like getting good at things and having something to show for it. You don’t love people seeing the messy part.', wing: 'ambition and an eye for how you come across' },
    4: { n: 'Individualist', e: '4', d: 'You feel things deeply and want to be known for who you really are. You turn feelings into things you make.', wing: 'depth, creativity and a need to be yourself' },
    5: { n: 'Investigator', e: '5', d: 'You watch first and join in later. You guard your energy, and feel best when you really understand something.', wing: 'curiosity and a need for private space' },
    6: { n: 'Loyalist', e: '6', d: 'You look for people you can count on, and then you stick by them. You spot problems early because you’re always checking.', wing: 'loyalty and a habit of thinking ahead' },
    7: { n: 'Enthusiast', e: '7', d: 'You chase ideas, plans and good times. There’s nearly always a next thing, and hard feelings can wait.', wing: 'playfulness and a taste for new things' },
    8: { n: 'Challenger', e: '8', d: 'You’re direct, strong-willed and protective. You’d rather face something head-on than be pushed around.', wing: 'boldness and a protective edge' },
    9: { n: 'Peacemaker', e: '9', d: 'You’re easy to be around and can see every side. You keep the peace, often by keeping your own feelings out of it.', wing: 'calm and a wish to keep the peace' }
  },
  scale: ['No', 'Not really', 'Kind of', 'Mostly', 'So me'],
  items: {
    1: ['I notice what’s wrong with something before I notice what’s right.', 'There’s a voice in my head pointing out what I should have done better.', 'It really bothers me when people cut corners on something that matters.', 'I’d rather redo something than leave it not quite right.'],
    2: ['I work out what other people need before I think about what I need.', 'I feel hurt when I do a lot for someone and they don’t seem to notice.', 'Saying no to a friend who needs me is really hard.', 'I feel most loved when people need me.'],
    3: ['I like having something to show for my time.', 'I change how I come across depending on who I want to impress.', 'It’s hard to feel good about myself when I’m not achieving anything.', 'I’d rather not try something than have people watch me fail at it.'],
    4: ['I often feel like other people have something that I’m missing.', 'I want to be seen for who I really am, not a version that fits in.', 'My feelings run deep, and one mood can stay with me for a long time.', 'Being ordinary bothers me more than being disliked.'],
    5: ['After time with people, I need time alone to recharge.', 'I’d rather watch and understand something before I join in.', 'I keep my thoughts and feelings to myself, even around people I’m close to.', 'I like knowing a subject so well that I never have to ask for help.'],
    6: ['I think through what could go wrong before I commit to something.', 'I find a few people I can rely on, then stick by them.', 'I second-guess my decisions, even after I’ve made them.', 'I look for signs of whether someone can really be trusted.'],
    7: ['I always need something to look forward to.', 'When I feel bad, I go and find something fun to do.', 'I start more things than I finish.', 'Feeling stuck or limited makes me restless fast.'],
    8: ['When something is unfair, I say so, even if it starts a fight.', 'I hate anyone else having control over me.', 'I’d rather be respected than liked.', 'I’d rather take charge than wait for someone else to do it.'],
    9: ['I go along with what others want to keep the peace.', 'When someone asks what I want, I often don’t know.', 'I stay quiet about being upset rather than start an argument.', 'I put off important things by doing small, comfortable ones.']
  },
  order: [[5, 2, 7, 1, 9, 4, 8, 3, 6], [3, 9, 6, 4, 8, 1, 5, 7, 2], [7, 4, 1, 6, 2, 8, 3, 9, 5], [9, 8, 5, 3, 6, 2, 7, 4, 1]],
  ask: ['Which do you want more?', 'Which would hurt more?', 'When things get hard, which is more you?'],
  duel: {
    1: ['To do the right thing, and do it properly', 'Finding out I was in the wrong', 'I get critical of myself and everyone around me'],
    2: ['To be loved and needed by the people I care about', 'Finding out I’m not wanted', 'I focus on helping others so I don’t have to look at my own stuff'],
    3: ['To be good at things and have people see it', 'Being seen as a failure', 'I keep busy and act like I’m fine'],
    4: ['To be fully myself, and have someone really get it', 'Feeling like there’s nothing special about me', 'I sink into the feeling and wonder if anyone understands'],
    5: ['To understand things and manage on my own', 'Having nothing left for myself because people took it all', 'I go quiet and work it out on my own'],
    6: ['To feel safe, with people who have my back', 'Being let down by someone I relied on', 'I worry, then check with someone I trust'],
    7: ['To be free, with plenty to look forward to', 'Being trapped in something boring or painful', 'I distract myself with something fun'],
    8: ['To be strong and in charge of my own life', 'Being at someone else’s mercy', 'I get angry and take charge'],
    9: ['To have peace, with everyone getting along', 'Losing someone because of a fight', 'I zone out and hope it blows over']
  }
},
{
  id: 'alignment', name: 'Alignment', from: 'Dungeons & Dragons', type: 'axis', mode: 'deal',
  theme: { bg: '#7a1f2b', ink: '#ffeedd', card: '#fbe3c8', cardInk: '#3b0f16', hot: '#ffbf3f', on: '#3b0f16', font: 'Almendra', dust: 'motes' },
  title: 'Where do you stand?',
  about: 'Two questions decide your alignment: do you care more about order or freedom, and do you look after others or yourself? Your answers place you on the nine-square chart.',
  how: 'Fate deals you three cards each turn. Pick the one you’d really play.',
  reveal: ['The last card is face down.', 'Turn it over'],
  results: {
    LG: { n: 'Lawful good', e: 'LG', d: 'You do the right thing, the right way, and keep your word even when it costs you.' },
    NG: { n: 'Neutral good', e: 'NG', d: 'You help because people need it. Rules are fine until they get in the way of kindness.' },
    CG: { n: 'Chaotic good', e: 'CG', d: 'You follow your heart over any rulebook. Good intentions, questionable methods.' },
    LN: { n: 'Lawful neutral', e: 'LN', d: 'Your word, your code and your routine come first. You like knowing where you stand.' },
    NN: { n: 'True neutral', e: 'N', d: 'You take each situation as it comes and avoid extremes. You look after your own and keep the balance.' },
    CN: { n: 'Chaotic neutral', e: 'CN', d: 'Freedom comes first. You’re not out to hurt anyone, but nobody tells you what to do.' },
    LE: { n: 'Lawful evil', e: 'LE', d: 'You play by the rules and use them to win. Patient, organised and a bit scary.' },
    NE: { n: 'Neutral evil', e: 'NE', d: 'You look out for number one, and you’ll take whichever path gets you there.' },
    CE: { n: 'Chaotic evil', e: 'CE', d: 'You do what you want, when you want, and everyone else had better move.' }
  },
  questions: [
    ['L', 'The party needs to get into a guarded city.', ['Whatever way is quickest', 0], ['Over the wall, obviously', -2], ['Through the gate, with real papers', 2]],
    ['G', 'A beggar asks for help. You have 10 gold left.', ['Give them half', 2], ['Spare a coin or two', 0], ['Keep walking, I need it', -2]],
    ['L', 'You made a promise, and now it’s a massive pain.', ['Drop it if it no longer makes sense', -2], ['Do it anyway, I said I would', 2], ['Try to change the deal', 0]],
    ['G', 'An enemy surrenders, but they might come back one day.', ['Hand them to the guards', 0], ['Make sure they can never come back', -2], ['Let them go and hope they change', 2]],
    ['L', 'The party has a careful plan. You...', ['Stick to it', 2], ['Follow it until something changes', 0], ['Forget it the second it gets exciting', -2]],
    ['G', 'You find a full coin purse with a name on it.', ['Keep it, lucky me', -2], ['Track the owner down', 2], ['Give it back if I run into them', 0]],
    ['L', 'Your friend’s harmless magic is banned by law.', ['Tell them to hide it better', 0], ['Help them do it more, it’s a stupid law', -2], ['Ask them to stop until the law changes', 2]],
    ['G', 'Someone you can’t stand is in real trouble.', ['Help them anyway', 2], ['Help if it’s easy enough', 0], ['Leave them to it', -2]],
    ['L', 'Who should run a town?', ['Nobody, people can sort themselves out', -2], ['A fair council with clear laws', 2], ['Whoever is actually good at it', 0]],
    ['G', 'You beat the dragon. Who gets the treasure?', ['The party, split evenly', 0], ['Me, as much as I can quietly pocket', -2], ['Mostly the villages it burned', 2]],
    ['L', 'There’s an argument about the rules mid-game.', ['Look up the real rule', 2], ['Go with whatever feels fair', 0], ['Rules are more like suggestions', -2]],
    ['G', 'Someone badly hurt your friend.', ['Make them regret it for years', -2], ['Look after my friend and leave revenge alone', 2], ['Get them back once, then we’re even', 0]],
    ['L', 'Your ideal normal day?', ['A loose idea, with room to change', 0], ['Decide everything as I go', -2], ['A routine I can count on', 2]],
    ['G', 'You learn a secret that could ruin your enemy.', ['Keep it to myself', 2], ['Use it only if they come after me', 0], ['Save it for when it helps me most', -2]],
    ['L', 'Your captain gives an order you think is dumb.', ['Ignore it and do it my way', -2], ['Follow it, then bring it up after', 2], ['Argue first, then decide', 0]],
    ['G', 'A stranger needs saving, but you could die trying.', ['Go if there’s a decent chance', 0], ['Not my problem', -2], ['Go straight in', 2]]
  ]
},
{
  id: 'class', name: 'Class', from: 'Dungeons & Dragons', type: 'pick', mode: 'doors',
  theme: { bg: '#2c2a36', ink: '#efeaf8', card: '#4a4659', cardInk: '#efeaf8', hot: '#7ce8c0', on: '#0e2a20', font: 'Pirata One', dust: 'motes' },
  title: 'What class are you?',
  about: 'Forget what you like to play. This is the class you’d be if you walked into the dungeon as yourself. All 12 of the classic classes are in here.',
  how: 'Every answer is a door. Open the one you’d go through.',
  reveal: ['The dungeon goes quiet.', 'Claim your class'],
  results: {
    Bb: { n: 'Barbarian', e: icon('Barbarian'), d: 'Big feelings, big heart, and first in line when your people need someone in front.' },
    Bd: { n: 'Bard', e: icon('Bard'), d: 'You connect people. Your power is charm, creativity and good timing.' },
    Cl: { n: 'Cleric', e: icon('Cleric'), d: 'You hold the group together. You look after people, and you’re tougher than they expect.' },
    Dr: { n: 'Druid', e: icon('Druid'), d: 'Gentle until something you care about is threatened. You’re grounded, private and close to nature.' },
    Fi: { n: 'Fighter', e: icon('Fighter'), d: 'Reliable and skilled. You don’t need a fancy power, because you put the hours in.' },
    Mo: { n: 'Monk', e: icon('Monk'), d: 'Calm outside, disciplined inside. You’d rather master something than show off about it.' },
    Pa: { n: 'Paladin', e: icon('Paladin'), d: 'Loyal to the end. Your promises are where your strength comes from.' },
    Ra: { n: 'Ranger', e: icon('Ranger'), d: 'Quiet, watchful and independent, with fierce loyalty to a chosen few.' },
    Ro: { n: 'Rogue', e: icon('Rogue'), d: 'Sharp, resourceful and hard to catch out. You see the shortcut before anyone else.' },
    So: { n: 'Sorcerer', e: icon('Sorcerer'), d: 'Raw, natural talent and strong emotions. You run on instinct.' },
    Wa: { n: 'Warlock', e: icon('Warlock'), d: 'Mysterious, intense and drawn to things other people find strange.' },
    Wi: { n: 'Wizard', e: icon('Wizard'), d: 'Curious and prepared. You win by knowing more than everyone else.' }
  },
  questions: [
    ['Trouble starts. Your first move?', ['Get in front of everyone', 'Bb Fi Pa'], ['Check who needs help', 'Cl Dr Bd'], ['Get out of sight and wait for my moment', 'Ro Ra Mo'], ['Do something big and hope it works', 'So Wa Wi']],
    ['Where would your power come from?', ['Years of practice', 'Fi Mo Wi'], ['Something I was born with', 'So Bb Bd'], ['A promise or a belief', 'Pa Cl Wa'], ['Knowing how to survive', 'Ra Dr Ro']],
    ['Where would you rather be?', ['Outside, away from everyone', 'Dr Ra Bb'], ['A quiet room with something to work on', 'Wi Mo Wa'], ['Somewhere loud and fun', 'Bd Ro So'], ['Somewhere safe, with my people', 'Cl Pa Fi']],
    ['You’re really angry. What happens?', ['It comes out loud', 'Bb So Pa'], ['I keep it in and it sits there', 'Wa Ra Dr'], ['I calm down first and deal with it later', 'Mo Wi Cl'], ['I joke about it, then even the score', 'Ro Bd Fi']],
    ['There’s a locked gate in the way.', ['Break it down', 'Bb Fi So'], ['Find a sneaky way through', 'Ro Bd Wa'], ['Look around for a clue or a key', 'Wi Mo Ra'], ['Knock and ask nicely', 'Cl Pa Dr']],
    ['In your friend group, you’re...', ['The one people go to when they’re upset', 'Cl Bd Dr'], ['The one with the plan', 'Wi Ro Fi'], ['The protective one', 'Pa Bb Ra'], ['The quiet one who surprises everybody', 'Mo So Wa']],
    ['Which flaw is closest?', ['I hold on to things too long', 'Wa Pa Ra'], ['I act before I think', 'Bb So Bd'], ['I expect too much of myself', 'Mo Wi Cl'], ['I’m hard to really get to know', 'Ro Dr Fi']],
    ['The best kind of win?', ['Everyone made it out okay', 'Cl Dr Fi'], ['A clever trick nobody saw coming', 'Ro Wi Wa'], ['A huge dramatic moment', 'Bd So Pa'], ['I earned it with pure effort', 'Bb Mo Ra']],
    ['Pick a companion.', ['One big loyal dog', 'Fi Ra Pa'], ['A strange creature nobody else wanted', 'Wa Dr So'], ['Something smart that does its own thing', 'Wi Ro Mo'], ['A whole pile of cuddly ones', 'Cl Bd Bb']],
    ['How do you learn best?', ['On my own until I’m good', 'Mo Wi Ra'], ['Have a go and see what happens', 'Bb So Ro'], ['One person showing me properly', 'Fi Wa Dr'], ['Doing it alongside other people', 'Bd Cl Pa']],
    ['You’re offered huge power, with a catch.', ['Take it and worry later', 'Wa So Bb'], ['Read the fine print, then find the loophole', 'Wi Ro Bd'], ['No thanks, I’d rather earn it', 'Mo Fi Ra'], ['Only if I can use it to help people', 'Pa Cl Dr']],
    ['What do people get wrong about you?', ['They think I’m fine when I’m not', 'Bd Cl Bb'], ['They think I’m cold when I’m just awkward', 'Ra Wa Wi'], ['They think I’m soft, but I’m tougher than I look', 'Dr Mo So'], ['They think I’m serious, but I’m actually funny', 'Fi Pa Ro']],
    ['You stop and make camp.', ['Take the first watch', 'Fi Ra Mo'], ['Tell a story by the fire', 'Bd Bb So'], ['Cook, and check everyone’s okay', 'Cl Dr Pa'], ['Count the loot and read the strange book', 'Wi Ro Wa']],
    ['Someone is lying to you.', ['Call them out', 'Pa Bb Fi'], ['Let them keep talking', 'Ro Wi Wa'], ['Give them one more chance', 'Cl Dr Bd'], ['Say nothing and remember it', 'Mo Ra So']],
    ['What’s in your bag?', ['Snacks for everybody', 'Cl Bb Bd'], ['One really good tool', 'Fi Mo Pa'], ['Something I shouldn’t have', 'Ro So Wa'], ['Notes, maps and odd things I found', 'Wi Dr Ra']],
    ['The boss is awake and furious.', ['Hold it off while the others run', 'Pa Fi Cl'], ['Look for its weak spot', 'Wi Ro Ra'], ['Try talking to it', 'Bd Dr Wa'], ['Let everything out at once', 'So Bb Mo']]
  ]
},
{
  id: 'nation', name: 'Nation', from: 'Avatar: The Last Airbender', type: 'pick', mode: 'hold',
  theme: { bg: '#a9dcea', ink: '#0d2f42', card: '#ffffff', cardInk: '#0d2f42', hot: '#e04e1f', on: '#ffffff', font: 'Kaisei Decol', dust: 'petals' },
  title: 'Which nation is yours?',
  about: 'Four nations, four elements, and four very different ways of getting through life. Bending takes focus, so you have to hold on to an answer to choose it.',
  how: 'Press and hold an answer until it fills up.',
  reveal: ['The elements have settled.', 'Find your nation'],
  results: {
    W: { n: 'Water', e: svg('<path d="M24 5c8 11 13 17 13 24a13 13 0 0 1-26 0c0-7 5-13 13-24z"/><path d="M18 31a7 7 0 0 0 6 6"/>'), d: 'You feel deeply, adapt to what life throws at you and hold on tight to your people.' },
    E: { n: 'Earth', e: svg('<path d="M4 40 18 14l8 14 5-8 13 20z"/><path d="m14 21 4 4 4-4"/>'), d: 'You’re steady, stubborn and hard to push over. People can build on you.' },
    F: { n: 'Fire', e: svg('<path d="M25 4c2 9 12 13 12 25a13 13 0 0 1-26 0c0-6 4-9 6-14 3 3 4 5 4 8 4-5 5-11 4-19z"/>'), d: 'You’ve got drive, heat and a need to be great at what you do.' },
    A: { n: 'Air', e: svg('<path d="M5 18h24a6 6 0 1 0-6-6"/><path d="M5 26h33a6 6 0 1 1-6 6"/><path d="M5 34h15a5 5 0 1 1-5 5"/>'), d: 'You value freedom and peace, and you’d rather float past a fight than win one.' }
  },
  questions: [
    ['Something really hurts your feelings. You...', ['Feel all of it, and it sticks around', 'W'], ['Push through and don’t show it', 'E'], ['Get angry first and sad later', 'F'], ['Let it go, or get some distance', 'A']],
    ['What are you best at?', ['Staying steady when it matters', 'E'], ['Seeing the funny or peaceful side', 'A'], ['Picking up on how people feel', 'W'], ['Making things happen', 'F']],
    ['How would you fight?', ['Hit first and hit hard', 'F'], ['Wait, then turn their own move against them', 'W'], ['Dodge until they give up', 'A'], ['Hold my ground and outlast them', 'E']],
    ['A big change is coming.', ['Finally, I was getting bored', 'A'], ['Good, it’s a chance to get ahead', 'F'], ['I don’t like it, give me time', 'E'], ['I’ll adapt, but I’ll miss how it was', 'W']],
    ['Home is...', ['Wherever my people are', 'W'], ['Anywhere, I don’t need to stay put', 'A'], ['Wherever I can build a great life', 'F'], ['One place that’s mine and stays the same', 'E']],
    ['Your friends might say you’re too...', ['Intense', 'F'], ['Stubborn', 'E'], ['Sensitive', 'W'], ['Hard to pin down', 'A']],
    ['What keeps you going?', ['Finishing what I started', 'E'], ['Looking after the people I love', 'W'], ['Being free to do my own thing', 'A'], ['Wanting to be great at it', 'F']],
    ['You and a friend are arguing.', ['I avoid it until it blows over', 'A'], ['I won’t budge if I’m right', 'E'], ['I say it all right then', 'F'], ['I’m hurt, and hoping they notice', 'W']],
    ['How do you pick up a new skill?', ['Go by feel and adjust', 'W'], ['Push hard until I’m the best', 'F'], ['Repeat the basics until they’re solid', 'E'], ['Play around with it', 'A']],
    ['Your perfect evening?', ['Good food at home', 'E'], ['Something nobody planned', 'A'], ['A game I’ve got a real shot at winning', 'F'], ['A few close friends and a good talk', 'W']],
    ['Which is worst?', ['Being weak', 'F'], ['Losing someone close', 'W'], ['Something I relied on falling apart', 'E'], ['Being tied down', 'A']],
    ['Someone says you can’t do something.', ['I shrug, who cares', 'A'], ['Well, now I have to', 'F'], ['It stings, but I find another way around', 'W'], ['I keep going exactly as I was', 'E']],
    ['You’re stuck on a problem.', ['Keep at it until it gives', 'E'], ['Talk it over with someone I love', 'W'], ['Go for a walk and let it come to me', 'A'], ['Attack it from a new angle', 'F']],
    ['Someone has something you really want.', ['Work harder until I’ve got it too', 'F'], ['Good for them', 'A'], ['Remind myself what I’ve already got', 'E'], ['Feel it, and say nothing', 'W']],
    ['You’re in charge for the day.', ['Make sure everyone’s looked after', 'W'], ['Let people find their own way', 'A'], ['Aim high and push for it', 'F'], ['Pick a plan and stick to it', 'E']],
    ['A friend breaks your trust.', ['Once it’s gone, it’s gone', 'E'], ['Tell them exactly what I think', 'F'], ['It takes me ages to heal', 'W'], ['I forgive them, but I drift away', 'A']]
  ]
},
{
  id: 'faction', name: 'Faction', from: 'Divergent', type: 'pick', mode: 'bowls',
  theme: { bg: '#dfe0dc', ink: '#15171a', card: '#ffffff', cardInk: '#15171a', hot: '#2431e0', on: '#ffffff', font: 'Chakra Petch', dust: 'none' },
  title: 'Where do you belong?',
  about: 'Each faction is built around the one thing it thinks the world needs most. If you land almost evenly between a few of them, there’s a word for that: Divergent.',
  how: 'Drag the stone into a bowl, or tap the bowl you want.',
  reveal: ['The bowls are still.', 'Find out where you belong'],
  results: {
    Ab: { n: 'Abnegation', e: svg('<path d="M24 40S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22z"/>'), d: 'You put other people first without making a fuss about it.' },
    Am: { n: 'Amity', e: svg('<circle cx="24" cy="24" r="8"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3"/>'), d: 'You bring warmth, food and peace, and you’d rather fix things kindly than fight.' },
    Ca: { n: 'Candor', e: svg('<path d="M7 9h34v23H24l-9 8v-8H7z"/><path d="M15 18h18M15 24h11"/>'), d: 'You say what’s true and want the same back.' },
    Da: { n: 'Dauntless', e: svg('<path d="M28 4 11 27h11l-3 17 18-24H26z"/>'), d: 'You’d rather be scared and do it anyway.' },
    Er: { n: 'Erudite', e: svg('<path d="M17 35c0-6-7-8-7-17a14 14 0 0 1 28 0c0 9-7 11-7 17z"/><path d="M18 42h12"/>'), d: 'You want to understand how things work, and you respect people who think.' }
  },
  stall: { label: 'Divergent', d: 'You don’t fit in just one faction, even after a row of tie-breakers. That makes you Divergent, which is rare and a little bit dangerous.' },
  questions: [
    ['Your friend asks about their terrible new haircut.', ['Say whatever helps them feel okay', 'Ab'], ['Find one nice thing to say', 'Am'], ['Tell them the truth', 'Ca'], ['Dare them to go shorter', 'Da'], ['Explain what would suit them better', 'Er']],
    ['There’s one slice of cake left.', ['Work out who should get it', 'Er'], ['Say out loud that I want it', 'Ca'], ['Give it to someone else', 'Ab'], ['Split it so everyone gets some', 'Am'], ['Grab it before anyone moves', 'Da']],
    ['Something scares you. You...', ['Bring someone I trust', 'Am'], ['Do it because I’m scared', 'Da'], ['Learn everything about it first', 'Er'], ['Do it if someone needs me to', 'Ab'], ['Admit that I’m scared', 'Ca']],
    ['Two friends are fighting.', ['Tell them both what they did wrong', 'Ca'], ['Work out what really happened', 'Er'], ['Jump right in the middle', 'Da'], ['Try to calm them both down', 'Am'], ['Look after whoever is most upset', 'Ab']],
    ['A free afternoon. You’d pick...', ['Something with adrenaline', 'Da'], ['Helping someone out', 'Ab'], ['Music, cooking or being outside', 'Am'], ['Learning or building something', 'Er'], ['A long, honest chat', 'Ca']],
    ['What can’t you stand?', ['Selfishness', 'Ab'], ['Lying', 'Ca'], ['Cowardice', 'Da'], ['Cruelty', 'Am'], ['Refusing to think', 'Er']],
    ['In a group, you...', ['Make the plan', 'Er'], ['Keep everyone getting along', 'Am'], ['Do the jobs nobody wants', 'Ab'], ['Say what isn’t working', 'Ca'], ['Go first', 'Da']],
    ['You’ve upset someone. You...', ['Own up to it straight away', 'Ca'], ['Face them, even if it’s scary', 'Da'], ['Work out why it hurt them', 'Er'], ['Make it up to them, whatever it costs', 'Ab'], ['Smooth it over as soon as I can', 'Am']],
    ['Which would you most like to hear?', ['“Everyone feels at home with you”', 'Am'], ['“You always think of others”', 'Ab'], ['“You’re so clever”', 'Er'], ['“You’re so brave”', 'Da'], ['“You’re always real with me”', 'Ca']],
    ['The world needs more...', ['Courage', 'Da'], ['Knowledge', 'Er'], ['Honesty', 'Ca'], ['Peace', 'Am'], ['Generosity', 'Ab']],
    ['It’s your first day somewhere new.', ['Say what I think of it', 'Ca'], ['Help set things up', 'Ab'], ['Read up on how it all works', 'Er'], ['Go exploring', 'Da'], ['Find someone friendly', 'Am']],
    ['A friend gives you a present you hate.', ['Ask why they picked it', 'Er'], ['Hug them and say thanks', 'Am'], ['Laugh and wear it anyway, as a dare', 'Da'], ['Admit it isn’t really me', 'Ca'], ['Use it every day so they’re happy', 'Ab']],
    ['You’re stuck in a lift with strangers.', ['Start a conversation so nobody panics', 'Am'], ['Try to climb out', 'Da'], ['Give my jumper to whoever’s cold', 'Ab'], ['Work out how the lift works', 'Er'], ['Say that I’m freaking out', 'Ca']],
    ['What’s your worst habit?', ['Being too blunt', 'Ca'], ['Thinking I know best', 'Er'], ['Forgetting about myself', 'Ab'], ['Avoiding arguments I need to have', 'Am'], ['Doing it first and thinking later', 'Da']],
    ['You can change one thing about the world.', ['Everyone gets to try the thing they’re scared of', 'Da'], ['Nobody goes without', 'Ab'], ['Nobody fights', 'Am'], ['Nobody can lie', 'Ca'], ['Everyone can learn whatever they want', 'Er']]
  ]
}
];

QUIZZES.unshift(...MORE.splice(0, 1));   // house goes first
QUIZZES.push(...MORE, ...MORE2);
const KIND = { house: 'stories', cabin: 'stories', nation: 'stories', faction: 'stories', patronus: 'stories', wand: 'stories', district: 'stories', daemon: 'stories', clan: 'stories', alignment: 'games', class: 'games', guild: 'games', pokemon: 'games', enneagram: 'you', mbti: 'you', temperament: 'you' };
QUIZZES.forEach(q => { q.kind = KIND[q.id]; });
Object.values(QUIZZES.find(q => q.id === 'daemon').results).forEach(x => { x.e = x.e || animalIcon(x.n); });
export const byId = id => QUIZZES.find(q => q.id === id);
