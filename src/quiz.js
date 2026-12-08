class Quiz {
    // YOUR CODE HERE:
        
         constructor (questions, timeLimit, timeRemaining){
        this.questions = questions;
        this.timeLimit = timeLimit;
        this.timeRemaining = timeRemaining;
        this.correctAnswers = 0; 
        this.currentQuestionIndex = 0;
     }

    // 2. getQuestion()
    getQuestion () {
        return this.questions[this.currentQuestionIndex]
    }
    
    // 3. moveToNextQuestion()
    moveToNextQuestion () {
        this.currentQuestionIndex ++
    }
    // 4. shuffleQuestions()

    shuffleQuestions() {
        const questionsShuffled = [];

         for (let i=this.questions.length-1; i >= 0; i--){
            const index = Math.floor(Math.random() * (i + 1))
              questionsShuffled.push(this.questions[index]);
              this.questions.splice(index, 1);        
    }
        return questionsShuffled;
    }

    // 5. checkAnswer(answer)
    checkAnswer(answer){
        
        if(answer === this.questions[this.currentQuestionIndex])
        {
            this.correctAnswers ++;
            console.log("This answer is correct")
            console.log(this.correctAnswers)
        }
        else console.log("wrooooooong!!!")
    }

    // 6. hasEnded()
}

const questionsObjects1 = [
{ 
    text:"text",
    questionChoices:["a","b","c","d","e"],
    correctAnswer: "b",
    difficulty: 1

},
 {  text:"text",
    questionChoices:["a","b","c","d","e"], 
    correctAnswer: "b", 
    difficulty: 1
}
]

const quizObject = new Quiz (["Question A", "Question B", "Question C"], 5, 5);
// console.log(quizObject.shuffleQuestions());
console.log(questionsObjects1.correctAnswer);
console.log(quizObject.checkAnswer(questionsObjects1))