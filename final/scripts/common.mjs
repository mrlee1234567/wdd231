import { setDate, getDateDiff, now, locale } from "./dates.mjs";
import { grab, randomData } from "./ext.mjs";
import { localGrab, localPlace, localDataReset } from "./int.mjs";
import { fetchUname } from "./users.mjs";
import { buildAppendProfileBio } from "./users.mjs";
import { defAnimals, defRelations, defUbios, defFallbackWords, defPostEnd, defPostMiddle, defPostStart } from "../data/default-data.mjs";
import { buildFullText } from "./madlib.mjs";
import { burgerActivation } from "./navigator.mjs";
import { dialogueFormer } from "./dialog.mjs";
import { logInfo } from "./user-profiles.mjs";

const generatedProfileInternalName = 'profiles';
const savedRawDataInternalName = 'rawData';
const postsInternalName = 'strPosts';
const profilesDat = localGrab(generatedProfileInternalName) || {generated: false};
const dataRaw = localGrab(savedRawDataInternalName) || {generated: false};
const stringPosts = localGrab(postsInternalName) || {generated: false};
const resetButton = document.querySelector('#resetbtn');


export function commonPageFunc(dateId="dates") {
    burgerActivation();
    setDate(dateId);
    const cr = document.querySelector('#copyright');
    cr.innerHTML = `&copy;${now.getFullYear()}`;
    logInfo();
    resetButton.addEventListener('click', () => {
        localDataReset();
    });
};

export async function buildUserProfiles() {
    // console.log('NOTICE: this is currently a test run using premade assets in the data folder, for full send, implement propper grabbing procedures. Thank you');

    if (!profilesDat.generated) {
        profilesDat.generated = true;
        profilesDat.timestamp = new Date(0);
        profilesDat.data = [];
    };
    
    const dd = getDateDiff(profilesDat.timestamp,now);
    
    if (dd.days >= 1) {
        const rd = await retrieveRawData('users');
        const wrd = await retrieveRawData('word');
        
        const names = rd.names;
        const unames = rd.userNames;

        const nameProfiles = fetchUname(unames,names);
        buildAppendProfileBio(nameProfiles,defUbios,wrd,defRelations,defAnimals);

        profilesDat.data = nameProfiles;
        profilesDat.timestamp = new Date();

        localPlace(generatedProfileInternalName,profilesDat);
    };

    return profilesDat.data;
    /* 
    data that is returned per entry:
    {
    name: username,
    bio: user bio,
    style: username style,
    user: {
    firstName: user first name,
    lastName: user last name,
    isAnonymous: (bool) is this an anonymous account?,
    age: (num) age,
    birthDate: date of birth (timestamp),
    avatarUrl: dicebear avatar link,
    gender: user gender
    }
    }
    */
};

export async function retrieveRawData(dtype=null,retrieveAmt=30) {
    // console.log('NOTICE: this is currently a test run using premade assets in the data folder. The full implementation will inclue a hybrid of local data and external apis. Remember to implement propper grabbing procedures. Thank you');

    if (!dataRaw.generated) {
        dataRaw.generated = true;
        dataRaw.timestamp = new Date(0);
        dataRaw.data = {};
    };

    const dd = getDateDiff(dataRaw.timestamp,now);

    if (dd.minutes > 30) {
        // const unamesG = await grab('data/test-unames.json');
        const unamesG = await randomData('username',Math.min(100,retrieveAmt));
        // const namesG = await grab('data/test-names.json');
        const namesG = await randomData('person',Math.min(100,retrieveAmt * 10),true);
        let unames = null;
        let names = null;
        const nounsG = await randomData('noun',100);
        const verbsG = await randomData('verb',100);
        const advrbG = await randomData('adverb',50);
        const adjctG = await randomData('adjective',100);
        // let words = defFallbackWords;
        // console.table(nounsG);

        let words = {
            noun: nounsG.data.data.map((i) => i.word),
            verb: verbsG.data.data.map((i) => i.word),
            adverb: advrbG.data.data.map((i) => i.word),
            adjective: adjctG.data.data.map((i) => i.word)
        };

        // console.table(words);

        if (unamesG.isok) {
            unames = unamesG.data;
        };
        if (namesG.isok) {
            names = namesG.data;
        };

        dataRaw.data = {
            userNames: unames.data,
            names: names.data,
            words: words
        };

        dataRaw.timestamp = new Date();

        localPlace(savedRawDataInternalName,dataRaw);
    };

    switch (dtype) {
        case 'user':
        case 'users':
        case 'userdata':
        case 'userData':
        case 'user-data':
        case 'user_data':
            return {
                names: dataRaw.data.names,
                userNames: dataRaw.data.userNames
            };
            break;
        case 'username':
        case 'usernames':
        case 'userNames':
        case 'user-names':
        case 'user_names':
        case 'userName':
        case 'user-name':
        case 'user_name':
            return dataRaw.data.userNames;
        case 'name':
        case 'names':
            return dataRaw.data.names;
        case 'word': 
        case 'words':
        case 'noun':
        case 'nouns':
        case 'verb':
        case 'verbs':
        case 'adjective':
        case 'adjectives':
        case 'adverb':
        case 'adverbs':
            return dataRaw.data.words;
        default:
            // console.log(`coundlt retrieve ${dtype}`);
            return dataRaw.data;
            break;
    };
};

export async function buildPosts(minPosts=1,maxPosts=5) {
    // console.log('NOTICE: this is not fully implemented, please keep this in mind.');

    if (!stringPosts.generated) {
        stringPosts.generated = true;
        stringPosts.timestamp = new Date(0);
        stringPosts.data = [];
    };

    const dd = getDateDiff(stringPosts.timestamp,now);

    if (dd.days >= 1) {
        const words = await retrieveRawData('word');
        const users = await buildUserProfiles();
        const names = await retrieveRawData('name');

        let res = []

        users.forEach((i) => {
            const postNum = ( Math.round( Math.random() * (maxPosts - minPosts) ) ) + minPosts;

            for (let j = 0; j < postNum; j++) {
                let newPost = buildFullText(defPostStart,defPostMiddle,defPostEnd,words,names,defRelations,defAnimals);

                const likenum = likeCalculator(2,0.01);
                const dislikenum = likeCalculator(2.25,0.02);
                let toad = {
                    text: newPost.text,
                    infoSource: newPost.infoSource,
                    subject: newPost.subject,
                    poster: i.name,
                    likes: likenum,
                    dislikes: dislikenum,
                    score: likenum - dislikenum
                };
                res.push(toad);
                // score += likenum - dislikenum;
            };
        });

        stringPosts.data = res;
        stringPosts.timestamp = new Date();
        localPlace(postsInternalName,stringPosts);

        /* 
        
        data returned per entry:
        text: content of the post,
        infoSource: (object) source of the post info,
        subject: (object) subject surrounding the post,
        poster: username of the poster,
        likes: (number hopefully) number of likes in the post,
        dislikes: (number hopefully) number of dislikes in the post

        */
    };

    return stringPosts.data;
};

function likeCalculator(likeFactor,likeScale=1) {
    const lfB = likeFactor ** 2;
    const lfC = (likeFactor / 2) / likeScale;

    const maxran = ( -lfB - Math.sqrt( (lfB ** 2) - (4 * -likeScale * -lfC) ) ) / (2 * -likeScale);
    const ranpt = Math.random() * maxran ;
    const score = ( -likeScale * (ranpt ** 2) ) + (lfB * ranpt) - lfC;
    // console.log(score);
    return Math.round( Math.max(0,score) );
};

export function buildProfilePreview(userData) {
    const usr = userData.user;
    let name = `${usr.firstName} ${usr.lastName}`;
    if (usr.isAnonymous) {
        name = userData.name;
    };
    const bio = userData.bio;
    const img = usr.avatarUrl;
    const unm = userData.name;

    const prvw = `
    
    <h2>${name}</h2>
    <figure>
    <img class="profile-icn" src="${img}" width="50" height="50" alt="${name}, ${unm}" loading="lazy">
    <figcaption>&commat;${unm}</figcaption>
    </figure>
    <p class="pbio">${bio}</p>
    
    
    `;
    // <p><strong>MORE INFORMATION TO BE ADDED</strong></p>

    return prvw;
};

export async function consalidateUserPoints(tupper=null) {
    let uposts = null;

    switch (tupper) {
        case null:
            uposts = await buildPosts();
            break;
    
        default:
            uposts = tupper;
            break;
    }

    const reduced = uposts.reduce(pointReducer,{});
    return reduced;
};

function pointReducer(acc, cv) {
    const usr = cv.poster || '//i//am//err//';
    if (Object.keys(acc).includes(usr)) {
        // acc[usr] += cv.likes - cv.dislikes;
        acc[usr] += cv.score;

    } else {
        // acc[usr] = cv.likes - cv.dislikes;
        acc[usr] = cv.score;

    };
    return acc;
};

export async function sortedUserPoints() {
    const cup = await consalidateUserPoints();
    const sup = Object.entries(cup)
        .sort((a, b) => {
            return b[1] - a[1]
        });
    return sup;
};

export function accountPreviewDialog(posterInfo) {
    const acct = `<div class="actprev">${buildProfilePreview(posterInfo)}</div>`;
    const btn = '<img src="images/close.svg" width="20" height="20" alt="X" loading="lazy">';
    const df = dialogueFormer(acct,btn,true);
    const visbtn = document.createElement('button');
    visbtn.textContent = `Visit ${posterInfo.name}`;
    visbtn.classList.add('act-visit');
    visbtn.addEventListener('click', () => {
        // console.table(posterInfo.user)
        window.location.href = `profile.html?uname=${posterInfo.name}&exun=true`;
    });
    df.appendChild(visbtn);
    return df;
};