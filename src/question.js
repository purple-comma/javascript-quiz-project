class Question {
    // YOUR CODE HERE:
    //
    // 1. constructor (text, choices, answer, difficulty)
    constructor (text, choices, answer, difficulty) {
        this.text = text;
        this.choices = choices;
        this.answer = answer;
        this.difficulty = difficulty;
        
    }
    // 2. shuffleChonodices()
   
    shuffleChoices() {
        for (let i=this.choices.length-1; i >= 0; i--)
        return this.choices[Math.floor(Math.random() * (i + 1))]
    }


}



const questionTest = new Question ("text",["a","b","c"], "b", 1);

console.log(questionTest.shuffleChoices());