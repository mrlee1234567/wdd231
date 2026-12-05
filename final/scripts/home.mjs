import { commonPageFunc, buildUserProfiles, buildPosts, sortedUserPoints, accountPreviewDialog } from "./common.mjs";


const tp = document.querySelector('#top-posts');
const tu = document.querySelector('#top-user');


async function buildTopPosts(topPostNumber=15,minPosts=1,maxPosts=5) {
    const profiles = await buildUserProfiles();
    const posts = await buildPosts(minPosts,maxPosts);

    const sortedPosts = posts.toSorted(postSorter);
    const displayer = Math.min(sortedPosts.length,topPostNumber);
    const toDisp = sortedPosts.slice(0,displayer);

    // iterate over todisp and build sorted ssctions from that, it is late

    /*
    data that is returned per enrty from builduserprofiles:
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

    /*
 
    data returned per entry from buildposts:
    text: content of the post,
    infoSource: (object) source of the post info,
    subject: (object) subject surrounding the post,
    poster: username of the poster,
    likes: (number hopefully) number of likes in the post,
    dislikes: (number hopefully) number of dislikes in the post

    */
    tp.replaceChildren();
    toDisp.forEach((i) => {
        const usr = profiles.filter((j) => j.name == i.poster)[0];
        // console.table(profiles);
        const sec = document.createElement('section');
        // sec.classList.add();
        const ur = usr.user;
        sec.innerHTML = `
        
        <h3><a class="aprof">&commat;${i.poster}</a></h3>
        <img class="profile-icn" src="${ur.avatarUrl}" width="20" height="20" alt="User ${i.poster} Icon" loading="lazy">
        <p class="pcont">${i.text}</p>
        <p class="plike">Likes: ${i.likes}</p><p class="pdlike">Dislikes: ${i.dislikes}</p>
        
        `;

        const pfl = sec.querySelector('.aprof');
        pfl.addEventListener('click', () => {
            // console.table(usr.user);
            accountPreviewDialog(usr);
        });

        // sec.classList.add('genpost');

        tp.appendChild(sec);
    });
};

function postSorter(a,b) {
    const acomp = a.likes - a.dislikes;
    const bcomp = b.likes - b.dislikes;
    return bcomp - acomp;
};

// function accountPreviewDialog(posterInfo) {
//     const acct = `<div class="actprev">${buildProfilePreview(posterInfo)}</div>`;
//     const btn = 'X';
//     return dialogueFormer(acct,btn,true);
// };
// localDataReset();

async function findTopProfile() {
    const sup = await sortedUserPoints();
    const profiles = await buildUserProfiles();

    const tp = sup[0];
    const pts = tp[1];
    const profilename = tp[0];
    const profiledeets = profiles.filter((i) => i.name == profilename)[0];
    // console.table(profiledeets);
    const uso = profiledeets.user;

    tu.innerHTML = `
    
    <h3 class="aprof">&commat;${profiledeets.name}</h3>
    <figure>
    <img class="profile-icn" src="${uso.avatarUrl}" width="40" height="40" alt="User ${profiledeets.name} Icon" loading="lazy">
    <figcaption>Score: ${pts}!</figcaption>
    </figure>
    <p>Congratulations ${profiledeets.name}!</p>
    
    `;

    const plnk = tu.querySelector('.aprof');
    plnk.addEventListener('click', () => {
        accountPreviewDialog(profiledeets);
    });
}

commonPageFunc('dates');
buildTopPosts();
findTopProfile();
// const cup = await consalidateUserPoints();
// console.table(cup.sorted());