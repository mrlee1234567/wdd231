import { isStored, localGrab, localPlace, localRemove } from "./int.mjs";
import { getDateDiff, now } from "./dates.mjs";

const loginCurrentInfoInternalName = 'curloginf';
const loginInfoInternalName = 'allloginf';
export function logInfo() {
    let ifo = null;
    if (isStored(loginCurrentInfoInternalName)) {
        ifo = localGrab(loginCurrentInfoInternalName);
        if (ifo.loggedIn) {
            const dd = getDateDiff(ifo.timestamp,now);
            if (dd.hours >= 2) {
                ifo.loggedIn = false;
                ifo.logData = {};
            };
            ifo.timestamp = now;
            localPlace(loginCurrentInfoInternalName,ifo);
        };
        
    } else {
        ifo = {
            loggedIn:false,
            logData: {},
            timestamp: now
        };
    };
    return ifo;
};

export function getUserProfiles() {
    const ups = localGrab(loginInfoInternalName);
    return ups;
};

export function findUserProfile(profileName) {
    const ups = getUserProfiles();
    const cup = ups[profileName];
    if (cup === null) {
        return {
            exists:false
        };
    };
    return cup;
};

export function addNewProfile(profileData) {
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
    const ups = getUserProfiles();
    const un = profileData.uname || 'IAMER';
    const password = profileData.password || 'password';
    const ispub = profileData.fanon != 'public';
    let fname = profileData.fname || 'GRIGNR';
    let lname = profileData.lname || 'AGGA';
    const bday = profileData.dob || '1970-1-1';
    const iconstl = profileData.istyle || 'shadows';
    const colors = profileData.ustyle || 'anonymous';

    const bddate = new Date(bday);
    const age = getDateDiff(bddate,now).years;

    if (ispub) {
        fname = 'John';
        lname = 'Doe';
    };

    const user = {
        name:un,
        bio: 'this is a human generated profile',
        style: colors,
        user: {
            firstName: fname,
            lastName: lname,
            isAnonymous: ispub,
            birthDate: bddate,
            age: age,
            gender: 'neutral',
            avatarUrl: `https://api.dicebear.com/11.x/${iconstl}/svg?seed=${fname}_${lname}${un}`
        }
    };

    ups[un] = {
        password: password,
        exists:true,
        isAnonymous:ispub,
        userData:user
    };

    localPlace(loginInfoInternalName,ups);

    return ups[un];
};

export function userProfileExists(profileName) {
    const up = findUserProfile(profileName) || {exists:false}
    return up.exists;
};

export function deleteProfile(profileName) {
    if (userProfileExists(profileName)) {
        localRemove(profileName);
    };
};

export function setCurrentLogin(profileName) {
    if (userProfileExists(profileName)) {
        const ifo = {
            loggedIn: true,
            logData: findUserProfile(profileName),
            timestamp: now
        };
        localPlace(loginCurrentInfoInternalName,ifo);
        return ifo;
    } else {
        return {
            loggedIn: false
        };
    };

};

export function logOut() {
    const li = logInfo();
    if (li.loggedIn) {
        const ti = {
            loggedIn: false,
            logData: {},
            timestamp: now
        };
        localPlace(loginCurrentInfoInternalName,ti);
        return ti;
    } else {
        return li;
    };
};