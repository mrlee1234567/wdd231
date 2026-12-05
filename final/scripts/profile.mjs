import { retrieveQueryItems } from "./form.mjs";
import { logInfo, addNewProfile, setCurrentLogin } from "./user-profiles.mjs";
import { commonPageFunc, buildUserProfiles, buildPosts } from "./common.mjs";
import { now, getDateDiff, locale } from "./dates.mjs";
import { dialogueFormer } from "./dialog.mjs";

const qryitms = [
    'uname','password','fanon','lname','fname','dob','istyle','ustyle','newusr','exun','newlog'
];

const qrydefs = {
    newusr:false,
    exun:false,
    newlog: false
};

const qi = retrieveQueryItems(qryitms,qrydefs);
/*
output from the join page form (excluding unused data):
uname; username
password; dto
fanon; is this account public? (if it returns the string "public" then the names and dob exist)
fname; first name
lname; last name
dob; birthdate (optional value)
istyle; dicebear icon style
ustyle; color style (same as the random api username style)
new-usr; hidden bool value, used to keep the profile page from redirecting
*/

const linfo = logInfo();
const debugCancelRedirect = true;
const prfl = document.querySelector('#profile');

function checkForRedirects() {
    // window.location.href
    if (!debugCancelRedirect) {
        if (!qi.newusr || !linfo.loggedIn || !qi.exun) {
            window.location.href = 'login.html';
        };
    } else {
        prfl.innerHTML = `
        
        <h1>NO PROFILE</h1>
        <p>If you are seeing this message, then behind the scenes, debug mode is active. This means that, instead of redirecting to the login page, it remains here to allow inspection from graders. Normally, it will redirect.</p>
        <p>Because you are normally redirected, here is the <a href=login.html>link</a> to the login page.</p>

        `;
    };
};

async function buildProfileContent() {
    let ur = null;
    let upos = [
        {
            poster: qi.uname,
            text: 'This is a human user generated profile, person generated posts coming soon&trade;.',
            infoSource: {
                name: 'you'
            },
            subject: {
                name: 'me'
            },
            likes: 0,
            dislikes: 0,
            score: 0
        }
    ];
    const falbackProvile = {
        name: 'GRIGNR',
        bio: 'There was an error in getting the login data.',
        style: 'anonymous',
        user: {
            firstName: 'Spaalone',
            lastName: 'Babagoosegoodies',
            isAnonymous: false,
            age: 2000,
            birthDate: new Date(0),
            avatarUrl: 'images/placeholder.svg',
            gender: 'neutral'
        }
    };
    // this creates the inner html of the profile page. it is late and you need to bed, you are getting close
    if (qi.newusr || qi.newlog || qi.exun) {
        
        /*

        relation object:
        name: any;
        sur: any | null;
        pro: string | null;
        proIs: string | null;
        mr: string | null;
        rel: {
        name: string
        };

        post object:
        data returned per entry:
        text: content of the post,
        infoSource: (object) source of the post info (relation object),
        subject: (object) subject surrounding the post (relation object),
        poster: username of the poster,
        likes: (number hopefully) number of likes in the post,
        dislikes: (number hopefully) number of dislikes in the post,
        score: likes - dislikes

        */
        if (qi.newusr) {
            ur = addNewProfile(qi).userData;
        } else if (qi.newlog) {
            const lug = setCurrentLogin(qi.uname);
            if (lug.loggedIn) {
                ur = lug.logData.userData;
            } else {
                ur = falbackProvile;
            };
            const putpass = qi.password;
            let ld = lug.logData || {password:''};
            const comppass = ld.password || '';

            if (putpass != comppass) {
                // <img src="images/close.svg" width="20" height="20" alt="X" loading="lazy">
                const dfm = `<section>
                
                <h2>Password Warning</h2>
                <p>The password you entered (${putpass}) is incorrect. Normally, this would lock you out, but for simplicity, it doesnt.</p>

                </section>`;
                dialogueFormer(dfm,'<img src="images/close.svg" width="20" height="20" alt="X" loading="lazy">',true);
            };
        } else {
            const usrs = await buildUserProfiles();
            const pasta = await buildPosts(1,4);
            ur = usrs.filter((i) => i.name == qi.uname);
            if (ur.length > 0) {
                ur = ur[0];
                upos = pasta.filter((i) => i.poster == qi.uname).sort((a,b) => { return b.score - a.score });
            } else {
                ur = falbackProvile;
            };
        };
    } else if (linfo.loggedIn) {
        ur = linfo.logData.userData;
    } else if (!debugCancelRedirect) {
        window.location.href = 'login.html';
        return;
    } else {
        prfl.innerHTML = `
        
        <h1>NO PROFILE</h1>
        <p>If you are seeing this message, then behind the scenes, debug mode is active. This means that, instead of redirecting to the login page, it remains here to allow inspection from graders. Normally, it will redirect.</p>
        <p>Because you are normally redirected, here is the <a href=login.html>link</a> to the login page.</p>

        `;
        // ur = {
        //     style: 'anonymous',
        //     name: 'NO PROFILE',
        //     bio: 'If you are seeing this message, then behind the scenes, debug mode is active. This means that, instead of redirecting to the login page, it remains here to allow inspection from graders. Normally, it will redirect. Because you are normally redirected, here is the <a href=login.html>link</a> to the login page.',
        //     user: {
        //         firstName: 'NO',
        //         lastName: 'PROFILE',
        //         isAnonymous: false,
        //         age: 2000,
        //         birthDate: new Date(0),
        //         avatarUrl: 'images/placeholder.svg',
        //         gender: 'neutral'
        //     }
        // };
        return;
    };
    // console.table(ur);

    let dname = qi.uname || ur.name;
    const bio = ur.bio || 'Lorem Ipsum Doler Sit Amet! Bio is gone, fallback is get!'
    const pstyl = ur.style || 'handle';
    const udeets = ur.user;
    const proicon = udeets.avatarUrl || 'images/placeholder.svg';
    const bdaydatee = new Date(udeets.birthDate) || now;
    const age = udeets.age || getDateDiff(bdaydatee,now).years;
    const bdate = bdaydatee.toLocaleDateString(locale,{year:'numeric',month:'numeric',day:'numeric'}) || 'THE YEAR 3774';
    const anon = udeets.isAnonymous || false;
    if (!anon) {
        const gn = udeets.gender;
        let mr = '';
        let fname = udeets.firstName;
        let lname = udeets.lastName;
        dname = '';
        switch (gn) {
            case 'male':
                mr = 'Mr. '
                break;
            case 'female':
                mr = 'Ms. '
                break;
            default:
                break;
            
        }; 
        if (fname === null && lname === null) {
            dname = 'AGGA';
        } else if (fname === null) {
            dname = `${mr}${lname}`;
        } else if (lname === null) {
            dname = `${mr}${fname}`;
        } else {
            dname = `${mr}${fname} ${lname}`;
        };
    };
    const profStl = `stl-${pstyl}`; //stl-gamer, stl-professional, stl-anonymous, stl-handle
    const username = qi.uname || ur.name;
    let postscore = 0;
    // i had a dream that i tried to do something else to calculate this, and it did not work in my favor, it could have been premonition, or it could have been deja vu

    // console.table(upos[0].infoSource);

    const consdtPst = upos.reduce((acc,i) => {
        let lstr = '';
        acc.scr++;
        // const header = `<h3>Ranking: ${acc}</h3>`;
        const pbody = `<p>${i.text}</p>`;
        const scores = `<div class="postrank"><p>Likes: ${i.likes}</p><p>Dislikes: ${i.dislikes}</p><p>Score: ${i.score}</p><p>Ranking: ${acc.scr}</p>`;
        postscore += i.score;
        const subj = i.subject;
        const isrc = i.infoSource;
        let submr = '';
        let infmr = '';
        let subsur = '';
        let infsur = '';
        let subnm = subj.name;
        let infnm = isrc.name;
        const subrel = subj.rel || 'no relation';
        const inforel = isrc.rel || 'no relation';
        let surd = `, ${subrel}`;
        let inrd = `, ${inforel}`;
        if (subnm == 'you') {
            subnm = 'The Users of Tattler';
            surd = '';
        } else if (subnm == 'me') {
            subnm = dname;
            surd = '';
        } else {
            if (subj.mr != null) {
                submr = `${subj.mr} `;
            };
            if (subj.sur != null) {
                subsur = ` ${subj.sur}`;
            };
        };
        if (infnm == 'you') {
            infnm = 'The Users of Tattler';
            inrd = '';
        } else if (infnm == 'me') {
            infnm = dname;
            inrd = '';
        } else {
            if (isrc.mr != null) {
                infmr = `${isrc.mr} `;
            };

            if (isrc.sur != null) {
                infsur = ` ${isrc.sur}`;
            };
        };
        
        

        const psubs = `<div class="postsubj"><p>Post Subject: ${submr}${subnm}${subsur}${surd}</p><p>Information Source: ${infmr}${infnm}${infsur}${inrd}</p></div>`;

        lstr = `<li>${pbody}${psubs}${scores}</li>`;
        acc.data.push(lstr);
        return acc;
    },{scr:0,data:[]});


    prfl.innerHTML = `
    
    <h1>${username}</h1>
    <figure class="profile-img">
    <img src="${proicon}" width="60" height="60" alt=" User ${username} Icon" loading="lazy">
    <figcaption class="bio">${bio}</figcaption>
    </figure>
    <section class="profile-deets">
    <h2>${dname}</h2>
    <ul>
    <li><p>Age: ${age}</p></li>
    <li><p>Birthday: ${bdate}</p></li>
    <li><p>User Score: ${postscore}</p></li>
    </ul>
    </section>
    
    `;

    const postsec = document.createElement('section');
    postsec.classList.add('profile-posts');
    postsec.innerHTML = `
    
    <h2>Posts (${upos.length})</h2>
    <ul>
    ${consdtPst.data.join('')}
    </ul>
    
    `;

    prfl.appendChild(postsec);
    prfl.classList.add(profStl);

};

buildProfileContent();
commonPageFunc();