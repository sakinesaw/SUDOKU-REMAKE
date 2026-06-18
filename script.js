const grill = []
const sudokuGrill = document.querySelector('#sudoku-grid')

for (let ligne = 0; ligne < 9; ligne++ ){
    let nouvelleLigne = []
    for (let colonne = 0; colonne < 9 ; colonne++ ){
        nouvelleLigne[colonne] = null
    }
    grill.push(nouvelleLigne)
}

function afficherGrille(){

    for (let ligne = 0; ligne < 9; ligne++ ){
        for (let colonne = 0; colonne < 9 ; colonne++ ){
            let caseHtml = document.createElement('div');

            caseHtml.addEventListener('click', () => {
                console.log(`Clic sur la ligne ${ligne}, colonne ${colonne}`);

                let ancienneCase = document.querySelector('.selected')


                if (ancienneCase){
                    ancienneCase.classList.remove('selected')
                }

                caseHtml.classList.add('selected')
            })

            caseHtml.classList.add('cell');

            if (grill[ligne][colonne] !== null){
                caseHtml.textContent = grill[ligne][colonne]
            }
            sudokuGrill.appendChild(caseHtml)
        }
    };
} 

grill[0][0] = 5;
grill[4][4] = 9;

afficherGrille()