import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type LoveExpression = {
  language: string;
  original: string;
  pronunciation: string;
  meaning: string;
};

// Single soundtrack configuration. Replace this path to change the supplied track.
export const LITTLE_UNIVERSE_SOUNDTRACK = `${import.meta.env.BASE_URL}audio/little-universe.mp3`;
const assetUrl = (path:string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

const expressions: LoveExpression[] = [
  { language:'French', original:'Je t’aime', pronunciation:'zhuh TEM', meaning:'I love you.' },
  { language:'Spanish', original:'Te quiero', pronunciation:'teh KYEH-roh', meaning:'I care for you.' },
  { language:'Italian', original:'Ti amo', pronunciation:'tee AH-mo', meaning:'I love you.' },
  { language:'Portuguese', original:'Eu te amo', pronunciation:'eh-oo chee AH-moo', meaning:'I love you.' },
  { language:'German', original:'Ich liebe dich', pronunciation:'ikh LEE-beh dikh', meaning:'I love you.' },
  { language:'Dutch', original:'Ik houd van jou', pronunciation:'ik HOWD fahn yow', meaning:'I love you.' },
  { language:'Swedish', original:'Jag älskar dig', pronunciation:'yah EL-skar day', meaning:'I love you.' },
  { language:'Norwegian', original:'Jeg elsker deg', pronunciation:'yai EL-sker dai', meaning:'I love you.' },
  { language:'Danish', original:'Jeg elsker dig', pronunciation:'yai EL-sker dai', meaning:'I love you.' },
  { language:'Finnish', original:'Rakastan sinua', pronunciation:'RAK-as-tahn SIN-oo-ah', meaning:'I love you.' },
  { language:'Polish', original:'Kocham cię', pronunciation:'KOH-ham chyeh', meaning:'I love you.' },
  { language:'Czech', original:'Miluji tě', pronunciation:'MIL-ooyee tyeh', meaning:'I love you.' },
  { language:'Slovak', original:'Milujem ťa', pronunciation:'MIL-oo-yem tya', meaning:'I love you.' },
  { language:'Romanian', original:'Te iubesc', pronunciation:'teh yoo-BESK', meaning:'I love you.' },
  { language:'Greek', original:'Σε αγαπώ', pronunciation:'seh ah-gah-POH', meaning:'I love you.' },
  { language:'Turkish', original:'Seni seviyorum', pronunciation:'seh-nee seh-vee-YO-room', meaning:'I love you.' },
  { language:'Russian', original:'Я тебя люблю', pronunciation:'ya te-BYA lyu-BLYOO', meaning:'I love you.' },
  { language:'Ukrainian', original:'Я тебе кохаю', pronunciation:'yah teh-BEH ko-KHA-yoo', meaning:'I love you.' },
  { language:'Bulgarian', original:'Обичам те', pronunciation:'OH-beech-am teh', meaning:'I love you.' },
  { language:'Serbian', original:'Volim te', pronunciation:'VO-leem teh', meaning:'I love you.' },
  { language:'Croatian', original:'Volim te', pronunciation:'VO-leem teh', meaning:'I love you.' },
  { language:'Albanian', original:'Të dua', pronunciation:'tuh DOO-ah', meaning:'I love you.' },
  { language:'Irish', original:'Tá grá agam duit', pronunciation:'taw graw AH-gam ditch', meaning:'I have love for you.' },
  { language:'Welsh', original:'Rwy’n dy garu di', pronunciation:'roo-in duh GAR-ee dee', meaning:'I love you.' },
  { language:'Hungarian', original:'Szeretlek', pronunciation:'SEH-ret-lek', meaning:'I love you.' },
  { language:'Estonian', original:'Ma armastan sind', pronunciation:'mah ARM-as-tahn sint', meaning:'I love you.' },
  { language:'Latvian', original:'Es tevi mīlu', pronunciation:'es TEV-ee MEE-loo', meaning:'I love you.' },
  { language:'Lithuanian', original:'Aš tave myliu', pronunciation:'ash TAV-eh MEE-lyoo', meaning:'I love you.' },
  { language:'Arabic', original:'أحبك', pronunciation:'uh-HIB-buk', meaning:'I love you.' },
  { language:'Hebrew', original:'אני אוהב אותך', pronunciation:'AH-nee oh-HEV ot-KHA', meaning:'I love you.' },
  { language:'Persian', original:'دوستت دارم', pronunciation:'doos-TET dah-RAM', meaning:'I love you.' },
  { language:'Hindi', original:'मैं तुमसे प्यार करता हूँ', pronunciation:'main tum-se PYAR kar-taa hoon', meaning:'I love you.' },
  { language:'Urdu', original:'میں تم سے محبت کرتا ہوں', pronunciation:'main tum se mohabbat karta hoon', meaning:'I love you.' },
  { language:'Bengali', original:'আমি তোমাকে ভালোবাসি', pronunciation:'ami tomake bhalo-bashi', meaning:'I love you.' },
  { language:'Punjabi', original:'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ', pronunciation:'main tainoo pyaar kardeha haan', meaning:'I love you.' },
  { language:'Tamil', original:'நான் உன்னை காதலிக்கிறேன்', pronunciation:'naan unnai kaadalikkiren', meaning:'I love you.' },
  { language:'Telugu', original:'నేను నిన్ను ప్రేమిస్తున్నాను', pronunciation:'nenoo ninnoo premistunnaanu', meaning:'I love you.' },
  { language:'Malayalam', original:'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു', pronunciation:'njhaan ninne snehi-kunnu', meaning:'I love you.' },
  { language:'Kannada', original:'ನಾನು ನಿನ್ನ ಪ್ರೀತಿಸುತ್ತೇನೆ', pronunciation:'naanu ninna preetisuttene', meaning:'I love you.' },
  { language:'Marathi', original:'मी तुझ्यावर प्रेम करतो', pronunciation:'mee tuzhya-var prem karto', meaning:'I love you.' },
  { language:'Gujarati', original:'હું તને પ્રેમ કરું છું', pronunciation:'hoon tane prem karoon choon', meaning:'I love you.' },
  { language:'Nepali', original:'म तिमीलाई माया गर्छु', pronunciation:'ma timilai maya garchhu', meaning:'I love you.' },
  { language:'Sinhala', original:'මම ඔයාට ආදරෙයි', pronunciation:'mama oyata adareyi', meaning:'I love you.' },
  { language:'Thai', original:'ฉันรักเธอ', pronunciation:'chan rak ter', meaning:'I love you.' },
  { language:'Vietnamese', original:'Anh yêu em', pronunciation:'an yoo em', meaning:'I love you.' },
  { language:'Indonesian', original:'Aku mencintaimu', pronunciation:'AH-koo men-chin-TAI-moo', meaning:'I love you.' },
  { language:'Malay', original:'Saya cinta awak', pronunciation:'SAH-yah CHIN-tah ah-WAK', meaning:'I love you.' },
  { language:'Tagalog', original:'Mahal kita', pronunciation:'mah-HAL kee-TAH', meaning:'I love you.' },
  { language:'Japanese', original:'大好きだよ', pronunciation:'dai-suki da yo', meaning:'I really like you.' },
  { language:'Korean', original:'사랑해요', pronunciation:'sa-rang-hae-yo', meaning:'I love you.' },
  { language:'Mandarin', original:'我喜欢你', pronunciation:'wo xihuan ni', meaning:'I like you.' },
  { language:'Cantonese', original:'我鍾意你', pronunciation:'ngo jung yi nei', meaning:'I like you.' },
  { language:'Mongolian', original:'Би чамд хайртай', pronunciation:'bee chamd hayrtai', meaning:'I love you.' },
  { language:'Swahili', original:'Nakupenda', pronunciation:'nahkoo-PEN-dah', meaning:'I love you.' },
  { language:'Amharic', original:'እወድሻለሁ', pronunciation:'ewe-dessha-lehu', meaning:'I love you.' },
  { language:'Hausa', original:'Ina son ki', pronunciation:'EE-na son kee', meaning:'I love you.' },
  { language:'Yoruba', original:'Mo nifẹ rẹ', pronunciation:'mo nee-FEH reh', meaning:'I love you.' },
  { language:'Igbo', original:'Ahụrụ m gị n’anya', pronunciation:'ah-hoor-oo m gee nanya', meaning:'I cherish you.' },
  { language:'Zulu', original:'Ngiyakuthanda', pronunciation:'ngeeya-koo-tahn-da', meaning:'I love you.' },
  { language:'Xhosa', original:'Ndiyakuthanda', pronunciation:'ndeeya-koo-tahn-da', meaning:'I love you.' },
  { language:'Afrikaans', original:'Ek is lief vir jou', pronunciation:'ek is leef feer yoy', meaning:'I love you.' },
  { language:'Somali', original:'Waxaan ku jecelahay', pronunciation:'wah-an koo jeh-chel-ah-hay', meaning:'I love you.' },
  { language:'Twi', original:'Medɔ wo', pronunciation:'meh-doh woh', meaning:'I love you.' },
  { language:'Maori', original:'Aroha ana ahau ki a koe', pronunciation:'ah-ro-ha ah-na ah-how kee ah koh-e', meaning:'I love you.' },
  { language:'Samoan', original:'Ou te alofa ia te oe', pronunciation:'oh te ah-lo-fa ee-a teh oh-e', meaning:'I love you.' },
  { language:'Hawaiian', original:'Aloha wau ia ʻoe', pronunciation:'ah-lo-ha va-oo ee-ah oh-ay', meaning:'I love you.' },
  { language:'Nahuatl', original:'Nimitztlahtlazohtla', pronunciation:'nee-mits-tlaht-la-soht-la', meaning:'I love you.' },
  { language:'Quechua', original:'Kuyaykim', pronunciation:'koo-YAY-keem', meaning:'I love you.' },
  { language:'Guarani', original:'Rohayhu', pronunciation:'roh-ay-hoo', meaning:'I love you.' }
];

const themes = [
  'A SMALL REMINDER','A THOUGHT OF YOU','YOUR DAILY SMILE','A LITTLE COMPLIMENT','WORDS WORTH KEEPING',
  'A SOFT MOMENT','JUST BECAUSE','TODAY’S LITTLE JOY','A QUIET AFFIRMATION','A LITTLE LOVE NOTE'
];

const openings = [
  'Dear Miss Sunflower,',
  'Hello, lovely one.',
  'A little note for you:',
  'My favourite sunflower,',
  'For today, Miss Sunflower:',
  'Just a small thought:',
  'Miss Sunflower,',
  'Here is a reminder:',
  'A soft thought for today:',
  'Hello, beautiful.'
];

const observations = [
  'There is a particular kind of warmth in the way you move through ordinary moments.',
  'You have a way of making even a quiet day feel worth remembering.',
  'You do not need to be doing something extraordinary to be extraordinary.',
  'Some people brighten a room. You brighten the little moments people carry home.',
  'The world has plenty of noise; your gentle presence is a beautiful contrast.',
  'There is something honest and lovely in the way you care.',
  'You make kindness look natural, never rehearsed.',
  'A day feels softer when it holds even one thought of you.',
  'You are allowed to take up space without apology.',
  'The little details you notice are part of what makes you so special.',
  'You do not need perfect timing to deserve a good moment.',
  'Your way of seeing the world gives familiar things a little more colour.',
];

const middle = [
  'I hope you let yourself enjoy the small victories today. They count more than the world gives them credit for.',
  'Please do not measure your worth by the fastest answer or the busiest day.',
  'May there be one easy laugh, one calm breath, and one moment that feels entirely yours.',
  'I hope you remember that growing can be quiet and still be real progress.',
  'Let today be gentle with you, even if the world has been asking for too much.',
  'You are becoming in all the ways that matter, not only in the ways that are visible.',
  'I hope someone gives you the patience you so freely give to others.',
  'Keep the things that make you feel alive close, and let the rest wait.',
  'There is no rush to become a better version of yourself; you are worthy while becoming.',
  'May you find a reason to look at the sky and feel, even briefly, at ease.',
];

const endings = [
  'And if today feels heavy, please borrow a little hope from tomorrow.',
  'You deserve to be cared for gently, especially by yourself.',
  'Keep blooming at the pace that is right for you.',
  'The world is more tender with you in it.',
  'You are loved in the small, specific details that make you unmistakably you.',
  'A little reminder: you are doing better than you think.',
  'Please keep that beautiful light; it does not belong to anyone else.',
  'You are wonderful, not because you are perfect, but because you are real.',
  'Never forget how much good you carry with you.',
  'Today may pass, but the lovely things about you stay.',
];

const dailyIdeas = [
'Today deserves to begin with the quiet knowledge that you matter.',
'Somewhere in the ordinary parts of today, remember that you are a good reason to smile.',
'You do not have to earn the space you take up; it has always belonged to you.',
'A gentle thought for you: the world feels softer whenever you are yourself.',
'Your smile has a particular way of making a moment feel lighter.',
'There is courage in the things you do without announcing them.',
'Today, let kindness include the person reading this reflection.',
'You are allowed to begin again without apologising for the pause.',
'One quiet sign of strength is choosing not to give up on a difficult day.',
'The little things you notice reveal a beautiful attentiveness.',
'You deserve a day that asks less of you and gives you room to breathe.',
'Being honest about needing rest is not weakness.',
'Someone could learn tenderness simply by watching the way you care.',
'You make ordinary plans feel like worth keeping.',
'Today may be simple, and that simplicity is allowed to be beautiful.',
'No one else has to understand your pace for it to be a good pace.',
'Your presence adds detail to moments that might otherwise pass unnoticed.',
'Please keep the promise of being gentle with yourself.',
'You are allowed to enjoy good news without preparing for bad news.',
'The smallest kindness you offer can travel farther than you know.',
'A difficult hour does not rewrite the loveliness of your whole story.',
'You can take one honest step without solving every question.',
'There is nothing selfish about choosing what brings you peace.',
'Your humour can make a hard conversation feel possible.',
'Let today be made from manageable pieces, not impossible expectations.',
'You have survived moments that once looked too large to enter.',
'A quiet confidence suits you: steady, private and real.',
'The way you keep trying deserves to be noticed.',
'You do not need to be impressive to be deeply valued.',
'Some of your best strength is the grace you show in uncertain moments.',
'Today, leave one small room in the day for delight.',
'You are not behind; you are moving through a life no one else can live.',
'A sincere compliment would still be true even if you forgot it.',
'The care you give should not come at the cost of forgetting yourself.',
'There is a lovely steadiness in the person you are becoming.',
'You make people feel considered, and that is a rare gift.',
'No single bad mood is a complete measurement of you.',
'May the next few hours hold one thing that feels easy.',
'You deserve to be listened to before you are asked to be strong.',
'Your laughter could improve a day that has been waiting for good news.',
'The details of you are not small; they are the parts that make you unforgettable.',
'You can be proud of progress that no one else can see.',
'Some days are for arriving quietly, and that still counts.',
'Your heart notices what many people rush past.',
'It is all right to want tenderness without having to explain why.',
'Today is allowed to contain joy without resolving every concern.',
'You bring a particular warmth to the conversations you choose.',
'Let one small success count in full today.',
'You are more than the standard you happen to be holding yourself to.',
'Your individuality is not a rough edge to smooth away.',
'A soft answer can be brave, and a hard day can still have a kind ending.',
'You deserve to receive the patience you offer so freely.',
'The way you grow does not have to be visible to be real.',
'A little good feeling is enough to begin with.',
'You are worth remembering in moments when no one is saying your name.',
'You make room for people to be honest, and that is beautiful.',
'Today, accept care if it reaches you without making it earn its place.',
'Your smile can be shy, tired or bright and still be lovely.',
'Some people have a talent for making life less lonely. You are one of them.',
'You do not need a perfect plan to deserve a hopeful next step.',
'Your opinions, preferences and quiet boundaries belong in the world.',
'Being gentle with yourself can be a form of courage.',
'There is no award for suffering silently; ask for what would help.',
'The person you are becoming is already worthy of affection.',
'A memory can be simple and still stay beautifully vivid.',
'You add life to little rituals without trying to impress anyone.',
'Today may surprise you in a small, useful way.',
'Your name can bring a softer thought to someone’s mind.',
'It is okay to be proud of surviving a season that asked too much.',
'You have a way of turning a sentence into warmth.',
'The future does not require you to have every detail ready today.',
'Your kindness has depth because it comes from choosing it.',
'Please do not confuse a pause with an ending.',
'You are allowed to outgrow wishes that once felt essential.',
'The care you take with others says something lovely about you.',
'Some moments become special because you give them your full attention.',
'You look most beautiful when you are unconcerned with proving a point.',
'Rest can be a meaningful part of the plan.',
'Your intuition deserves to be heard before doubt takes the room.',
'You are allowed to have an easy day even after a difficult week.',
'A little honesty is sometimes more affectionate than a perfect answer.',
'Your worth is not measured by how quickly you recover.',
'Today, keep one thought of yourself that is fair and kind.',
'The world gets a better version of you when you stop rushing yourself.',
'You do not need a dramatic reason to choose comfort.',
'There is beauty in the way you keep becoming.',
'Someone’s day is kinder because you were part of it.',
'You can celebrate where you are without pretending you have arrived.',
'A difficult conversation does not make you difficult.',
'Your gentleness is strong enough to change the temperature of a room.',
'You have permission to enjoy a compliment without defending it.',
'The future would miss something if it missed you in it.',
'Today, notice the moment that feels the least complicated.',
'You deserve care that does not make you bargain for it.',
'The way you notice details makes you memorable.',
'Even a small laugh can open the window a little.',
'You are not responsible for making every person comfortable at your expense.',
'A hopeful thought can be practical, not naive.',
'You bring value beyond what you produce.',
'Some progress is a deeper breath instead of a faster answer.',
'Your boundaries are proof that you know your own worth.',
'Today is not a test of how much you can carry alone.',
'There is nothing embarrassing about wanting to be understood.',
'You deserve a place in every plan that matters to you.',
'The light in you is not conditional on a good day.',
'Let yourself be a beginner at something new.',
'Your name is lovely, and the person behind it is even more so.',
'A kind voice is allowed to be your own voice.',
'You do not need to explain every dream to make it worth having.',
'The quiet effort you make is real effort.',
'May you find one thing today that feels unmistakably yours.',
'You make kindness look sincere rather than rehearsed.',
'A slow morning can still contain a full and good beginning.',
'You are allowed to change your mind without losing your integrity.',
'There is grace in admitting, “I need a little help.”',
'Your presence is not an inconvenience.',
'Today, choose the message that makes you feel safe, not the one that makes you feel productive.',
'You are allowed to be both uncertain and valuable.',
'One genuine conversation can hold more warmth than a thousand perfect plans.',
'Your attention makes the small things feel seen.',
'You deserve a tomorrow that is not shaped entirely by today.',
'The way you ask for patience with others deserves to be reflected toward you.',
'Some of your strongest decisions are the ones no one applauds.',
'You are still worthy on the days when confidence is quiet.',
'A little less pressure could reveal a little more joy.',
'The person you are becoming still has room for delight.',
'You do not have to be useful in order to be lovable.',
'A good day may begin with no more than a kinder sentence.',
'Your resilience is more than a habit; it is a record of care.',
'Today, make room for the part of you that is tired of holding everything together.',
'You deserve to feel chosen without having to persuade anyone.',
'Some things become beautiful because they are imperfect and honest.',
'Your humour is a small piece of light you carry into a room.',
'Let yourself be surprised by how much you already know.',
'You are allowed to take a compliment at face value.',
'The world is more interesting because your perspective belongs in it.',
'There is no shame in wanting a softer answer.',
'Today may ask for patience, and you are allowed to give that patience to yourself too.',
'You make ordinary affection feel specific and real.',
'Your growth can include old parts of you, not only new ones.',
'A difficult feeling is not a permanent address.',
'You deserve to be met with the warmth you make others feel.',
'Please remember that rest is not a reward you must wait to deserve.',
'One good moment can be enough to keep for the whole day.',
'You are allowed to be celebrated without becoming the centre of a performance.',
'The way you listen could make someone feel less alone.',
'A little courage is still courage.',
'You do not need to explain your softness to protect it.',
'Today, let the unfinished things remain unfinished for a moment.',
'Your thoughts deserve more room than your worries.',
'You have good taste in the hopes you choose to keep.',
'A day can improve simply because you decide to be kind to yourself.',
'You are more than the hardest minute you have lived through.',
'The next step does not need to prove the whole direction.',
'Your feelings are information, not instructions you must obey.',
'You deserve good things without a requirement to be grateful enough.',
'There is a lovely honesty in saying what you can and cannot carry.',
'Your ability to begin again is not ordinary.',
'Today’s kindness can be quiet and still be complete.',
'You make room for hope without pretending everything is easy.',
'A little confidence is allowed to grow slowly.',
'You are allowed to want what feels good for you.',
'The small memories you keep may reveal a beautiful heart.',
'Someone may admire the parts of you that feel least remarkable to you.',
'You do not need to earn affection with constant availability.',
'Today, choose the pace that lets you stay present.',
'Your presence is a gift with no need for an explanation.',
'A sincere boundary can protect a sincere relationship.',
'You deserve time to understand what you feel.',
'The light in a room changes when you enter it honestly.',
'You are allowed to feel proud and uncertain at the same time.',
'A soft day can be just as meaningful as a productive one.',
'Your instincts have carried you through more than you remember.',
'You make people feel that their ordinary stories matter.',
'Today, let a good thing stay good without questioning it.',
'There is room for you in every future you are imagining.',
'You deserve to be spoken to the way you speak to others.',
'A pause in the plan is not a failure of the plan.',
'The quietest part of you may still be saying something true.',
'You can be loved for exactly the reasons you find too normal.',
'Today offers no requirement to become a better person; only to keep being a real one.',
'Your care has weight, even when it is not returned immediately.',
'You are allowed to ask for the words you need to hear.',
'A little self-trust is built in small choices.',
'The future is allowed to be brighter than your worry predicts.',
'You make the waiting between things feel less empty.',
'There is a reason people feel comfortable around you.',
'Today, notice where your shoulders relax without a reason.',
'You deserve a kind answer to a difficult question.',
'Your laughter can belong to you completely, not to anyone’s entertainment.',
'A new idea can begin with one sentence in your own handwriting.',
'You do not need to keep proving that you are worth the trouble.',
'The things you remember about kindness say something beautiful about you.',
'Today, allow one unplanned minute to stay unplanned.',
'You are allowed to need reassurance more than once.',
'Your individuality deserves to be preserved, not perfected.',
'A calm moment is worth finding, even in a full day.',
'You bring a depth to ordinary time.',
'You deserve to be missed, admired and welcomed with sincerity.',
'Today can hold a little hope without becoming a promise.',
'The courage to feel is as real as the courage to act.',
'You are allowed to stop defending the shape of your dreams.',
'A good friend would encourage you exactly as you are; give yourself that voice.',
'Your life deserves gentleness even while it changes.',
'The effort behind your calm should not go unnoticed.',
'You make it easier for people to speak without editing themselves.',
'Today, let the good feeling arrive before the explanation.',
'You are still enough while the answer is being formed.',
'A little rest could be the beginning of a clearer thought.',
'Your own attention is a form of care.',
'You deserve to take up room in conversations and celebrations.',
'The details you love reveal a beautifully specific heart.',
'Today is allowed to be less than perfect and still be yours.',
'A hopeful person can admit fear without losing hope.',
'You make familiar places feel warmer.',
'You do not need to fix the whole day to make it meaningful.',
'A kind decision today can be small and entirely sufficient.',
'You are worthy of care from the people around you and from yourself.',
'The next good moment does not require permission.',
'Your voice has value even when it trembles.',
'Today, keep only the expectations that are truly yours.',
'You deserve to be understood without having to rehearse.',
'Some affection is quiet; it does not make the moment less real.',
'The way you keep trying is worth a little pride.',
'You are allowed to change the answer that no longer fits.',
'A peaceful mind is not the absence of thought; it is the presence of kindness toward thought.',
'You make people feel remembered.',
'Today, give the most difficult thing the smallest possible place.',
'You do not need to look strong to be strong.',
'A day can be repaired by one honest, beautiful moment.',
'Your dreams can remain private until you are ready to share them.',
'You are allowed to feel grateful and wish for more at the same time.',
'The world has more character because you are part of it.',
'A little patience with yourself could become a lovely thing.',
'Today deserves to meet you without another standard attached.',
'You are worth the time it takes to understand you.',
'Your kindness is not an obligation; it is a gift.',
'A quiet wish can still be serious and sincere.',
'You deserve to finish a sentence without being interrupted.',
'Today, let one small pleasure be enough.',
'You make life feel less rushed simply by being fully yourself.',
'A difficult season can coexist with a lovely person.',
'You are allowed to want someone to stay.',
'The way you keep caring is one of your best qualities.',
'Today may bring clarity in the least dramatic possible way.',
'You do not owe anyone a performance of being fine.',
'Your hopes are not foolish because they are tender.',
'A little forgiveness can return your attention to the life in front of you.',
'You deserve to hear a kind answer before you hear the verdict.',
'The ordinary details of today are becoming a story you get to keep.',
'You make a place feel warmer simply by entering it.',
'Today, let curiosity be louder than criticism.',
'You are allowed to enjoy being noticed.',
'A person can be deeply loved while still learning.',
'Your life does not have to look impressive to feel meaningful.',
'You deserve to leave a conversation with your dignity intact.',
'The smile you save for someone else should sometimes be for you.',
'Today’s little victory can be any moment you chose honestly.',
'You are allowed to have a favourite version of an ordinary day.',
'A sincere heart is never out of style.',
'You have the right to rest before you feel exhausted.',
'The way you see beauty matters.',
'Today, make kindness specific and make it yours.',
'You can hold hope and move carefully at the same time.',
'Your story is valuable even when it is not dramatic.',
'A loving thought can arrive at exactly the right ordinary moment.',
'You deserve to feel safe enough to be simple.',
'The next hour does not need to solve the whole year.',
'You make people feel less strange for being themselves.',
'Today, accept that you are already participating in your own life.',
'You are allowed to admire how far you have come.',
'A good thing can begin quietly and remain good.',
'Your sense of humour brings relief to more people than you know.',
'You deserve to be spoken of warmly when you are not in the room.',
'Today, keep the thought that you are not too much.',
'A little tenderness toward yourself can make everything feel more possible.',
'You are allowed to be memorable for reasons that are entirely your own.',
'The care you give to details says you take life personally, in a beautiful way.',
'Today’s answer may be smaller than yesterday’s question.',
'You deserve to enjoy the result without apologising for the effort.',
'Your face, your voice and your way of thinking belong to no template.',
'A gentle life is not a small life.',
'You make hope feel practical.',
'Today, let one kind sentence become the sentence you keep.',
'You are allowed to love the person you are becoming.',
'There is nothing weak about wanting to feel close.',
'Your quiet strengths deserve their own names.',
'A little more permission could make today feel lighter.',
'You deserve to be cared for in the same ordinary way you care for others.',
'Today is holding a place for something that could make you smile.',
'You are allowed to begin small.',
'The way you return to yourself after difficulty is beautiful.',
'A kind life includes being kind to the person living it.',
'You make ordinary time feel worth remembering.',
'Today, let one unanswered question stay unanswered.',
'You deserve the ease you imagine for someone you love.',
'Your worth does not leave when your mood changes.',
'A small act of hope is still an act of hope.',
'You are allowed to feel proud without becoming self-conscious.',
'The way you care about people is itself a reason to care for you.',
'Today can be warm even if it is not perfect.',
'You deserve to meet life as a person, not a problem.',
'Your individuality is worth protecting.',
'A little gratitude toward yourself would be honest today.',
'You make the world more human simply by being present.',
'Today, choose the thought that leaves room for you.',
'You are allowed to want a beautiful life.',
'The person reading this deserves to be treated with the tenderness they offer.',
'Your small joys have every right to take centre stage.',
'A difficult day does not cancel a beautiful character.',
'You deserve to be remembered for what you give and what you are.',
'Today, let comfort be an accomplishment.',
'You are allowed to keep the dreams that keep you.',
'The next good thing may be quieter than you expect.',
'You make kindness feel like something we can practise, not perform.',
'Today is improved by the fact that you are in it.',
'You deserve to feel at home inside your own choices.',
'A little less comparison could reveal a lot more beauty.',
'Your heart has a way of finding what matters.',
'Today, let yourself be enough for this hour.',
'You are allowed to be loved in progress.',
'The world needs the particular way only you can notice things.',
'A peaceful answer can still be a powerful answer.',
'You deserve to be the recipient of some of the goodness you create.',
'Today, hold one thought gently because it is yours.',
'You are allowed to be a beautiful surprise to yourself.',
'A life can become richer through the care it contains.',
'You make being yourself look worth it.',
'Today can begin again whenever you decide.',
'You deserve to end the day knowing you tried in good faith.',
'The best things about you rarely need an audience.',
'You are allowed to look back with pride and forward with hope.',
'A loving thought for you should never feel like an obligation.',
'Today, let the smallest kindness count all the way.',
'You are enough in the moment before improvement begins.',
'Your presence would leave a visible gap if it disappeared.',
'A good heart can be tired and still be good.',
'You deserve to feel that being known does not require perfection.',
'Today is a little safer because of the way you care.',
'You are allowed to keep becoming without becoming unkind to yourself.',
'The ordinary warmth you offer is extraordinary in practice.',
'A little hope can be a complete plan for the next step.',
'You deserve to smile without immediately explaining why.',
'Today, remember that you are not a burden for having needs.',
'Your story has room for softness after every hard chapter.',
'You make moments more personal by noticing them.',
'A kind person is allowed to receive kindness.',
'You deserve to feel wanted in a way that is calm and clear.',
'Today, let yourself be proud of the person who made it this far.',
'You are allowed to like your own company.',
'The world is not asking you to shine constantly; it is glad you are here.',
'A quiet appreciation can be the truest kind.',
'You deserve to be included in your own happy ending.',
'Today, keep the thought that someone could be grateful for you right now.',
'You are allowed to choose peace, even if it disappoints an old pattern.',
'Your warmth is one of the things that makes you unmistakably you.',
'A little love can begin with noticing your own goodness.',
'You deserve a day that does not ask you to prove yourself.',
'Today, let one beautiful thought outlast every doubtful one.',
'You are allowed to be more gentle than the world expects.',
'The little things you make meaningful may become someone else’s favourite memory.',
'A hopeful tomorrow can begin with a careful today.',
'You deserve to be met halfway by life.',
'Today, remember that your softness has survived every hard thing.',
'You are allowed to celebrate a beginning before it becomes certain.',
'A real smile can arrive without an audience.',
'You make ordinary affection feel unforgettable.',
'Today is not too late for one good minute.',
'You deserve to be loved by someone who pays attention.',
'The person you are has enough beauty without an edit.',
'A little courage is waiting quietly inside the next honest choice.',
'You are allowed to want your days to feel warm.',
'Today, give yourself the benefit of the doubt.',
'Your worth has never been a question for the people who love you.',
'A small moment of peace can belong to you completely.',
'You deserve to feel beautiful in the way that needs no mirror.',
'Today, let the most tender part of you lead.',
'You are allowed to take the long road and still arrive.',
'A kind future can include every imperfect part of you.',
'You make this little universe feel more personal simply by being in it.',
];

const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const sunflowerPhotos = [
  assetUrl('images/sunflower-1-optimized.jpg'),
  assetUrl('images/sunflower-2-optimized.jpg'),
  assetUrl('images/sunflower-3-optimized.jpg'),
  assetUrl('images/sunflower-4-optimized.jpg'),
  assetUrl('images/sunflower-5-optimized.jpg'),
];

function makeDate(year:number, month:number, day:number) { return new Date(year, month, day); }
function dateKey(d: Date) { return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; }
function is2027Unlocked(d: Date) {
  const today = new Date();
  today.setHours(0,0,0,0);
  if (today.getFullYear() < 2027) return false;
  if (today.getFullYear() > 2027) return true;
  return d <= today;
}

const signoffs = [
  'Until the next little note, I am cheering for you. ♡',
  'With a heart that keeps finding new reasons to adore you. ♡',
  'Always in your corner, especially on the ordinary days. ♡',
  'Sending you the gentlest hug through these words. ♡',
  'Still choosing you in all the quiet ways. ♡',
  'May something kind find you today. With love. ♡',
  'One more reminder, from someone very fond of you. ♡',
  'Keep a little room in your day for wonder. ♡',
  'If you need a smile, let this note be the beginning. ♡',
  'With affection that does not need a special occasion. ♡',
];

function generateLetter(index: number, d: Date) {
  const expression = expressions[index % expressions.length];
  const opening = openings[index % openings.length];
  const observation = observations[(index * 5) % observations.length];
  const idea = dailyIdeas[index];
  const reflection = middle[(index * 3) % middle.length];
  const closing = endings[(index * 7) % endings.length];
  return {
    id: index,
    date: d,
    title: `${monthNames[d.getMonth()].toUpperCase()} ${d.getDate()}, 2027`,
    theme: themes[index % themes.length],
    expression,
    note: [opening, observation, idea, reflection, closing].join('\n\n'),
    signoff: signoffs[index % signoffs.length],
  };
}

const letters = (() => {
  const result = [];
  let index = 0;
  for (let month = 0; month < 12; month++) {
    const count = new Date(2027, month + 1, 0).getDate();
    for (let day = 1; day <= count; day++, index++) result.push(generateLetter(index, makeDate(2027, month, day)));
  }
  return result;
})();

if (
  letters.length !== 365
  || new Set(letters.map(letter => letter.note)).size !== 365
  || new Set(letters.map(letter => dateKey(letter.date))).size !== 365
  || letters.some(letter => !letter.note.trim() || !letter.expression.original.trim())
) {
  throw new Error('The 2027 collection must contain 365 dated, non-empty, unique daily letters.');
}

const specialLetters = [
  ['Open when you miss someone','The distance of a moment','I know missing someone can make a whole room feel empty. Close your eyes and remember that being missed is not a distance—it is proof that someone’s heart holds a place for you. You are not alone in the feeling.','♡'], 
  ['Open when you’re feeling sad','Let this be a soft place','Sadness does not need a reason to be respected. You do not have to solve every feeling today. Rest, breathe, and let yourself be human. The day is allowed to be difficult, and you are still worthy of kindness.','♡'],
  ['Open when you doubt yourself','Look at how far you came','Doubt is a loud voice, but it is not an honest record. Remember every frightened step you took anyway, every difficult thing you survived, every ordinary day you kept showing up. You have evidence of your strength.','♡'],
  ['Open when you need a smile','This is your tiny joke','There is something about you that would make a sunflower feel competitive. Do not tell the sun; it has a very good publicist. Now take the smile you just made and keep it—its maintenance is very low.','♡'],
  ['Open when you cannot sleep','Put the world down for a moment','You do not have to finish every thought tonight. Let the worries wait outside the door. The moon is not measuring your productivity, and neither should you. Breathe slowly. This moment can be quiet.','♡'],
  ['Open when you feel beautiful','You really do','Not because of anyone’s approval, but because beauty is present in the confidence of being yourself. You are allowed to notice it, enjoy it, and believe it. Let the mirror become a kind place.','♡'],
  ['Open when you need a hug','Consider this a very careful hug','Imagine both arms, a warm pause, and absolutely no expectation that you explain yourself. This hug stays until the tightness in your chest becomes a little lighter.','♡'],
  ['Open when life feels overwhelming','One small step is enough','You do not have to carry the whole year today. Pick up only the next honest breath, the next glass of water, the next manageable task. Everything else can wait its turn.','♡'],
  ['Open when you accomplish something','You did that','No minimizing it. No subtracting the effort. Even if it felt small from the outside, you met it with courage, focus or persistence. Take a bow and let yourself be proud.','♡'],
  ['Open when you simply need to feel loved','Please read this slowly','You are cared for in ways that do not always arrive with perfect words. You are noticed. You are appreciated. You are worth the gentleness, attention and joy you bring to other people.','♡'],
] as [string,string,string,string][];

const reasons = [
 'The way you make ordinary moments feel special','Your little expressions','How easily you make someone smile','The way you care about things',
 'The person you are becoming','The little details that make you unmistakably you','Your laugh','Your quiet strength','The kindness you offer without a spotlight',
 'The way you listen','Your curiosity','The softness of your heart','How you keep trying','The way your presence feels calming','Your taste in little things',
 'The thoughtful pauses you take','How you notice what others miss','Your stories','The courage behind your honesty','The dreams you do not give up on',
 'Your sense of humour','How you make people feel welcomed','The way you remember small things','Your resilience','Your ability to begin again',
 'The warmth in your voice','The patience you show','Your creative spirit','The way you make room for love','How you grow without losing your gentleness',
 'The little traditions you create','Your empathy','The way you ask meaningful questions','Your ability to forgive yourself','How you turn effort into progress',
 'The courage in being vulnerable','Your honest smile','The way you protect what matters','Your imagination','How you make silence feel comfortable',
 'The hope you carry','Your individuality','The love in your everyday choices','How you make a place feel like home','The softness in your disagreements',
 'Your willingness to learn','The way you keep blooming','How you deserve good things','The joy you bring quietly','Your beautiful way of seeing the world',
 'The fact that you are irreplaceable','How every day is sweeter when it includes you'
];

const reasonNotes = [
  "You make an ordinary day feel like it has a little story tucked inside it.",
  "Even the smallest expression of yours can stay in my thoughts long after the moment passes.",
  "Your joy has a way of travelling; it makes other people feel lighter too.",
  "You care with intention, and that says more about you than grand gestures ever could.",
  "I get to admire not only who you are today, but the person you keep choosing to become.",
  "The details that make you different are exactly the details I would never want changed.",
  "Your laugh is one of those sounds I would happily recognise in a crowded room.",
  "You keep finding a way forward, even when you do not give yourself enough credit.",
  "Your kindness does not ask for an audience. That makes it even more beautiful.",
  "You make people feel heard instead of merely waiting for their turn to speak.",
  "You still make room for questions, wonder and new discoveries.",
  "Your tenderness is not a weakness; it is one of the strongest things about you.",
  "You keep trying, and I hope you know how much quiet courage that takes.",
  "There is a calm in your presence that makes a moment feel less hurried.",
  "Your choices have a personality of their own, and I love noticing the little details.",
  "You know when to pause and let a moment mean something.",
  "You notice the things that are easy to overlook, and that is a lovely way to move through life.",
  "Your stories make me want to hear the next sentence.",
  "You are willing to be honest, even when honesty asks something of you.",
  "Your dreams deserve room, patience and the chance to become real.",
  "You know how to find humour without making someone else feel small.",
  "You have a way of making people feel that they belong.",
  "You remember details because people matter to you.",
  "You have met difficult moments and still kept your capacity for warmth.",
  "You allow yourself another beginning instead of treating one setback as the ending.",
  "There is comfort in the sound of your voice, even in a simple hello.",
  "You offer patience in moments when it would be easier to rush.",
  "Your imagination gives familiar things a fresh little doorway.",
  "You make affection feel like something safe to give and receive.",
  "You continue to grow without having to become less gentle.",
  "The small rituals you create give ordinary days a sense of belonging.",
  "You try to understand what another person might be carrying.",
  "Your questions show that you want to understand, not simply appear right.",
  "You are learning to give yourself the grace you would offer someone else.",
  "You turn effort into movement, one honest step at a time.",
  "You let yourself be seen, even when being vulnerable takes courage.",
  "Your smile feels like a moment of sunshine arriving unexpectedly.",
  "You protect the people and principles that matter to you.",
  "Your imagination makes room for possibilities that were not there before.",
  "You can share silence without making it feel awkward or empty.",
  "You keep a little hope alive, even when the day gives you reasons not to.",
  "You do not need to imitate anyone to be interesting.",
  "Your everyday choices can hold more love than a grand speech.",
  "You can make a place feel welcoming simply by being present in it.",
  "You can disagree without forgetting the humanity of the person in front of you.",
  "You stay open to learning, and that keeps your world growing.",
  "You bloom in your own way; there is no need to borrow anyone else’s season.",
  "You deserve good things without having to prove that you have earned them.",
  "Your joy does not need to be loud to be felt.",
  "You see the world with a perspective that belongs only to you.",
  "There is no substitute for the particular person you are.",
  "The day feels more complete when it includes a thought of you."
];

const gardenMessages = [
 'You bring light to ordinary places.','Your kindness has roots.','Keep growing in your own season.',
 'You are allowed to rest.','Your smile is worth noticing.','There is strength in your softness.',
 'You are becoming beautifully.','You deserve to be watered gently.','No two petals grow the same way.',
 'Even quiet growth is growth.','You make life feel warmer.','You are a lovely kind of rare.',
];

const starMessages = [
 'I noticed the way you made today a little brighter.',
 'You crossed my mind, so I smiled.',
 'A small star for every quiet strength you carry.',
 'You are worth looking up for.',
 'Some thoughts become constellations when they are yours.',
 'There is a place for you among beautiful things.',
 'I hope a gentle surprise finds you before the day is over.',
 'If the sky could keep a note, it would keep this one for you.',
 'You do not have to shine every minute to be loved.',
 'Somewhere, someone is grateful that your story exists.',
 'May tonight leave a little peace beside your pillow.',
 'Your dreams deserve a sky wide enough to hold them.',
 'A quiet wish for your happiness is travelling your way.',
 'Even the stars take their time becoming visible.',
 'You are allowed to be a work in progress and a wonder at once.',
 'Let this tiny light remind you to be kind to yourself.',
 'There is still so much beauty waiting to meet you.',
 'If today was difficult, I hope tomorrow is softer.',
];

/*
 * New Year visibility policy: visitor-local time.
 * January 1 is inclusive from 00:00:00 through 23:59:59.
 * January 2 or any other date is outside the one-day window.
 */
export function isNewYearWelcomeWindow(now = new Date()) {
 return now.getFullYear() === 2027
   && now.getMonth() === 0
   && now.getDate() === 1;
}

function NewYearWelcome({ onClose }: { onClose: () => void }) {
 const [closing,setClosing] = useState(false);
 const close = () => {
   if (closing) return;
   setClosing(true);
   window.setTimeout(onClose,800);
 };
 return <div className={`new-year-welcome ${closing ? 'is-closing' : ''}`} role="dialog" aria-modal="true" aria-labelledby="new-year-title">
   <button className="new-year-close" onClick={close} aria-label="Close New Year welcome">×</button>
   <div className="new-year-light" aria-hidden="true" />
   <div className="new-year-particles" aria-hidden="true">
     {Array.from({length:16}).map((_,i)=><i key={i} style={{left:`${(i*61)%96}%`,top:`${12+(i*29)%72}%`,animationDelay:`${(i%8)*-.7}s`}} />)}
   </div>
   <div className="new-year-firework firework-one" aria-hidden="true" />
   <div className="new-year-firework firework-two" aria-hidden="true" />
   <div className="new-year-sunflower" aria-hidden="true">
     <span className="ny-stem" />
     <span className="ny-bloom"><i /><b /></span>
   </div>
   <article className="new-year-card">
     <p className="new-year-kicker">A little New Year gift, just for you</p>
     <h2 id="new-year-title">Happy New Year,<br/><em>Miss Sunflower ♡</em></h2>
     <p className="new-year-lead">Another year begins, and somehow, the world still feels a little more beautiful because you're in it.</p>
     <p className="new-year-thought">365 new days. Countless little moments.<br/>A thousand more reasons to adore you.</p>
     <p className="new-year-wish">Here's to smiles, warmth, unexpected happiness and beautiful memories.</p>
     <p className="new-year-signature">With all my love. ♡</p>
     <button className="new-year-enter" onClick={close}>Let me into my little universe ♡</button>
   </article>
 </div>
}

function Flower({i,onClick}:{i:number,onClick:(m:string)=>void}) {
  return <button className="flower" aria-label="Open sunflower message" onClick={() => onClick(gardenMessages[i%gardenMessages.length])}>
    <span className="stem" /><span className="leaf leaf-left" /><span className="leaf leaf-right" />
    <span className="bloom"><span className="petals" /><span className="seed" /></span>
  </button>
}

function Intro({onClose}:{onClose:()=>void}) {
  const [opened,setOpened] = useState(false);
  const open = () => setOpened(true);
  return <div className={`intro ${opened?'is-open':''}`}>
    <div className="intro-sunbeam" />
    <div className="intro-garden" aria-hidden="true">
      <span className="intro-flower left"><i /><b /></span>
      <span className="intro-flower right"><i /><b /></span>
      <span className="intro-vine vine-left" /><span className="intro-vine vine-right" />
    </div>
    <div className="particle-field" aria-hidden="true">
      {Array.from({length:18}).map((_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%7)*-.8}s`,animationDuration:`${7+(i%5)}s`}} />)}
    </div>
    <div className="envelope-wrap">
      {!opened && <button className="gift-envelope" onClick={open} aria-label="Open your gift">
        <span className="ribbon ribbon-v" /><span className="ribbon ribbon-h" />
        <span className="gift-flap" />
        <span className="gift-wax"><i>♡</i></span>
        <span className="gift-copy">FOR MISS SUNFLOWER</span>
        <span className="gift-sub">I have something little for you...</span>
      </button>}
      {!opened && <button className="skip" onClick={onClose}>Skip introduction</button>}
      {opened && <div className="intro-letter">
        <p className="eyebrow">Hello, Miss Sunflower.</p>
        <p>I could have given you flowers. I could have written you one long letter. But then I thought... why should love be limited to one letter, or one special occasion?</p>
        <p>A tiny universe filled with little reminders, beautiful words, unexpected smiles and 365 reasons to remember how special you are.</p>
        <p>One day at a time. One little love letter at a time.</p>
        <p className="script">Welcome to your little universe. ♡</p>
        <button className="intro-enter" onClick={onClose}>Enter my little universe ♡</button>
      </div>}
    </div>
  </div>
}

function LetterModal({letter,onClose}:{letter:any,onClose:()=>void}) {
  const [opening,setOpening] = useState(true);
  useEffect(() => {
    const opened = JSON.parse(localStorage.getItem('sunflower-opened') || '[]');
    if (!opened.includes(letter.id)) localStorage.setItem('sunflower-opened',JSON.stringify([...opened,letter.id]));
    const timer = window.setTimeout(()=>setOpening(false),650);
    return () => window.clearTimeout(timer);
  },[letter.id]);
  const [favourite,setFavourite] = useState(() => JSON.parse(localStorage.getItem('sunflower-favourites') || '[]').includes(letter.id));
  const toggle = () => {
    const saved = JSON.parse(localStorage.getItem('sunflower-favourites') || '[]');
    const next = favourite ? saved.filter((id:number)=>id!==letter.id) : [...saved,letter.id];
    localStorage.setItem('sunflower-favourites',JSON.stringify(next));
    setFavourite(!favourite);
  };
  return <div className="modal-backdrop" role="dialog" aria-modal="true">
    {opening && <div className="letter-opening-seal" aria-live="polite"><span>OPENING LITTLE REMINDER {String(letter.id+1).padStart(3,'0')}</span><i>♡</i></div>}
    <article className={`letter-modal ${opening?'is-opening':''}`}>
      <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
      <div className="pressed-flower" aria-hidden="true"><i /><i /><i /><span /></div>
      <p className="eyebrow letter-date">{letter.title}</p>
      <p className="theme">{letter.theme}</p>
      {letter.id % 7 === 0 && <div className="daily-photo" aria-label="Daily photograph">
        <img loading="lazy" src={sunflowerPhotos[letter.id % sunflowerPhotos.length]} alt="A photograph of Miss Sunflower" />
        <span>one little moment, kept for you</span>
      </div>}
      <div className="language-card">
        <div className="language-label"><small>A LITTLE LOVE, FROM</small><strong>{letter.expression.language}</strong></div>
        <div className="expression"><strong>{letter.expression.original}</strong><span>{letter.expression.pronunciation}</span><em>{letter.expression.meaning}</em></div>
      </div>
      <div className="letter-copy">{letter.note.split('\n\n').map((p:string,i:number)=><p key={i}>{p}</p>)}</div>
      <p className="signature">{letter.signoff || 'With a little more love than yesterday.'}</p>
      <button className={`favourite ${favourite?'active':''}`} onClick={toggle}>{favourite?'♥ Saved to favourites':'♡ Save this letter'}</button>
    </article>
  </div>
}

type LovePopup = { id:number; x:number; y:number; tilt:number };

function App() {
  const [lovePopups,setLovePopups] = useState<LovePopup[]>([]);
  const lovePopupId = useRef(0);

  useEffect(() => {
    const showLoveOnBlankSpace = (event:MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('button,a,input,textarea,select,[role="button"],[role="dialog"],.modal-backdrop,.photo-lightbox,.floating-music-control,.music-invitation')) return;
      const id = ++lovePopupId.current;
      const popup = {id,x:event.clientX,y:event.clientY,tilt:(Math.random()*12)-6};
      setLovePopups(current => [...current.slice(-7),popup]);
      window.setTimeout(() => setLovePopups(current => current.filter(item => item.id !== id)),1500);
    };
    document.addEventListener('click',showLoveOnBlankSpace);
    return () => document.removeEventListener('click',showLoveOnBlankSpace);
  },[]);
  const [showNewYear,setShowNewYear] = useState(() =>
    isNewYearWelcomeWindow() && localStorage.getItem('sunflower-new-year-2027-dismissed') !== 'done'
  );
  const [showIntro,setShowIntro] = useState(() =>
    !(
      isNewYearWelcomeWindow()
      && localStorage.getItem('sunflower-new-year-2027-dismissed') !== 'done'
    ) && localStorage.getItem('sunflower-intro') !== 'done'
  );
  const [month,setMonth] = useState(() => {
    const now = new Date();
    return now.getFullYear() === 2027 ? now.getMonth() : 0;
  });
  const [selected,setSelected] = useState<any>(null);
  const [notice,setNotice] = useState('');
  const [opened,setOpened] = useState<number[]>(() => JSON.parse(localStorage.getItem('sunflower-opened') || '[]'));
  const [special,setSpecial] = useState<[string,string,string,string]|null>(null);
  const [gardenMessage,setGardenMessage] = useState('');
  const [starMessage,setStarMessage] = useState('');
  const audioRef = useRef<HTMLAudioElement|null>(null);
  const fadeTimerRef = useRef<number|null>(null);
  const [muted,setMuted] = useState(() => {
    const preference = localStorage.getItem('little-universe-music-preference');
    return preference === 'enabled' ? false : true;
  });
  const [musicAvailable,setMusicAvailable] = useState(true);
  const [musicInvitation,setMusicInvitation] = useState(false);
  const [photoViewer,setPhotoViewer] = useState<string|null>(null);

  useEffect(() => {
    if (!selected && !special && !photoViewer) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (photoViewer) setPhotoViewer(null);
      else if (special) setSpecial(null);
      else if (selected) setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, special, photoViewer]);

  const stopFade = () => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const fadeVolume = (target:number, fromTargetPaused = false) => {
    const audio = audioRef.current;
    if (!audio) return;
    stopFade();
    const destination = target;
    fadeTimerRef.current = window.setInterval(() => {
      const next = audio.volume + (destination > audio.volume ? 0.04 : -0.04);
      if ((destination > audio.volume && next >= destination) || (destination < audio.volume && next <= destination)) {
        audio.volume = destination;
        stopFade();
        if (destination === 0 && fromTargetPaused) audio.pause();
      } else {
        audio.volume = next;
      }
    },40);
  };

  const playSoundtrack = async () => {
    const audio = audioRef.current;
    if (!audio || !musicAvailable) return false;
    try {
      audio.muted = false;
      audio.volume = 0.35;
      await audio.play();
      setMuted(false);
      setMusicInvitation(false);
      localStorage.setItem('little-universe-music-preference','enabled');
      return true;
    } catch {
      setMuted(true);
      setMusicInvitation(true);
      return false;
    }
  };

  const muteSoundtrack = () => {
    const audio = audioRef.current;
    if (!audio) return;
    fadeVolume(0,true);
    setMuted(true);
    localStorage.setItem('little-universe-music-preference','muted');
  };

  useEffect(() => {
    const audio = new Audio(LITTLE_UNIVERSE_SOUNDTRACK);
    audio.loop = true;
    audio.autoplay = true;
    audio.preload = 'auto';
    audio.volume = 0.35;
    audioRef.current = audio;
    const handleError = () => {
      setMusicAvailable(false);
      setMusicInvitation(false);
      setMuted(true);
    };
    audio.addEventListener('error',handleError);

    // Attempt audible autoplay as soon as the site mounts. Browsers may block
    // sound until a visitor gesture; if so, resume on the first tap/key anywhere.
    const preference = localStorage.getItem('little-universe-music-preference');
    const shouldStart = preference !== 'muted';
    const resumeOnGesture = () => {
      if (!shouldStart || !audio.paused) return;
      void playSoundtrack().then((started) => {
        if (started) {
          window.removeEventListener('pointerdown', resumeOnGesture);
          window.removeEventListener('keydown', resumeOnGesture);
          window.removeEventListener('touchstart', resumeOnGesture);
        }
      });
    };
    if (shouldStart) {
      void playSoundtrack();
      window.addEventListener('pointerdown', resumeOnGesture, { passive: true });
      window.addEventListener('keydown', resumeOnGesture);
      window.addEventListener('touchstart', resumeOnGesture, { passive: true });
    } else {
      setMuted(true);
    }
    return () => {
      window.removeEventListener('pointerdown', resumeOnGesture);
      window.removeEventListener('keydown', resumeOnGesture);
      window.removeEventListener('touchstart', resumeOnGesture);
      stopFade();
      audio.removeEventListener('error',handleError);
      audio.pause();
      audioRef.current = null;
    };
  },[]);

  const closeIntro = () => { localStorage.setItem('sunflower-intro','done'); setShowIntro(false); };
  const monthLetters = letters.filter(l=>l.date.getMonth()===month);
  const firstDay = (new Date(2027,month,1).getDay()+6)%7;
  const todayKey = dateKey(new Date());
  const openedSet = new Set(opened);

  const openLetter = (letter:any) => {
    if (!is2027Unlocked(letter.date)) { setNotice('Patience, Miss Sunflower. This little surprise is saving itself for the right day. ♡'); setTimeout(()=>setNotice(''),3200); return; }
    setSelected(letter);
  };
  const toggleMute = () => {
    if (!musicAvailable) return;
    const audio = audioRef.current;
    if (muted || !audio?.currentTime || audio.paused) {
      void playSoundtrack();
    } else {
      muteSoundtrack();
    }
  };
  const closeNewYear = () => {
    localStorage.setItem('sunflower-new-year-2027-dismissed','done');
    setShowNewYear(false);
    if (localStorage.getItem('sunflower-intro') !== 'done') setShowIntro(true);
  };

  return <>
    <div className="love-click-popups" aria-live="off" aria-hidden="true">
      {lovePopups.map(popup => <span key={popup.id} className="love-click-popup" style={{left:popup.x,top:popup.y,'--love-tilt':`${popup.tilt}deg`} as React.CSSProperties}>I love you <i>♡</i></span>)}
    </div>
    {showNewYear && <NewYearWelcome onClose={closeNewYear}/>}
    {showIntro && <Intro onClose={closeIntro}/>}
    <header className="nav"><a href="#top">365 / 2027</a><span>To Miss Sunflower ♡</span></header>
    {musicAvailable && <button className={`floating-music-control ${muted?'is-muted':'is-playing'}`} onClick={toggleMute} aria-label={muted?'Play background music':'Mute background music'}>
      <span className="music-note" aria-hidden="true">♪</span>
      <span className="sound-waves" aria-hidden="true"><i/><i/><i/></span>
    </button>}
    {musicAvailable && muted && <div className="music-press-hint" aria-hidden="true">
      <span className="music-press-label">press me</span>
      <span className="music-press-arrow">↘</span>
    </div>}
    {musicInvitation && <button className="music-invitation" onClick={toggleMute} aria-label="Start the background soundtrack">
      <span>Your little universe is ready. Tap anywhere to let the music begin ♡</span>
      <b aria-hidden="true">Play</b>
    </button>}
    <main id="top">
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(250,247,240,.98) 0%, rgba(250,247,240,.92) 50%, rgba(250,247,240,.38) 72%, rgba(250,247,240,.12) 100%), url('${assetUrl('images/hero-sunflower-optimized.jpg')}')`,
          backgroundPosition: 'right bottom',
          backgroundSize: 'auto 100%, cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-copy">
          <p className="eyebrow">A LOVE LETTER, ONE DAY AT A TIME</p>
          <h1>The world is a little more beautiful <em>with you in it.</em></h1>
          <p className="hero-support">365 days. 365 little reminders. All for you, Miss Sunflower.</p>
          <a className="text-link" href="#calendar">Enter your little universe <span>↓</span></a>
        </div>
        <div className="hero-photo-duplicate">
          <button className="hero-photo-frame" onClick={()=>setPhotoViewer(assetUrl('images/hero-sunflower-optimized.jpg'))} aria-label="View the original hero photograph">
            <img src={assetUrl('images/hero-sunflower-optimized.jpg')} alt="The same photograph used in the hero background" />
          </button>
          <span className="hero-photo-caption">Miss Sunflower ♡</span>
        </div>
        <div className="year-mark"><small>365 DAYS OF LOVE</small><span>2027</span><p>Your year. Your little universe. Your daily reminder.</p></div>
      </section>

      <section className="scrapbook-section" id="scrapbook">
        <div className="section-heading"><p className="eyebrow">A LITTLE COLLECTION OF YOU</p><h2>Little pieces of you.</h2><p>A few moments, held softly between the pages.</p></div>
        <div className="scrapbook">
          <button className="scrap-frame scrap-polaroid" onClick={()=>setPhotoViewer(sunflowerPhotos[1])}>
            <img loading="lazy" src={sunflowerPhotos[1]} alt="Miss Sunflower" />
            <span>the day the flowers<br/><em>felt lucky</em></span>
          </button>
          <div className="scrap-note scrap-note-one"><small>REMEMBER THIS</small><p>Even an ordinary afternoon can become a lovely memory when you are in it.</p></div>
          <button className="scrap-frame scrap-film" onClick={()=>setPhotoViewer(sunflowerPhotos[2])}>
            <span className="film-edge" />
            <img loading="lazy" src={sunflowerPhotos[2]} alt="Miss Sunflower" />
            <small>MISS SUNFLOWER · 01</small>
          </button>
          <button className="scrap-frame scrap-cafe" onClick={()=>setPhotoViewer(sunflowerPhotos[3])}>
            <img loading="lazy" src={sunflowerPhotos[3]} alt="Miss Sunflower" />
            <span>one ordinary moment,<br/><em>one lovely smile</em></span>
          </button>
          <button className="scrap-frame scrap-mirror" onClick={()=>setPhotoViewer(sunflowerPhotos[4])}>
            <img loading="lazy" src={sunflowerPhotos[4]} alt="Miss Sunflower" />
            <small>A LITTLE WONDER</small>
          </button>
          <div className="pressed-scrap-flower" aria-hidden="true">✿</div>
        </div>
      </section>

      <section className="calendar-section" id="calendar">
        <div className="section-heading"><p className="eyebrow">YOUR LITTLE UNIVERSE</p><h2>Every day deserves a little love.</h2><p>Choose a date, and find a little reminder waiting for you.</p></div>
        <div className="calendar-shell">
          <div className="month-nav"><button onClick={()=>setMonth(m=>Math.max(0,m-1))} disabled={month===0}>←</button><h3>{monthNames[month]} <small>2027</small></h3><button onClick={()=>setMonth(m=>Math.min(11,m+1))} disabled={month===11}>→</button></div>
          <div className="months"><button onClick={()=>setMonth(0)}>Jan</button>{monthNames.slice(1).map((m,i)=><button className={month===i+1?'active':''} key={m} onClick={()=>setMonth(i+1)}>{m.slice(0,3)}</button>)}</div>
          <div className="calendar-grid weekdays">{['MON','TUE','WED','THU','FRI','SAT','SUN'].map(d=><span key={d}>{d}</span>)}</div>
          <div className="calendar-grid days">
            {Array.from({length:firstDay}).map((_,i)=><span key={`blank${i}`} />)}
            {monthLetters.map(letter=>{
              const unlocked=is2027Unlocked(letter.date);
              const today=dateKey(letter.date)===todayKey;
              const past=letter.date.getFullYear()===2027 && letter.date < new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate()) && todayKey!==dateKey(letter.date);
              return <button key={letter.id} className={`${unlocked?'unlocked':'locked'} ${today?'today':''} ${openedSet.has(letter.id)?'visited':''}`} onClick={()=>openLetter(letter)}>
                <span className="day-number">{letter.date.getDate()}</span>{!unlocked?<span className="seal">·</span>:<span className="letter-mark">❧</span>}
              </button>
            })}
          </div>
        </div>
      </section>

      <section className="special-section" id="open-when">
        <div className="section-heading"><p className="eyebrow">FOR THE MOMENTS IN BETWEEN</p><h2>Little letters for the moments in between.</h2><p>Because sometimes, you need a little extra love.</p></div>
        <div className="envelope-grid">{specialLetters.map((item,i)=><button key={item[0]} className={`mini-envelope envelope-${i%5}`} onClick={()=>setSpecial(item)}><span className="mini-flap" /><small>{item[0]}</small><span className="mini-seal">♡</span></button>)}</div>
      </section>

      <section className="reasons-section" id="reasons">
        <div className="section-heading"><p className="eyebrow">ONE FOR EVERY WEEK</p><h2>52 little reasons you're wonderful.</h2></div>
        <div className="reason-grid">{reasons.map((reason,i)=><button className="reason-card" key={reason} onClick={e=>e.currentTarget.classList.toggle('flipped')}><div className="card-inner"><div className="card-front"><small>{String(i+1).padStart(2,'0')}</small><span>{reason}</span></div><div className="card-back"><span>{['A truth worth keeping','A little reminder','Something I hope you know','Because this is very much you'][i%4]}</span><p>{reasonNotes[i]}</p></div></div></button>)}</div>
      </section>

      <section className="garden-section" id="garden">
        <div className="section-heading light"><p className="eyebrow">EXCLUSIVE TO MISS SUNFLOWER</p><h2>Keep blooming, Miss Sunflower.</h2><p>Even on days when you don't feel like it, remember that you are still growing.</p></div>
        <button className="garden-photo" onClick={()=>setPhotoViewer(sunflowerPhotos[3])} aria-label="Open portrait from the sunflower garden">
          <span className="garden-photo-bloom">❀</span>
          <img loading="lazy" src={sunflowerPhotos[3]} alt="Miss Sunflower" />
          <span className="garden-photo-caption">a face the garden remembers</span>
        </button>
        <div className="garden">{Array.from({length:12}).map((_,i)=><Flower key={i} i={i} onClick={setGardenMessage}/>)}</div>
        {gardenMessage && <div className="garden-note" onClick={()=>setGardenMessage('')}>{gardenMessage}<small>tap to close</small></div>}
      </section>

      <section className="night-section" id="night">
        <div className="moon" /><div className="constellation" />
        <div className="section-heading night-heading"><p className="eyebrow">A LITTLE UNIVERSE</p><h2>If I could send you one star for every time you crossed my mind, the sky would never be dark.</h2></div>
        <div className="stars">{Array.from({length:18}).map((_,i)=><button key={i} style={{left:`${8+(i*23)%84}%`,top:`${18+(i*37)%62}%`,animationDelay:`${i*.17}s`}} onClick={()=>setStarMessage(starMessages[i%starMessages.length])} aria-label="Open star message">✦</button>)}</div>
        {starMessage && <div className="star-note" onClick={()=>setStarMessage('')}>{starMessage}</div>}
      </section>

      <section className="final-section">
        <p className="eyebrow">DECEMBER 31, 2027</p>
        <h2>365 days later. And you're still my favourite thought.</h2>
        <div className="final-seal"><span>365</span><button onClick={()=>{
          const finalLetter=letters[364]; if(is2027Unlocked(finalLetter.date)) setSelected(finalLetter); else setNotice('This last letter is waiting for December 31, 2027. ♡');
        }}>Open the final letter</button></div>
        <p className="final-quote">One year. Countless little reminders.<br/>And if I had another 365 days to fill with words, I would still find a thousand more ways to remind you how special you are.</p>
        <p className="script">Keep blooming, Miss Sunflower. Always. ♡</p>
      </section>
    </main>
    {selected && <LetterModal letter={selected} onClose={()=>{setSelected(null);setOpened(JSON.parse(localStorage.getItem('sunflower-opened')||'[]'));}}/>}
    {special && <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={special[0]} onClick={()=>setSpecial(null)}><article className="special-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSpecial(null)}>×</button><p className="eyebrow">{special[0]}</p><h3>{special[1]}</h3><p>{special[2]}</p><p className="script">{special[3]}</p></article></div>}
    {photoViewer && <div className="photo-lightbox" role="dialog" aria-modal="true" onClick={()=>setPhotoViewer(null)}>
      <button className="photo-close" onClick={()=>setPhotoViewer(null)} aria-label="Close photograph">×</button>
      <figure onClick={e=>e.stopPropagation()}>
        <img loading="lazy" src={photoViewer} alt="Miss Sunflower" />
        <figcaption>Miss Sunflower <span>♡</span></figcaption>
      </figure>
    </div>}
    {notice && <div className="toast">{notice}</div>}
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
