import fs from "fs";

// 동기식 처리
// fs.writeFileSync('my.txt', '안녕하세요\n 하하 hi');
// console.log('완료');
// 비동기식 처리1
// fs.writeFile('my3.txt', '안녕하세요\n 하하333 hi', (error)=>{
// console.log('완료1', error);
// });

// console.log('완료2');

// 비동기처리와 예외 처리
// try {
//   fs.readFile("C:/ex/nodeStudy/textfile2.txt", (error, file) => {    
//     console.log(file.toString());
//   });
// } catch (error) {
//   console.log("파일 없음");
// }


// 파일 예외 처리
// fs.readFile("C:/ex/nodeStudy/textfile2.txt",(error,file)=>{
//     if(error){
//         console.log('문제 발생');
//     }else{
//         console.log(file.toString);
//     }
// });


// 예외시 조기 리턴
fs.readFile("C:/ex/nodeStudy/textfile2.txt",(error,file)=>{
    if(error){
        console.log('문제 발생');
        return;
    }

    console.log(file.toString);

});