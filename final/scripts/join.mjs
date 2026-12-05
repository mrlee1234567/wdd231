import { commonPageFunc } from "./common.mjs";
import { now } from "./dates.mjs";
import { dialogueFormer } from "./dialog.mjs";

const anonbox = document.querySelector('#fanon');
const usetsec = document.querySelector('#anon-settings');
const authnote = document.querySelector('#cbreak');

anonbox.addEventListener('change', () => {
    const isShow = usetsec.classList.toggle('profile-public');

    if (isShow) {
        const dateMD = `-${now.getMonth() + 1}-${now.getDate()}`;
        const dateMax = `${now.getFullYear() - 18}${dateMD}`;
        const dateMin = `${now.getFullYear() - 100}${dateMD}`;
        usetsec.innerHTML = `
        
        <label><span class="reqd">First Name </span><input type="text" title="fname" name="fname" id="fname" required></label>
        <label><span class="reqd">Last Name </span><input type="text" title="lname" name="lname" id="lname" required></label>
        <label>Birthdate <input type="date" title="dob" name="dob" id="dob"></label>

        
        `;
    } else {
        usetsec.replaceChildren();
    };
});

authnote.addEventListener('click', () => {
    const anot = `
    
    <section>
    <h2>AUTHORS NOTE</h2>
    <p>I will "break character" so to speak, the password is obviously smoke and mirrors, its not intended to be an actual password confirmation. Therefore, it is read only. Also, the miscelanea (probably) cant be changed later, I (potentially) lied about that.</p>
    </section>
    
    `;

    dialogueFormer(anot,'<img src="images/close.svg" width="20" height="20" alt="X" loading="lazy">',true);
});

commonPageFunc();