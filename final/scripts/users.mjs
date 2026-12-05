import { now } from "./dates.mjs";
import { wasGrabbed, randomAvatarLink } from "./ext.mjs";
import { buildMadlib } from "./madlib.mjs";

const anonymityValues = {
    anonymous: 1,
    proffessional: 0,
    handle: 0.25,
    gamer: 0.5
}

const defNames = [
    {
        firstName: 'bon',
        lastName: 'joe',
        age: 100
    },
    {
        firstName: 'jon',
        lastName: 'boe',
        age: -100
    },
    {
        firstName: 'haggis',
        lastName: 'mcgraggis'
    },
    {
        firstName: 'agga',
        lastName: 'sweden'
    },
    {
        age: 42
    },
    {
        firstName: 'mario',
        birthDate: '1985-11-13'
    }
];

const defUnames = [
    {
        username: 'emogr.buns',
        style: 'professional'
    },
    {
        username: 'boaty.mcboatface',
        style: 'professional'
    },
    {
        username: 'XxAAAAITMAKEMEGOFASTxX',
        style: 'gamer'
    },
    {
        username: 'full_of_bees_20000',
        style: 'gamer'
    },
    {
        username: 'Q5U4EX7YY2E9N',
        style: 'handle'
    },
    {
        username: 'uncooperativefilledbuffalomp',
        style: 'handle'
    },
    {
        username: 'GRIGNR',
        style: 'anonymous'
    },
    {
        username: 'big.brother',
        style: 'professional' //i thought it would be funny
    },
    {
        username: 'theFederalGovernment',
        style: 'anonymous'
    }
];

function defaultAvatarGet(username,userData,style=null,isok=true,isanon=false) {
    let res = 'images/placeholder.svg';
    if (isok) {
        res = randomAvatarLink(username,userData,style,isanon);
    };
    return res;
};

export function fetchUname(usernames,personNames) {
    let situNorm = true;
    if (wasGrabbed(usernames)) {
        if (usernames.isok) {
            usernames = usernames.data.data;
        } else {
            const undat = usernames.data;
            console.error(`An error occured, could not load usernames from ${undat.src}, falling back to default \nError recorded: ${undat.er}`);
            usernames = defUnames;
            situNorm = false;
        };
    };
    if (wasGrabbed(personNames)) {
        if (personNames.isok) {
            personNames = personNames.data.data
        } else {
            const undat = usernames.data;
            console.error(`An error occured, could not load person names from ${undat.src}, falling back to default \nError recorded: ${undat.er}`);
            usernames = defNames;
            situNorm = false;
        }
    }
    // console.table(personNames);
    let names = [...personNames];
    // console.table(names);

    const users = usernames.map(({username,style}) => buildOneUsername(username,style,names,true,personNames,situNorm));

    // console.table(users);
    return users;
};

function buildOneUsername(uname,style,names,popName=false,absoluteNames=null,positivSituation=true,ageMin=18,ageMax=65) {
    const aval = anonymityValues[style] || 1;
    let fname = '';
    let lname = '';
    let fullname = '';
    let gender = 'neutral';
    let age = 0;
    let bdate = null;
    let isanon = false;
    let avat = 'images/placeholder.svg'

    switch (style) {
        case 'professional':
            let sepnam = uname.split('.');
            fname = sepnam[0].charAt(0).toUpperCase() + sepnam[0].slice(1);
            lname = sepnam[1].charAt(0).toUpperCase() + sepnam[1].slice(1);
            fullname = `${fname} ${lname}`;
            age = Math.round( Math.random() * (ageMax - ageMin) ) + ageMin;
            let thisyear = now.getFullYear();
            let tempdate = new Date((thisyear - age),0,1);
            const daysinMs = 24 * 60 * 60 * 1000;
            const daybt = Math.floor( Math.random() * 364 ) * daysinMs;
            bdate = new Date(tempdate.valueOf() + daybt);
            avat = defaultAvatarGet(uname, {firstName:fname,lastName:lname}, style, positivSituation);

            break;
        case 'anonymous':
            fname = 'John';
            lname = 'Doe';
            fullname = 'John Doe';
            age = ageMin;
            bdate = new Date((now.getFullYear() - age),0,1);
            isanon = true;
            avat = defaultAvatarGet(uname,{firstName:'j',lastName:'d'},style,positivSituation);
        default:
            const ranos = Math.random();
            if (ranos >= aval) {
                let rere = null;
                const selsen = Math.floor( Math.random() * names.length );
                if (popName) {
                    if (names.length == 0) {
                        names = [...absoluteNames];
                    };
                    rere = names.splice(selsen,1)[0];
                    // rere = names.pop();
                } else {
                    rere = names[selsen];
                };
                fname = rere.firstName || 'GRIGNR';
                lname = rere.lastName || fname;
                fullname = `${fname} ${lname}`;
                age = rere.age || ageMax;
                let bd = rere.birthDate || `${now.getFullYear() - age}-1-1`;
                bdate = new Date(bd);
                avat = defaultAvatarGet(uname,rere,style,positivSituation);
                gender = rere.gender || 'neutral';
            } else {
                fname = 'John';
                lname = 'Doe';
                fullname = 'John Doe';
                age = ageMin;
                bdate = new Date((now.getFullYear() - age), 0, 1);
                isanon = true;
                avat = defaultAvatarGet(uname, { firstName: 'j', lastName: 'd' }, style, positivSituation);
            };
            break;
    };
    return {
        name: uname,
        user: {
            firstName: fname,
            lastName: lname,
            fullName: fullname,
            isAnonymous: isanon,
            age: age,
            birthDate: bdate,
            avatarUrl: avat,
            gender: gender
        },
        style: style
    }
};

export function buildAppendProfileBio(users,bioList,wordLists,relationList,animalList) {
    // let res = {};
    // console.table(wordLists);
    users.forEach((i) => {
        const udat = i.user;
        const selsen = bioList[ Math.floor( Math.random() * bioList.length ) ];
        // console.table(selsen);
        let biog = buildMadlib(selsen.content,selsen.subs || {},wordLists,{name: 'doe'});

        if (biog.includes(':animal')) {
            const nimal = animalList[ Math.floor( Math.random() * animalList.length ) ] || 'horror beyond my comprehension';
            biog = biog.replaceAll(':animal',nimal);
        };

        if (biog.includes(':bioRel')) {
            const rul = relationList[ Math.floor( Math.random() * relationList.length ) ] || {neutral: 'bubulumpa'};

            const relset = rul[udat.gender] || rul.neutral || rul.male || rul.female || 'astronaut';
            biog = biog.replaceAll(':bioRel',relset);
        };

        i.bio = biog;
    });
};