const title = document.querySelector('#title');
const submitBtn = document.querySelector('#submitBtn');
const message = document.querySelector('#message');
const name = document.querySelector('#name');
const bota = document.querySelector('#bota');
const math = document.querySelector('#math');
const chem = document.querySelector('#chem');

submitBtn.addEventListener('click', () => {
    message.textContent = submitResults();
})

function submitResults() {
    let marks = [];
    const mark1 = Number(bota.value);
    const mark2 = Number(math.value);
    const mark3 = Number(chem.value);
    marks.push(mark1);
    marks.push(mark2);
    marks.push(mark3);
    let total = mark1 + mark2 + mark3;
    let average = total / 3;
    let grade;
    switch (true) {
        case average >= 70:
            grade = 'A';
            break;

        case average >= 60:
            grade = 'B';
            break;

        case average >= 50:
            grade = 'C';
            break;

        case average >= 40:
            grade = 'D';
            break;

        case average >= 0:
            grade = 'F';
            break;
    }
    if (grade === 'A') {
        return `
        Student: ${name.value}
        Average: ${Math.floor(average)}
        Grade: ${grade}
        Remark: Excellent!`;
    }
    else if (grade === 'B') {
        return ` 
        Student: ${name.value}
          Average: ${Math.floor(average)}
    Grade: ${grade}
    Remark: Very Good!`;
    }
    else if (grade === 'C') {
        return `
        Student: ${name.value}
       Average: ${Math.floor(average)}
    Grade: ${grade}
        Remark: Good!`;
    }
    else if (grade === 'D') {
        return `
        Student: ${name.value}
         Average: ${Math.floor(average)}
    Grade: ${grade}
        Remark: POOR!`;
    }
    else if (grade === 'F') {
        return`
        Student: ${name.value}
       Average: ${Math.floor(average)}
    Grade: ${grade} 
        It's better you retake this course!!`;
    }
    else {
        return `
        Student: ${name.value}
        Please enter your marks!`;
    }
}