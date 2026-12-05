import { retrieveQueryItems } from "./form.mjs";
import { commonPageFunc, buildUserProfiles, buildPosts, accountPreviewDialog } from "./common.mjs";

const queryDefaults = {
    search: '¤emptyser¤',
    type: 'profile'
};
const resdip = document.querySelector('#fresults');

async function searchQuerryInterpreter() {
    const qi = retrieveQueryItems(['search','type'],queryDefaults) || {};
    // console.table(qi);
    // console.log(typeof qi);
    const qilen = qi.search || '';

    if (qi.search != queryDefaults.search && qilen.length > 0) {
        resdip.classList.toggle('load');
        const serform = qi.search.toLowerCase();
        let victim = null;
        let vcTerm = '';
        let ispro = false;
        let tooary = null;
        // console.log(qi.type);

        if (qi.type == 'profile') {
            resdip.classList.add('ser-profile');
            victim = await buildUserProfiles();
            vcTerm = 'name';
            ispro = true;
        } else {
            // console.log('oisooathesooains');
            resdip.classList.add('ser-posts');
            let victimG = await buildPosts(1,3);
            let tooaryG = await buildUserProfiles();
            let redu = victimG.reduce(postReducer,[]);
            tooary = userReducer(tooaryG,redu);
            vcTerm = 'text';
            victim = victimG.sort((a,b) => {
                return b.score - a.score;
            });
            // console.table(tooary);
        };

        const dpfor = victim.filter((i) => i[vcTerm].toLowerCase().includes(serform));
        // console.table(dpfor);

        const ul = document.createElement('ul');

        dpfor.forEach((i) => {
            const toad = document.createElement('li');
            let hcon = '';
            let upro = null;
            
            if (ispro) {
                upro = i;
                const uso = i.user;
                hcon = `
                
                <section>
                <h3 class="aprof">&commat;${i.name}</h3>
                <img src="${uso.avatarUrl}" width="25" height="25" alt="User ${i.name} Icon" loading="lazy">
                <p>${i.bio}</p>
                </section>
                
                `;
            } else {
                const duende = tooary[i.poster];
                const uso = duende.user;
                upro = duende;
                hcon = `
                
                <section>
                <h3 class="aprof">&commat;${i.poster}</h3>
                <img src="${uso.avatarUrl}" width="25" height="25" alt="User ${i.poster} Icon" loading="lazy">
                <p>${i.text}</p>
                <p class="plike">Likes: ${i.likes}</p><p class="pdlike">Dislikes: ${i.dislikes}</p>
                </section>
                
                `;
            };

            toad.innerHTML = hcon;

            const pfl = toad.querySelector('.aprof');
            pfl.addEventListener('click', () => {
                accountPreviewDialog(upro);
            });

            ul.appendChild(toad);
        });
        resdip.classList.toggle('load');
        resdip.appendChild(ul);
    };
};

function userReducer(users, sammi) {
    
    
    const res = users.reduce((accumulor,user) =>{
        const unm = user.name || '//i//am//err//';
        if (sammi.includes(unm)) {
            accumulor[unm] = user;
        };
        return accumulor;
    },{});
    
    return res;
};

function postReducer(accumulor, cpost) {
    const unm = cpost.poster || '//i//am//err//';
    if (!accumulor.includes(unm)) {
        accumulor.push(unm);
    };
    return accumulor;
};

commonPageFunc('dates');
searchQuerryInterpreter();