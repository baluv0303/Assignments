
    const studentName: string[] = ['Suresh','Mahesh','Naresh'];
    const studentMarks: number[] = [75, 80, 82];
    let total: number = 0;

    const updatedMarks: number[]= [];

    for (let i=0; i<studentMarks.length;i++){
        updatedMarks[i] = studentMarks[i] + 10;
        total+= updatedMarks[i];
        console.log(`Student Name: ${studentName[i]}, Updated Marks: ${updatedMarks[i]}`);
    }

    const averageMarks: number = total / updatedMarks.length;
    console.log(`Average Marks: ${averageMarks}`);
