class Quiz {
    // YOUR CODE HERE:

    constructor(questions, timeLimit, timeRemaining) {
        this.questions = questions;
        this.timeLimit = timeLimit;
        this.timeRemaining = timeRemaining;
        this.correctAnswers = 0;
        this.currentQuestionIndex = 0;
    }

    // 2. getQuestion()
    getQuestion() {
        return this.questions[this.currentQuestionIndex]
    }

    // 3. moveToNextQuestion()
    moveToNextQuestion() {
        this.currentQuestionIndex++
    }
    // 4. shuffleQuestions()

    shuffleQuestions() {
        const questionsShuffled = [];
     this.questions = this.questions.slice(); // We need the shallow copy of splcie because otherwise the original array becomes empty too

        for (let i = this.questions.length - 1; i >= 0; i--) {
            const index = Math.floor(Math.random() * (i + 1))
            questionsShuffled.push(this.questions[index]);
            this.questions.splice(index, 1);
        }
      this.questions = questionsShuffled // // Update the questions because index.js doesn't use the returned array
        return questionsShuffled;
    }

    // 5. checkAnswer(answer)
    checkAnswer(answer) {
        const currentQuestion = this.getQuestion();
        if (answer === currentQuestion.answer) {
            this.correctAnswers++;
        }
    }


    // 6. hasEnded()
    hasEnded() {
        if (this.currentQuestionIndex === this.questions.length) {
            
            return true
        } else {
            return false
        }
    }

    // Day 2 filterQuestionsByDifficulty
    filterQuestionsByDifficulty(difficulty) {
        if (difficulty < 1 || difficulty > 3 || typeof difficulty !== "number") {
            //console.log(difficulty);
            return;
        }

        this.questions = this.questions.filter(function (question) {
            //console.log(question.difficulty);
            return (question.difficulty === difficulty);
        }

        );
    }

    averageDifficulty() {
        const sum = this.questions.reduce((acc, curr) => acc + curr.difficulty, 0);
        const averageDifficulty = sum / this.questions.length;
        return averageDifficulty;
    }
}
/*
const questionsObjects1 = [
{ 
    text:"",
    questionChoices:["a","b","c","d","e"],
    answer: "b",
    difficulty: 1

},
 {  text:"text",
    questionChoices:["a","b","c","d","e"], 
    answer
: "b", 
    difficulty: 1
}]

//const quizObject = new Quiz (["Question A", "Question B", "Question C"], 5, 5);
const quizObject = new Quiz (questionsObjects1, 5, 5);
// console.log(quizObject.shuffleQuestions());
//console.log(questionsObjects1.correctAnswer);
//console.log(questionsObjects1[0].correctAnswer);
//console.log(quizObject.checkAnswer(questionsObjects1.correctAnswer));
//quizObjecttext.checkAnswer(questionsObjects1[0].correctAnswer);
quizObject.hasEnded();
 quizObject.filterQuestionsByDifficulty(questionsObjects1[1].difficulty);
 */


