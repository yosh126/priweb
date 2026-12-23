// number of viewing for this webpage
window.addEventListener('DOMContentLoaded', () => {
    let viewing = Number(JSON.parse(localStorage.getItem('priweb')) || []);
    if (viewing == null) {
        viewing = 1;
    } else {
        viewing += 1;
    }

    // output and save in local storage
    document.querySelector('.viewing-counter').textContent = viewing;
    localStorage.setItem('priweb', JSON.stringify(viewing));
});


// mouse stalker
const stalker = document.getElementById('stalker-container');

document.addEventListener('mousemove', (e) => {
    stalker.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(0.4, 0.4)`;
});

document.addEventListener('mouseleave', () => {
    stalker.classList.remove('active');
});

document.addEventListener('mouseenter', () => {
    stalker.classList.add('active');
});


// #projects download check container
// use how to write 'event delegation'
document.addEventListener('click', (e) => {
    if (e.target.closest('.proj1-dlc-btn-container')) {
        if (document.querySelector('.dlc-container').classList.contains('active')) {
            document.querySelector('.dlc-container').classList.remove('active');
        }
        const changeDOM1 = `
            <div class="dlc-btm1">
                <a href="./src/project01.zip" download="">
                    <div class="dlcbtn">
                        <span class="dlcbtn-text">
                            OK
                        </span>
                    </div>
                </a>
                <div class="dlcbtn">
                    <span class="dlcbtn-text">
                        キャンセル
                    </span>
                </div>
                <span class="dlc-num">
                    DL - I.
                </span>
            </div>
        `;
        document.querySelector('.dlc-btm').innerHTML = changeDOM1;
        document.querySelector('.dlc-container').classList.add('active');
    } else if (e.target.closest('.proj2-dlc-btn-container')) {
        if (document.querySelector('.dlc-container').classList.contains('active')) {
            document.querySelector('.dlc-container').classList.remove('active');
        }
        const changeDOM2 = `
            <div class="dlc-btm2">
                <a href="./src/project02.zip" download="">
                    <div class="dlcbtn">
                        <span class="dlcbtn-text">
                            OK
                        </span>
                    </div>
                </a>
                <div class="dlcbtn">
                    <span class="dlcbtn-text">
                        キャンセル
                    </span>
                </div>
                <span class="dlc-num">
                    DL - II.
                </span>
            </div>
        `;
        document.querySelector('.dlc-btm').innerHTML = changeDOM2;
        document.querySelector('.dlc-container').classList.add('active');
    } else if (e.target.closest('.dlcbtn')) {
        document.querySelector('.dlc-container').classList.remove('active');
    }
});


// date in stump of motion
const nows = new Date();
document.querySelector('.stump-date').textContent = `${nows.getFullYear()}.${String(nows.getMonth() + 1).padStart(2, '0')}.${String(nows.getDate()).padStart(2, '0')}`;

// get year for footer text
document.querySelector('.year-infoot').textContent = `${nows.getFullYear()}`;
