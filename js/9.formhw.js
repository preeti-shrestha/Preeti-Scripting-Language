function signUp(){

    let name=document.getElementById('name').value;
    let namestring=new String(name);
    let namepattern=/^[A-Za-z]+$/;
    if(namestring==''){
        document.getElementById('err_name').innerText='Enter your name';
        return false;
    }
    else{
        if(namestring.length>8){
            document.getElementById('err_name').innerText='Maximum 8 characters';
            return false;
        }
        else{
            if(!namepattern.test(namestring)){
                document.getElementById('err_name').innerText='Invalid name form';
                return false;
            }
        }
    }

    let password=document.getElementById('password').value;
    if(password==''){
        document.getElementById('err_password').innerText="Enter your Password";
        return false;
    }

    let cpassword=document.getElementById('confirmpassword').value;
    if(cpassword==''){
        document.getElementById('err_cpassword').innerText="Confirm your password";
        return false;
    }
    else{
        if(password!=cpassword){
            document.getElementById('err_cpassword').innerText="Passwords doesnot match";
            return false;
        }
    }

 
    let phone=document.getElementById('phone').value;
    let phonestring=new String(phone);
    let phonepattern=/^[9][7-8][0-9]+$/;
    if(phone==''){
        document.getElementById('err_phone').innerText="Enter your number";
        return false;
    }
    else{
        if(phonestring.length!=10){
            document.getElementById('err_phone').innerText="Phone number must be 10 digits";
            return false;
        }
        else{
            if(!phonepattern.test(phone)){
                document.getElementById('err_phone').innerText="Invalid phone number";
                return false;
            }
        }
    }   

    let email=document.getElementById('email').value;
    let emailpattern=/^[a-z0-9]+\@[gmail|yahoo|hotmail].[com]$/;
    if(email==''){
        document.getElementById('err_email').innerText="Enter your E-mail";
        return false;
    }
    else{
        if(!emailpattern.test(email)){
            document.getElementById('err_email').innerText="Invalid E-mail";
            return false;
        }
    }

    let year=document.getElementById('year').value;
    let yearpattern=/^[1-2][0-9][0-9][0-9]$/;
    if(year==''){
        document.getElementById('err_year').innerText="Enter year";
        return false;
    }
    else{
        if(!yearpattern.test(year)){
            document.getElementById('err_year').innerText="Invalid year";
            return false;
        }
    }

    let month=document.getElementById('month').value;
    let monthpattern=/^[0-1][0-9]$/;
    if(month==''){
        document.getElementById('err_month').innerText="Enter month";
        return false;
    }
    else{
        if(!monthpattern.test(month) && month>12){
            document.getElementById('err_month').innerText="Invalid month";
            return false;
        }
    }

    let day=document.getElementById('day').value;
    let daypattern=/^[0-3][0-9]$/;
    if(day==''){
        document.getElementById('err_day').innerText="Enter day";
        return false;
    }
    else{
        if(!daypattern.test(day) && day>32){
            document.getElementById('err_day').innerText="Invalid day";
            return false;
        }
    }

}