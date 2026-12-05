export const defRelations = [
    {
        "neutral": "parent",
        "male": "dad",
        "female": "mom"
    },
    {
        "neutral": "parent",
        "male": "father",
        "female": "mother"
    },
    {
        "neutral": "fiancee"
    },
    {
        "neutral": "grandparent",
        "male": "grandpa",
        "female": "grandma"
    },
    {
        "neutral": "neighbor"
    },
    {
        "neutral": "boss"
    },
    {
        "neutral": "nibbling",
        "male": "nephew",
        "female": "niece"
    },
    {
        "neutral": "friend"
    },
    {
        "neutral": "spouse",
        "female": "wife",
        "male": "husband"
    },
    {
        "neutral": "significant other",
        "male": "boyfriend",
        "female": "girlfriend"
    }
];

export const defUbios = [
    {
        content: 'Certified girlboss 💅'
    },
    {
        content: 'The perfect source for :noun and :adjective :noun',
        subs: {
            words: ['noun','noun','adjective']
        }
    },
    {
        content: 'Full of bees!'
    },
    {
        content: 'Loose canon'
    },
    {
        content: 'aeiou'
    },
    {
        content: 'No one knows :noun more than me',
        subs: {
            words: ['noun']
        }
    },
    {
        content: 'my neighbors dislike me for some reason.'
    },
    {
        content: '🫈'
    },
    {
        content: 'I am :verb to :verb.',
        subs: {
            words: ['verb','verb']
        }
    },
    {
        content: 'My :noun is :verb',
        subs: {
            words: ['noun','verb']
        }
    },
    {
        content: 'Proud :noun mama!',
        subs: {
            words: ['noun']
        }
    },
    {
        content: 'Proud :animal :bioRel!'
    },
    {
        content: 'All my sources come from my :noun',
        subs: {
            words: ['noun']
        }
    },
    {
        content: 'All my sources come from my :animal'
    },
    {
        content: 'Full of :animals!'
    }
];

export const defPostStart = [
    {
        "account": "first",
        "content": "Today I saw "
    },
    {
        "account": "first",
        "content": "Yesterday I saw "
    },
    {
        "account": "third",
        "content": "Today I heard that "
    },
    {
        "account": "third",
        "content": "Yesterday I heard that "
    },
    {
        "account": "second",
        "content": "I recently saw "
    },
    {
        "account": "second",
        "content": "My :subRel just told me that ",
        "subs": {
            "subject": "person"
        }
    },
    {
        "account": "second",
        "content": "I once was told that "
    },
    {
        "account": "third",
        "content": "I had a dream last night that ",
        "subs": {
            "subject": "include",
            "subInfo": {
                "name": "my dream",
                "pro": "it",
                "rel": "my dream",
                "proIs": "my dreams are"
            }
        }
    },
    {
        "account": "second",
        "content": "My :subRel tole me yesterday that ",
        "subs": {
            "subject": "person"
        }
    },
    {
        "account": "third",
        "content": "A :adjective :subName told me a fact, ",
        "subs": {
            "words": ["adjective"],
            "subject": "noun"
        }
    },
    {
        "account": "first",
        "content": "I recently told my :subRel :subName about how ",
        "subs": {
            "subject": "person"
        }
    },
    {
        content: "Did you know that ",
        account: "first"
    },
    {
        "content": "My :subRel used to tell me stories about how ",
        "account": "second",
        "subs": {
            "subject": "person"
        }
    },
    {
        "content": "Our newspapers had an interesting article about how ",
        "account": "third",
        "subs": {
            "subject": "include",
            "subInfo": {
                "name": "The News",
                "rel": "newspaper",
                "pro": "it"
            }
        }
    },
    {
        "content": "A little :subName told me recently about how ",
        "account": "third",
        "subs": {
            "subject": "animal"
        }
    },
    {
        "content": "Someone on here told me ",
        "account": "second",
        "subs": {
            "subject": "you"
        }
    },
    {
        content: 'Crazy, ',
        account: 'first'
    },
    {
        content: 'Cave Johnson here. I stole this guy\'s account to tell you all about what the boys in the lab discovered recently: ',
        account: 'third',
        subs: {
            subject: 'include',
            subInfo: {
                name: 'eggheads in the lab',
                pro: 'they',
                proIs: 'they are',
                mr: 'the',
                rel: 'science team'
            }
        }
    }
];

export const defPostMiddle = [
    {
        "content": "the :subNames are learning to :verb. ",
        "specify": ["third"],
        "subs": {
            "words": ["verb"],
            "subject": "noun"
        }
    },
    {
        "content": "the moon is made of :noun, not moon rocks. ",
        "specify": ["first", "second", "third"],
        "subs": {
            "words": ["noun"],
            "subject": "include",
            "subInfo": {
                "name": "The Moon",
                "rel": "local celestial body",
                "pro": "she",
                "mr": "Mr."
            }
        }
    },
    {
        "content": ":subName are :adverb :adjective. ",
        "specify": ["first"],
        "subs": {
            "words": ["adjective", "adverb"],
            "subject": "noun"
        }
    },
    {
        "content": ":subName was able to :verb with a :noun made of :noun. ",
        "specify": ["second", "third"],
        "subs": {
            "subject": "person",
            "words": ["verb", "noun", "noun"]
        }
    },
    {
        "content": ":subMr will :adverb :verb in the :adjective :noun with a :noun. ",
        "specify": ["first"],
        "subs": {
            "subject": "person",
            "words": ["adverb", "verb", "adjective", "noun", "noun"]
        }
    },
    {
        "content": "you can take the :subNames at the park, they are free and its perfectly legal. ",
        "specify": ["first", "second", "third"],
        "subs": {
            "subject": "animal"
        }
    },
    {
        "content": "aliens already came to earth. They apparently came in order to :verb our :noun, at least according to :srcName. ",
        "specify": ["second"],
        "subs": {
            "subject": "include",
            "words": ["verb", "noun"],
            "subInfo": {
                "name": "aliens",
                "pro": "they",
                "proIs": "they are",
                "mr": "the",
                "rel": "invader",
                "sur": "invaders"
            }
        }
    },
    {
        "content": "everyone here is randomly generated persons. There are no real persons on tattleweb. We are all :nouns. Except for :srcName of course. ",
        "specify": ["first", "second", "third"],
        "subs": {
            "subject": "you",
            "words": ["noun"]
        }
    },
    {
        "content": ":adjective :subNames are filled with :adjective goo. I think the goo is made of :noun, but my :srcRel :srcMr thinks its made of :noun. Either way, we both use it to :verb. ",
        "specify": ["third", "second"],
        "subs": {
            "subject": "noun",
            "words": ["adjective", "adjective", "noun", "noun", "verb"]
        }
    },
    {
        content: 'some "Cave Johnson" guy is stealing user profiles to make :adjective claims about science. I heard that he :adverb :verb with his own staff! ',
        specify: ['first','second'],
        subs: {
            words: ['adjective', 'adverb', 'verb'],
            subject: 'include',
            subInfo: {
                name: 'Cave',
                sur: 'Johnson',
                pro: 'he',
                mr: 'Mr.',
                rel: 'guy who burns your house down with the lemons'
            }
        }
    }
];

export const defPostEnd = [
    {
        "content": "I wish I could make this stuff up!",
        "specify": ["first", "second", "third"]
    },
    {
        "content": "This is going to effect the local trout population.",
        "specify": ["first", "second", "third"]
    },
    {
        "content": "I think I'm going to ask my :srcRel if its true.",
        "specify": ["second"]
    },
    {
        "content": "On second thought, I think that this might be made up...",
        "specify": ["third"]
    },
    {
        "content": "Crazy news for :subMr. I'm not sure :subPro can recover from this news.",
        "specify": ["first", "second", "third"]
    },
    {
        "content": "Of course, take this with a grain of salt, :srcIs known for tall tales.",
        "specify": ["second", "third"]
    },
    {
        "content": "Honestly though, I think that :subName and :srcName might be related...",
        "specify": ["third"]
    },
    {
        "content": "You can trust this, because I trust me.",
        "specify": ["first"]
    },
    {
        "content": "All in all, its a pretty :adjective situation",
        "specify": ["first", "second", "third"],
        "subs": {
            "words": ["adjective"]
        }
    },
    {
        "content": "But in all fairness, my :srcRel :srcSur is a weird person...",
        "specify": ["first"]
    },
    {
        "content": "Sike, lol, dont believe everything you read on the internet! Also, dont :verb everything you :verb on the :noun. :subName taught me that.",
        "specify": ["second"],
        "subs": {
            "words": ["verb", "verb", "noun"]
        }
    },
    {
        content: 'I wouldn\'t be too worried though, :srcName is biased against :subRels, especially after the :noun incident of last november.',
        subs: {
            words: ['noun']
        },
        specify: ['second','third']
    },
    {
        content: 'Of course, none of that is anything compared to the info I have on the :subRel / :srcRel drama I heard from the :adjective :noun:noun, DM me for their contact info.',
        specify: ['second','third'],
        subs: {
            words: ['adjective', 'noun', 'noun']
        }
    },
    {
        content: 'Take this with a grain of salt, my :srcRel has a problem with that particular :subRel for some reason. I haven\'t asked :srcPro',
        specify: ['second']
    },
    {
        content: 'Good thing I trust my :srcRel with my life, otherwise this :adjective gossip would be :adjective, and I\'d have to :verb back to :noun:verbington, or :adjectiveville. Fortunately, it\'s all true, and you can take it :adverb.',
        specify: ['first','second','third'],
        subs: {
            words: ['adjective','adjective','verb','noun','verb','adjective','adverb']
        }
    }
];

export const defAnimals = [
    "bear", "beat", "battlestargalactica", "seagull", "horse", "honse", "bigfoot", "lochness monster", "mothman",
    "egret", "trout",'fish','sheep','goeat','goat','pumpkin','chupecabra','chupalupa','headlouse','abraham lincoln',
    'monkey','person','monkey person','yeti','dog','cat','pig','cow','sponge','spongebob','chicken','rooster','hen',
    'duck','bird','parrot','pigeon','dove','frog','toad','tiger','whipsnale','whipsnake','snake','lizard'
];

export const defFallbackWords = {
    "noun": [
        "dog", "cat", "mouse", "house", "state", "estate", "place", "egret", "buffalo", "shirt", "person", "thing", "cheese", "grilled cheese", "episode", "spain", "spane", "internet"
    ],
    "adjective": [
        "red", "orange", "yellow", "green", "blue", "purple", "eigengrau", "ecru", "live", "hungry", "grilled", "evil", "good", "spanish", "sticky"
    ],
    "adverb": [
        "sweetly", "inquisitively", "loquaciously", "glumly", "energetically", "eelee", "locally", "glimly"
    ],
    "verb": [
        "run", "jump", "climb", "eat", "smell", "sit", "drive", "take", "effect", "ask", "believe", "read"
    ]
};