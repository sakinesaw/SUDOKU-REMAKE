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
            caseHtml.classList.add('cell');
            sudokuGrill.appendChild(caseHtml)
        }
    };
} 

afficherGrille()