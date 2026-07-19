let polyfiProgress = {

    score: 0

};



function saveProgress() {


    localStorage.setItem(

        "polyfiScore",

        JSON.stringify(polyfiProgress)

    );


}





function loadProgress() {


    const saved = localStorage.getItem("polyfiScore");



    if(saved) {


        polyfiProgress = JSON.parse(saved);


    }


}