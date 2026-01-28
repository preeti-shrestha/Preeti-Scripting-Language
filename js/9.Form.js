function validateForm(){
    let name=document.getElementById('name').value;
    let namepattern=/^[a-zA-Z\s]+$/;
    if(name=='')
    {
        document.getElementById('err_name').innerText='Enter your name';
        return false;
    }
    else{
        if(!namepattern.test(name)){
            document.getElementById('err_name').innerText='Invalid name form';
            return false;
        }
    }

    let username=document.getElementById('username').value;
    let unamepattern=/^[a-zA-Z0-9_]+$/;
    if(username=='')
    {
        document.getElementById('err_username').innerText='Enter your username';
        return false;
    }
    else{
        if(!unamepattern.test(username)){
            document.getElementById('err_username').innerText='Invalid Username';
            return false;
        }
    }
}