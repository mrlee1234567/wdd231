import { setDate } from "./dates.mjs";
import { grab, fakeUser, randomData } from "./ext.mjs";
import { localGrab } from "./int.mjs";
import { buildFullText } from "./madlib.mjs";
import { fetchUname } from "./users.mjs";

const rad = document.querySelector('#tad');

const subosA = await grab('data/subjects.json');
const aggaA = await grab('data/wordsamp.json');
const subos = subosA.data;
const agga = aggaA.data;

// console.table(subos);
console.table(agga);

const madl = buildFullText(subos.starts,subos.events,subos.ends,agga,agga.name,agga.relation,agga.animal);
console.table(madl);

function dothis() {
    // let rops = dtft.resolvedOptions();
    // let lcl = rops.locale;
    // const ihml = `
    // <br><p>intl dateformat; ${dtft}</p>
    // <p>dateformat resdopts; ${rops}</p>
    // <p>resdopts local; ${lcl}</p>
    // `;
    // rad.innerHTML = ihml;
    setDate('dayo');
};

async function uersuers() {
    const nms = await grab('data/test-names.json');
    const pee = document.createElement('div');
    const unm = await grab('data/test-unames.json');
    const blts = fetchUname(unm.data.data,nms.data.data);

    blts.forEach((i) => {
        const inpee = document.createElement('p');
        const ur = i.user;
        let ann = 'isnt'
        if (ur.isAnonymous) {
            ann = 'is'
        }
        inpee.innerHTML = `${ur.firstName} "${i.name}" ${ur.lastName} (${ann} annonymous), aged ${ur.age} since ${ur.birthDate} <span><img src="images/placeholder.svg" width="30" height="30"></span>`;
        pee.appendChild(inpee);
    });
    rad.appendChild(pee);

}

const g1 = await grab('../chamber/data/members.json');
// const g2 = await randomData(null);
const g2 = madl.text;
const oldD = new Date('1989-05-28');

rad.innerHTML = `<p>${g1.data}</p><p>${g2}</p><p>${oldD}</p>`;

dothis();

uersuers();