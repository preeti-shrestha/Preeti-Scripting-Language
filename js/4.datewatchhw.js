function formattedYear(){
    const date=new Date();
    const month=['Janaury','February','March','April',
                'May','June','July','August','September',
                'October','November','December'];
    const day=['Sunday','Monday','Tuesday','Wednesday',
                'Thursday','Friday','Saturday'];
    const formattedDate= `${date.getFullYear()}
                         ${month[date.getMonth()]}
                          ${date.getDate()} ${day[date.getDay()]},
                           ${date.toLocaleTimeString()}`;
    document.getElementById('dateformat').innerHTML=formattedDate;
    setTimeout(formattedYear,1000);
}
formattedYear();