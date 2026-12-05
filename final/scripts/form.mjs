

export function getLinkQuery() {
    const lq = new URLSearchParams(window.location.search);
    return lq;
};

export function retrieveQueryItems(searchTerms,defaultTerms={}) {
    const lq = getLinkQuery();
    let ret = {};
    // let ret = {};
    if (lq.size > 0){
        searchTerms.forEach((i) => {
            let toad = null;
            if (lq.has(i)) {
                toad = lq.get(i);
                // console.log(`yes, ${toad}`);
            } else {
                toad = defaultTerms[i] || null;
                // console.log(`no, ${toad}`);
            };
            ret[i] = toad;
        });
    } else {
        ret = {empty:true};
    };
    return ret;
};