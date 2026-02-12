// const para = document.getElementsByTagName("p");

// for(let i=0;i<para.length;i++){
//     if(i%2===0){
//         para[i].style.color ="blue"
//     }
//     else{
//           para[i].style.color="green"

//     }
  
// }
// para[para.length-1].style.fontweight="bold"

const para = Document.querySelectorAll("p");

para.forEach((para,index)=>{
    if(index%2===0){
        para[index].style.color="blue"
    }
    else{
        para[index].style.color="green"
    }
})
para[para.length-1].style.fontWeight="bold"


//textcontent
//innertext
//innerhtml

// const newpara = document.getElementById("demo");
// console.log(inner.textcontent);

const demo=document.gretElementById("demo");
console.log()