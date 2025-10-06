let num = [21, 4 , 45, 6, 24]

let count = 0
for (let i = 0; i < num.length; i++) {
    if(num[i]%2 ===0){
        count++
    }
    
}
 console.log("Total Even Numbers Are" ,count)