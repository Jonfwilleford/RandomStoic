const stoicMeditations = [
  { quote: "You have power over your mind - not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" },
  { quote: "Waste no more time arguing about what a good man should be. Be one.", author: "Marcus Aurelius" },
  { quote: "He who fears death will never do anything worth of a man who is alive.", author: "Seneca" },
  { quote: "We suffer more often in imagination than in reality.", author: "Seneca" },
  { quote: "If it is not right, do not do it; if it is not true, do not say it.", author: "Marcus Aurelius" },
  { quote: "Man conquers the world by conquering himself.", author: "Zeno of Citium" },
  { quote: "No man is free who is not master of himself.", author: "Epictetus" },
  { quote: "It's not what happens to you, but how you react to it that matters.", author: "Epictetus" },
  { quote: "Difficulties strengthen the mind, as labor does the body.", author: "Seneca" },
  { quote: "The best revenge is not to be like your enemy.", author: "Marcus Aurelius" },
  { quote: "Wealth consists not in having great possessions, but in having few wants.", author: "Epictetus" },
  { quote: "Begin at once to live, and count each separate day as a separate life.", author: "Seneca" },
  { quote: "He suffers more than necessary, who suffers before it is necessary.", author: "Seneca" },
  { quote: "Happiness and freedom begin with a clear understanding of one principle: Some things are within our control, and some things are not.", author: "Epictetus" },
  { quote: "If a man knows not to which port he sails, no wind is favorable.", author: "Seneca" },
  { quote: "First say to yourself what you would be; and then do what you have to do.", author: "Epictetus" },
  { quote: "Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.", author: "Marcus Aurelius" },
  { quote: "Freedom is the only worthy goal in life. It is won by disregarding things that lie beyond our control.", author: "Epictetus" },
  { quote: "A gem cannot be polished without friction, nor a man perfected without trials.", author: "Seneca" },
  { quote: "The soul becomes dyed with the color of its thoughts.", author: "Marcus Aurelius" }
];

const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const btn = document.getElementById('btn');

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * stoicMeditations.length);
    return stoicMeditations[randomIndex];
}

function displayQuote() {
    const {quote, author} = getRandomQuote();

    quoteTextEl.classList.remove('fade-in');
    quoteAuthorEl.classList.remove('fade-in');

    quoteTextEl.textContent = `"${quote}"`;
    quoteAuthorEl.textContent = `- ${author}`;

    void quoteTextEl.offsetWidth;
    quoteTextEl.classList.add('fade-in');
    quoteAuthorEl.classList.add('fade-in');
}

displayQuote();

btn.addEventListener('click', displayQuote);