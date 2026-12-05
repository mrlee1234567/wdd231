export const genericDialog = document.querySelector('#gendialog'); //i accidentally typed dengialogue originally

export function dialogueFormer(dialogHtmlContent,buttonContent,closeOnBackgroundClick=false) {
    // const dialogElement = genericDialog;
    // console.log(dialogHtmlContent);
    // console.log(buttonContent);

    const butt = dialogEmptyCloseButton(buttonContent);
    butt.addEventListener('click', () => {
        genericDialog.close();
    });
    // genericDialog.replaceChildren();
    // genericDialog.appendChild(butt);
    genericDialog.innerHTML = dialogHtmlContent;
    genericDialog.prepend(butt);
    
    
    genericDialog.showModal();
    

    if (closeOnBackgroundClick) {
        genericDialog.addEventListener('click', (event) => {
            if (event.target === genericDialog) {
                genericDialog.close();
                
            };
        });
    };

    return genericDialog;
};

export function dialogEmptyCloseButton(htmlContent,asString=false) {
    if (asString) {
        const btntxt = `<button id="closeModal" aria-label="Close">${htmlContent}</button>`;

        return btntxt;
    } else {
        const dbtn = document.createElement('button');
        dbtn.id = 'closeModal';
        dbtn.setAttribute('aria-label', 'Close');
        dbtn.innerHTML = htmlContent;

        return dbtn;
    };
    
};

