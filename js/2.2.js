function signUp(){

    //name validation
    let name=document.getElementById('name').value;
    let namestring=new String(name);
    let namepattern=/^([A-Za-z\s]{1,2})+[A-Za-z]$/;
    if(namestring==''){
        document.getElementById('err_name').innerText='Enter your name';
        return false;
    }
    else if(namestring.length>30){
            document.getElementById('err_name').innerText='Maximum 30 characters';
            return false;
    }
    else if(!namepattern.test(namestring)){
        document.getElementById('err_name').innerText='Invalid name form';
        return false;
    }
    else{
        document.getElementById('err_name').innerText='';
    }
 
    //email validation
    let email=document.getElementById('email').value;
    let emailpattern=/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if(email==''){
        document.getElementById('err_email').innerText="Enter your E-mail";
        return false;
    }
    else if(!emailpattern.test(email)){
        document.getElementById('err_email').innerText="Invalid E-mail";
        return false;
    }
    else{
        document.getElementById('err_email').innerText="";
    }

    //phone validation
    let phone=document.getElementById('phone').value;
    let phonestring=new String(phone);
    let phonepattern=/^[0-9]{10}$/;
    if(phone==''){
        document.getElementById('err_phone').innerText="Enter your number";
        return false;
    }
    else if(phonestring.length!=10){
        document.getElementById('err_phone').innerText="Phone number must be 10 digits";
        return false;
    }
    else if(!phonepattern.test(phone)){
        document.getElementById('err_phone').innerText="Invalid phone number";
        return false;
    }
    else{
        document.getElementById('err_phone').innerText="";
    }   

    //address validation
    let address=document.getElementById('address').value;
    let addresspattern=/^[A-Za-z0-9\-\s\,]+[A-za-z]+$/;
    if(address==''){
        document.getElementById('err_address').innerText='Enter your address';
        return false;
    }
    else if(!addresspattern.test(address)){
        document.getElementById('err_address').innerText='Invalid address form';
        return false;
    }
    else{
        document.getElementById('err_address').innerText='';
    }

    //gender validation
    let gender=document.getElementById('gender_type').querySelectorAll('input[name="gender"]:checked');
    if(!gender.length){
        document.getElementById('err_gender').innerText="Select Gender";
        return false;
    }
    else{
        document.getElementById('err_gender').innerText="";
    }

    //country validation
    let country=document.getElementById('country');
    let country_index=country.options[country.selectedIndex].value;
    if(country_index==0){
        document.getElementById('err_country').innerText="Select Country";
        return false;
    }
    else{
        document.getElementById('err_country').innerText="";
    }

    //terms and conditions validation
    let tnc=document.getElementById('tnc');
    if(!document.getElementById('tnc').checked){
        document.getElementById('err_tnc').innerText="Please accept terms and conditions";
        return false;
    }
    else{
        document.getElementById('err_tnc').innerText="";
    }
    
}