function displayDate(){
    let today=new Date();
    document.getElementById('display').innerHTML=today;
    setTimeout(displayDate,1000);
}
displayDate();