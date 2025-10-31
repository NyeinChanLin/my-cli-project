#!/usr/bin/env node
import * as clack from '@clack/prompts';
class Questions {
    question;
    answers;
    correctAnswer;
    constructor(question, answers, correctAnswer) {
        this.question = question;
        this.answers = answers;
        this.correctAnswer = correctAnswer;
        this.question = question;
        this.answers = answers;
        this.correctAnswer = correctAnswer;
    }
}
async function main() {
    clack.intro("Welcome to the Hydration Quiz!");
    const questions = [
        new Questions("How many cups of water you should have a day? (1 cup = 250ml)", ["0-3 cups", "4-7 cups", "8+ cups"], 2),
        new Questions("What’s the best time to drink water?", ["Only when you’re thirsty", "Throughout the day", "After meals only"], 1),
        new Questions("How can you tell if you’re dehydrated?", ["Your pee is dark yellow", "You feel cold", "You crave sugar"], 0)
    ];
    let score = 0;
    for (const q of questions) {
        const answer = await clack.select({
            message: q.question,
            options: q.answers.map((a, i) => ({
                value: i,
                label: a,
            })),
        });
        if (Number(answer) === q.correctAnswer) {
            clack.log.success("Correct!");
            score++;
        }
        else {
            clack.log.error(`Wrong! The correct answer is: ${q.answers[q.correctAnswer]}`);
        }
    }
    clack.outro(`Your final score is ${score} out of ${questions.length}`);
    if (score === questions.length) {
        clack.log.success("You are a Hydration Hero! 🎉");
    }
    if (score >= 1 && score < questions.length) {
        clack.log.info("Stay Hydrated 💦");
    }
    if (score === 0) {
        clack.log.error("Bro you are probably dehydrated 🥀");
    }
}
main();
//# sourceMappingURL=index.js.map