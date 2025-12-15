function check(){
			event.preventDefault();
			
			let num=document.getElementById("num");
			let msg=document.getElementById("msg");
			
			if(num.value===""){
				alert("Please Enter Integer");
				msg.innerHTML="";
				num.focus();
				return;
			}

			let n=parseInt(num.value);
			let ans = n%2===0?"EVEN":"ODD";
			msg.innerHTML=num.value+" is "+ans;
		}