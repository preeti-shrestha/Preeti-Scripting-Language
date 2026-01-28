function addrow(){
    var table=document.querySelector('table');
    var sn=table.rows.length;
    var newrow=table.insertRow();
    var col1=newrow.insertCell(0);
    var col2=newrow.insertCell(1);
    var col3=newrow.insertCell(2);
    col1.innerHTML=parseInt(sn);
    col2.innerHTML=prompt("Insert Name");
    col3.innerHTML=prompt("Insert Roll No");
}

function remrow(){
    var table=document.querySelector('table');
    var lastrow=table.rows.length-1;
    while(lastrow>0){
        document.querySelector('table').deleteRow(lastrow);
    }
}