class Question {
  // YOUR CODE HERE:
  //
  // 1. constructor (text, choices, answer, difficulty)
  constructor(text, choices, answer, difficulty) {
    this.text = text;
    this.choices = choices;
    this.answer = answer;
    this.difficulty = difficulty;

  }
  // 2. shuffleChonodices()
  shuffleChoices() {
    const choicesShuffled = [];
    //this.choices = this.choices.slice(); // We need the shallow copy of splcie because otherwise the original array becomes empty too

    for (let i = this.choices.length - 1; i >= 0; i--) {
      const index = Math.floor(Math.random() * (i + 1))
      choicesShuffled.push(this.choices[index]);
      this.choices.splice(index, 1);
    }
    //this.choices = choicesShuffled // // Update the choices because index.js doesn't use the returned array this.choices = choicesShuffled;
return choicesShuffled;
    return choicesShuffled;
  }
}
//console.log(questionTest.shuffleChoices())


const questionTest = new Question("text", ["a", "b", "c"], "b", 1);

console.log(questionTest.shuffleChoices());